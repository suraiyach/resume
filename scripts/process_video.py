#!/usr/bin/env python3
"""
process_video.py - Master Video Processing Pipeline for AI-Powered Portfolio
Converts video.mp4 -> cropped, de-fringed transparent WebP frames + manifest.json.
Follows Section 1 of the portfolio master specification.
"""

import os
import sys
import json
import glob
import subprocess
import numpy as np
from PIL import Image, ImageFilter

try:
    from rembg import new_session, remove
    from scipy.ndimage import binary_opening, binary_dilation, label
except ImportError:
    pass  # Allow running with instructions if optional deps not yet installed

def extract_frames(video_path="video.mp4", output_dir="full"):
    os.makedirs(output_dir, exist_ok=True)
    cmd = [
        "ffmpeg", "-y", "-i", video_path,
        "-start_number", "0",
        f"{output_dir}/f%03d.png"
    ]
    print(f"Executing: {' '.join(cmd)}")
    subprocess.run(cmd, check=True)

def detect_shot_cuts(video_path="video.mp4"):
    """
    Detect shot cuts using ffmpeg scene detection scores.
    Expects 4 shots (3 cuts).
    """
    cmd = [
        "ffmpeg", "-i", video_path,
        "-filter:v", "select='gte(scene,0)',metadata=print",
        "-f", "null", "-"
    ]
    p = subprocess.run(cmd, stderr=subprocess.PIPE, text=True)
    scene_scores = []
    current_frame = 0

    for line in p.stderr.splitlines():
        if "frame:" in line:
            parts = line.split()
            for part in parts:
                if "pts_time:" in part or "frame:" in part:
                    try:
                        current_frame = int(part.split(":")[-1])
                    except:
                        pass
        if "lavfi.scene_score=" in line:
            try:
                score = float(line.split("=")[-1])
                scene_scores.append((current_frame, score))
            except:
                pass

    scene_scores.sort(key=lambda x: x[1], reverse=True)
    cuts = sorted([f for f, s in scene_scores[:3] if s > 0.25])
    return cuts

def compute_props_mask(rgb_arr, bg_val=247):
    # Max channel distance from background color
    dist = np.max(np.abs(rgb_arr.astype(np.float32) - bg_val), axis=2)
    # Exceeds 14, ramped to 1 by 40
    props = np.clip((dist - 14.0) / 26.0, 0.0, 1.0)
    bin_props = props > 0.5
    bin_props = binary_opening(bin_props, structure=np.ones((3, 3)))
    
    # Retain connected blobs larger than 4000 px
    lbl, num = label(bin_props)
    if num > 0:
        counts = np.bincount(lbl.ravel())
        mask_large = counts >= 4000
        mask_large[0] = False
        bin_props = mask_large[lbl]
    
    # Dilate by 4
    bin_props = binary_dilation(bin_props, iterations=4)
    return bin_props.astype(np.float32)

def process_frame(img, session=None, is_laptop_shot=False):
    # Resize virtual space to 1600x900
    img = img.resize((1600, 900), Image.Resampling.LANCZOS)
    rgb = np.array(img.convert("RGB"), dtype=np.float32)

    # 1. Person mask using rembg u2net_human_seg
    if session:
        person_mask_img = remove(img, session=session, only_mask=True)
        person_mask = np.array(person_mask_img, dtype=np.float32) / 255.0
    else:
        # Fallback mask if rembg session is not active
        person_mask = np.ones((900, 1600), dtype=np.float32)

    # 2. Props mask
    props_mask = compute_props_mask(rgb, bg_val=247)

    # 3. Alpha combination
    alpha = np.maximum(person_mask, props_mask)
    alpha_img = Image.fromarray((alpha * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.8))
    alpha = np.array(alpha_img, dtype=np.float32) / 255.0

    # 4. Remove white fringe: un-premultiply against white
    mask_a = alpha > 0.05
    for c in range(3):
        rgb[..., c] = np.where(
            mask_a,
            np.clip((rgb[..., c] - (1.0 - alpha) * 247.0) / np.maximum(alpha, 0.001), 0.0, 255.0),
            rgb[..., c]
        )

    # 5. Erode alpha: alpha = 0.35*alpha + 0.65*MinFilter(3)(alpha)
    min_alpha_img = Image.fromarray((alpha * 255).astype(np.uint8)).filter(ImageFilter.MinFilter(3))
    min_alpha = np.array(min_alpha_img, dtype=np.float32) / 255.0
    alpha = 0.35 * alpha + 0.65 * min_alpha

    # 6. Remap alpha: clip((alpha - 0.14) / 0.86) ^ 1.4
    alpha = np.power(np.clip((alpha - 0.14) / 0.86, 0.0, 1.0), 1.4)

    # 7. Edge pixels (alpha < 0.95): multiply by 1 - 0.8 * clip((lum - 150) / 70)
    lum = 0.299 * rgb[..., 0] + 0.587 * rgb[..., 1] + 0.114 * rgb[..., 2]
    edge_mod = 1.0 - 0.8 * np.clip((lum - 150.0) / 70.0, 0.0, 1.0)
    alpha = np.where(alpha < 0.95, alpha * edge_mod, alpha)

    final_rgba = np.dstack([rgb.astype(np.uint8), (alpha * 255).astype(np.uint8)])
    return Image.fromarray(final_rgba, mode="RGBA"), alpha, person_mask

def main():
    print("=" * 60)
    print("AI-Powered Portfolio: Video Processing Pipeline")
    print("=" * 60)

    if not os.path.exists("video.mp4"):
        print("Note: 'video.mp4' not found in workspace.")
        print("When your generated Google Flow video.mp4 is available:")
        print("  1. Place 'video.mp4' in this directory")
        print("  2. Run: python3 scripts/process_video.py")
        print("The system will extract all frames, de-fringe, crop, and generate manifest.json.")
        return

    # Create directories
    os.makedirs("public/frames/lg", exist_ok=True)
    os.makedirs("public/frames/sm", exist_ok=True)

    print("[Step 1] Extracting raw frames...")
    extract_frames("video.mp4", "full")

    print("[Step 2] Initializing rembg u2net_human_seg model...")
    session = new_session("u2net_human_seg")

    frame_files = sorted(glob.glob("full/f*.png"))
    total_frames = len(frame_files)
    print(f"Total extracted frames: {total_frames}")

    # Shot detection
    cuts = detect_shot_cuts("video.mp4")
    if not cuts or len(cuts) < 3:
        # Default evenly spaced 4 shots
        step = total_frames // 4
        cuts = [step, step * 2, step * 3]

    shot_ranges = [
        (0, cuts[0] - 1),
        (cuts[0], cuts[1] - 1),
        (cuts[1], cuts[2] - 1),
        (cuts[2], total_frames - 1)
    ]
    print(f"Identified shot ranges: {shot_ranges}")

    shots_manifest = []

    for shot_idx, (s_from, s_to) in enumerate(shot_ranges):
        print(f"\nProcessing Shot {shot_idx + 1} (frames {s_from} to {s_to})...")
        is_laptop = (shot_idx == 2)

        shot_alphas = []
        shot_person_alphas = []
        processed_images = []

        for f_idx in range(s_from, s_to + 1):
            img_path = f"full/f{f_idx:03d}.png"
            src_img = Image.open(img_path)
            res_img, a_mask, p_mask = process_frame(src_img, session, is_laptop)
            processed_images.append((f_idx, res_img))
            shot_alphas.append(a_mask)
            shot_person_alphas.append(p_mask)

        # Union bounding box of alpha > 6 / 255 (~0.024)
        union_alpha = np.maximum.reduce(shot_alphas)
        active_coords = np.argwhere(union_alpha > 0.024)

        if len(active_coords) > 0:
            ymin, xmin = active_coords.min(axis=0)
            ymax, xmax = active_coords.max(axis=0)
            box = [int(xmin), int(ymin), int(xmax - xmin), int(ymax - ymin)]
        else:
            box = [0, 0, 1600, 900]

        # Calculate cx: alpha-weighted mean x of top 45% of rows
        target_p_alpha = np.mean(shot_person_alphas if is_laptop else shot_alphas, axis=0)
        top_45_rows = target_p_alpha[:int(900 * 0.45), :]
        x_indices = np.arange(1600)
        weights = top_45_rows.sum(axis=0)
        if weights.sum() > 0:
            cx = float((weights * x_indices).sum() / weights.sum() / 1600.0)
        else:
            cx = 0.50

        shots_manifest.append({
            "from": s_from,
            "to": s_to,
            "box": box,
            "cx": round(cx, 4)
        })

        # Save cropped frames
        for f_idx, res_img in processed_images:
            cropped = res_img.crop((box[0], box[1], box[0] + box[2], box[1] + box[3]))
            # lg
            cropped.save(f"public/frames/lg/f{f_idx:03d}.webp", "WEBP", quality=80, alpha_quality=90)
            # sm (half size)
            sm_w = max(1, box[2] // 2)
            sm_h = max(1, box[3] // 2)
            sm_img = cropped.resize((sm_w, sm_h), Image.Resampling.LANCZOS)
            sm_img.save(f"public/frames/sm/f{f_idx:03d}.webp", "WEBP", quality=78)

    manifest_data = {
        "w": 1600,
        "h": 900,
        "count": total_frames,
        "shots": shots_manifest
    }

    with open("public/frames/manifest.json", "w") as f:
        json.dump(manifest_data, f, indent=2)

    print("\nProcessing complete! Manifest written to public/frames/manifest.json")

if __name__ == "__main__":
    main()

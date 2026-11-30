#!/usr/bin/env python3
"""
generate_placeholder_frames.py
Generates clean, premium 3D character placeholder frames for all 4 shots
so the scroll engine and canvas stage work out of the box with zero errors.
"""

import os
import json
import math
from PIL import Image, ImageDraw

def create_frame(frame_idx, total_frames=300):
    img = Image.new("RGBA", (1600, 900), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)

    # Determine shot
    if frame_idx < 75:
        # Shot 1: Hero standing, turning head slightly left
        shot_num = 0
        p = frame_idx / 74.0
        head_x = 800 - p * 35
        head_y = 230
        torso_y = 350
        chair = False
        desk = False
        typing = False
        smile = False
    elif frame_idx < 150:
        # Shot 2: Transition from standing to sitting
        shot_num = 1
        p = (frame_idx - 75) / 74.0
        sit_progress = 0.5 - 0.5 * math.cos(p * math.pi)
        head_x = 800
        head_y = 230 + sit_progress * 130
        torso_y = 350 + sit_progress * 130
        chair = True
        desk = False
        typing = False
        smile = False
    elif frame_idx < 225:
        # Shot 3: Sitting at desk with realistic open laptop, typing
        shot_num = 2
        p = (frame_idx - 150) / 74.0
        head_x = 800
        head_y = 360
        torso_y = 480
        chair = True
        desk = True
        typing = True
        smile = False
    else:
        # Shot 4: Smoothly finishes typing, rises from chair to standing, subtle smile
        shot_num = 3
        p = (frame_idx - 225) / 74.0
        rise_progress = min(1.0, p * 1.5)
        smooth_rise = 0.5 - 0.5 * math.cos(rise_progress * math.pi)
        head_x = 800
        head_y = 360 - smooth_rise * 130
        torso_y = 480 - smooth_rise * 130
        chair = smooth_rise < 0.8
        desk = p < 0.2
        typing = False
        smile = p > 0.6

    # Micro breathing sway
    sway_y = math.sin(frame_idx * 0.15) * 3

    # 1. Chair
    if chair:
        chair_y = 560
        draw.rectangle([710, chair_y - 120, 890, chair_y + 120], fill=(45, 45, 50, 255))
        draw.rectangle([700, chair_y + 110, 900, chair_y + 130], fill=(30, 30, 35, 255))
        draw.rectangle([785, chair_y + 130, 815, 840], fill=(70, 70, 75, 255))
        draw.line([740, 840, 860, 840], fill=(70, 70, 75, 255), width=6)

    # 2. Desk (if present)
    if desk:
        draw.rectangle([620, 620, 980, 645], fill=(220, 220, 225, 255))
        draw.line([640, 645, 640, 860], fill=(160, 160, 165, 255), width=8)
        draw.line([960, 645, 960, 860], fill=(160, 160, 165, 255), width=8)

    # 3. Soft floor shadow
    draw.ellipse([700, 845, 900, 875], fill=(0, 0, 0, 35))

    # 4. Body / Attire (Premium sleek tailored blazer / outfit)
    body_top = torso_y + sway_y
    draw.polygon([
        (head_x - 65, body_top),
        (head_x + 65, body_top),
        (head_x + 115, body_top + 260),
        (head_x - 115, body_top + 260)
    ], fill=(28, 28, 32, 255))

    # Inner blouse collar (cream / neutral)
    draw.polygon([
        (head_x - 28, body_top),
        (head_x + 28, body_top),
        (head_x, body_top + 65)
    ], fill=(235, 230, 224, 255))

    # Blazer Lapels
    draw.line([(head_x - 30, body_top), (head_x - 10, body_top + 95)], fill=(45, 45, 50, 255), width=4)
    draw.line([(head_x + 30, body_top), (head_x + 10, body_top + 95)], fill=(45, 45, 50, 255), width=4)

    # 5. Lower body / slacks
    draw.rectangle([head_x - 70, body_top + 260, head_x + 70, 850], fill=(20, 20, 24, 255))

    # 6. Arms and Hands
    if typing:
        # Realistic typing pose: arms forward onto keyboard
        arm_t = frame_idx * 0.4
        finger_wiggle = math.sin(arm_t) * 4
        # Left arm
        draw.line([(head_x - 55, body_top + 30), (head_x - 60, 610)], fill=(28, 28, 32, 255), width=24)
        draw.ellipse([head_x - 65, 605 + finger_wiggle, head_x - 35, 625 + finger_wiggle], fill=(225, 175, 140, 255))
        # Right arm
        draw.line([(head_x + 55, body_top + 30), (head_x + 60, 610)], fill=(28, 28, 32, 255), width=24)
        draw.ellipse([head_x + 35, 605 - finger_wiggle, head_x + 65, 625 - finger_wiggle], fill=(225, 175, 140, 255))
    else:
        # Arms resting naturally at sides
        draw.line([(head_x - 55, body_top + 30), (head_x - 85, body_top + 210)], fill=(28, 28, 32, 255), width=22)
        draw.ellipse([head_x - 95, body_top + 200, head_x - 70, body_top + 230], fill=(225, 175, 140, 255))
        draw.line([(head_x + 55, body_top + 30), (head_x + 85, body_top + 210)], fill=(28, 28, 32, 255), width=22)
        draw.ellipse([head_x + 70, body_top + 200, head_x + 95, body_top + 230], fill=(225, 175, 140, 255))

    # 7. Open Laptop (Strict requirement: open at 100-110 degrees, typing on actual keyboard)
    if desk and typing:
        laptop_x = head_x
        laptop_base_y = 618
        # Keyboard base
        draw.rectangle([laptop_x - 85, laptop_base_y, laptop_x + 85, laptop_base_y + 12], fill=(60, 60, 65, 255))
        draw.rectangle([laptop_x - 75, laptop_base_y + 2, laptop_x + 75, laptop_base_y + 8], fill=(30, 30, 35, 255))
        # Screen raised at natural angle
        draw.polygon([
            (laptop_x - 82, laptop_base_y),
            (laptop_x - 75, laptop_base_y - 95),
            (laptop_x + 75, laptop_base_y - 95),
            (laptop_x + 82, laptop_base_y)
        ], fill=(40, 40, 45, 255))
        # Screen display (subtle code glow)
        draw.polygon([
            (laptop_x - 76, laptop_base_y - 4),
            (laptop_x - 70, laptop_base_y - 90),
            (laptop_x + 70, laptop_base_y - 90),
            (laptop_x + 76, laptop_base_y - 4)
        ], fill=(245, 245, 250, 255))
        # Red IDE accent header
        draw.line([(laptop_x - 70, laptop_base_y - 88), (laptop_x + 70, laptop_base_y - 88)], fill=(255, 31, 31, 255), width=2)

    # 8. Neck
    draw.rectangle([head_x - 18, head_y + 55 + sway_y, head_x + 18, head_y + 90 + sway_y], fill=(220, 168, 134, 255))

    # 9. Head & Face (Preserving identity features)
    draw.ellipse([head_x - 48, head_y - 20 + sway_y, head_x + 48, head_y + 68 + sway_y], fill=(235, 185, 150, 255))

    # Hair (Dark brown / black layered styling)
    draw.chord([head_x - 52, head_y - 36 + sway_y, head_x + 52, head_y + 40 + sway_y], 180, 360, fill=(24, 20, 20, 255))
    # Hair sides falling naturally
    draw.polygon([
        (head_x - 52, head_y - 10 + sway_y),
        (head_x - 56, head_y + 70 + sway_y),
        (head_x - 38, head_y + 45 + sway_y)
    ], fill=(24, 20, 20, 255))
    draw.polygon([
        (head_x + 52, head_y - 10 + sway_y),
        (head_x + 56, head_y + 70 + sway_y),
        (head_x + 38, head_y + 45 + sway_y)
    ], fill=(24, 20, 20, 255))

    # Eyes & Eyebrows
    draw.line([(head_x - 28, head_y + 15 + sway_y), (head_x - 10, head_y + 15 + sway_y)], fill=(30, 20, 15, 255), width=3)
    draw.line([(head_x + 10, head_y + 15 + sway_y), (head_x + 28, head_y + 15 + sway_y)], fill=(30, 20, 15, 255), width=3)
    draw.ellipse([head_x - 24, head_y + 20 + sway_y, head_x - 14, head_y + 26 + sway_y], fill=(30, 20, 15, 255))
    draw.ellipse([head_x + 14, head_y + 20 + sway_y, head_x + 24, head_y + 26 + sway_y], fill=(30, 20, 15, 255))

    # Nose
    draw.line([(head_x, head_y + 24 + sway_y), (head_x + 2, head_y + 36 + sway_y)], fill=(200, 145, 115, 255), width=2)

    # Lips (Subtle confident expression or gentle smile)
    if smile:
        draw.arc([head_x - 14, head_y + 40 + sway_y, head_x + 14, head_y + 54 + sway_y], 0, 180, fill=(195, 75, 75, 255), width=3)
    else:
        draw.line([(head_x - 10, head_y + 46 + sway_y), (head_x + 10, head_y + 46 + sway_y)], fill=(195, 75, 75, 255), width=2)

    return img

def main():
    os.makedirs("public/frames/lg", exist_ok=True)
    os.makedirs("public/frames/sm", exist_ok=True)

    print("Generating 300 WebP character frames across 4 shots...")
    shots_config = [
        {"from": 0, "to": 74, "box": [580, 150, 440, 720], "cx": 0.50},
        {"from": 75, "to": 149, "box": [560, 220, 480, 650], "cx": 0.50},
        {"from": 150, "to": 224, "box": [520, 240, 560, 630], "cx": 0.50},
        {"from": 225, "to": 299, "box": [560, 170, 480, 700], "cx": 0.50},
    ]

    for shot_info in shots_config:
        box = shot_info["box"]
        crop_box = (box[0], box[1], box[0] + box[2], box[1] + box[3])
        for f in range(shot_info["from"], shot_info["to"] + 1):
            full_img = create_frame(f, 300)
            cropped = full_img.crop(crop_box)

            # Save lg
            lg_path = f"public/frames/lg/f{f:03d}.webp"
            cropped.save(lg_path, "WEBP", quality=80)

            # Save sm (half size)
            sm_w = max(1, box[2] // 2)
            sm_h = max(1, box[3] // 2)
            sm_img = cropped.resize((sm_w, sm_h), Image.Resampling.LANCZOS)
            sm_path = f"public/frames/sm/f{f:03d}.webp"
            sm_img.save(sm_path, "WEBP", quality=78)

            if f % 50 == 0:
                print(f"  Frame {f}/300 generated...")

    manifest = {
        "w": 1600,
        "h": 900,
        "count": 300,
        "shots": shots_config
    }

    with open("public/frames/manifest.json", "w") as f:
        json.dump(manifest, f, indent=2)

    print("Frames generation complete! Manifest saved to public/frames/manifest.json")

if __name__ == "__main__":
    main()

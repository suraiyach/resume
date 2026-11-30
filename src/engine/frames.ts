export interface ManifestShot {
  from: number;
  to: number;
  box: [number, number, number, number]; // [x, y, w, h]
  cx: number;
}

export interface FrameManifest {
  w: number;
  h: number;
  count: number;
  shots: ManifestShot[];
}

export type ProgressCallback = (progress: number, loadedCount: number, totalCount: number) => void;

class FrameLoaderEngine {
  public manifest: FrameManifest | null = null;
  public loadedFrames = new Map<number, HTMLImageElement>();
  private loadingSet = new Set<number>();
  private progressCallbacks = new Set<ProgressCallback>();
  private isMobile = false;
  private basePath = './frames';

  public async init(onProgress?: ProgressCallback): Promise<void> {
    if (onProgress) this.progressCallbacks.add(onProgress);

    if (typeof window !== 'undefined') {
      this.isMobile = window.innerWidth < 820;
    }

    try {
      const res = await fetch(`${this.basePath}/manifest.json`);
      if (!res.ok) {
        throw new Error(`Failed to load manifest: ${res.statusText}`);
      }
      this.manifest = (await res.json()) as FrameManifest;
    } catch (err) {
      console.warn('Manifest loading fallback used:', err);
      // Fallback default manifest if not yet extracted
      this.manifest = {
        w: 1600,
        h: 900,
        count: 300,
        shots: [
          { from: 0, to: 74, box: [380, 40, 840, 860], cx: 0.50 },
          { from: 75, to: 149, box: [350, 80, 900, 820], cx: 0.48 },
          { from: 150, to: 224, box: [280, 100, 1040, 800], cx: 0.52 },
          { from: 225, to: 299, box: [360, 50, 880, 850], cx: 0.50 },
        ],
      };
    }

    if (!this.manifest) return;

    // Load initial critical frames in stride order
    await this.startStreaming();
  }

  public subscribeProgress(cb: ProgressCallback): () => void {
    this.progressCallbacks.add(cb);
    return () => {
      this.progressCallbacks.delete(cb);
    };
  }

  private emitProgress() {
    if (!this.manifest) return;
    const total = this.manifest.count;
    const loaded = this.loadedFrames.size;
    // Preloader tracks reaching 25% (first quarter) as 100% ready
    const quarter = Math.ceil(total * 0.25);
    const normalized = Math.min(100, Math.round((loaded / quarter) * 100));
    this.progressCallbacks.forEach((cb) => cb(normalized, loaded, total));
  }

  private async loadSingleFrame(frameIndex: number): Promise<HTMLImageElement | null> {
    if (this.loadedFrames.has(frameIndex)) {
      return this.loadedFrames.get(frameIndex)!;
    }
    if (this.loadingSet.has(frameIndex)) return null;

    this.loadingSet.add(frameIndex);
    const padded = String(frameIndex).padStart(3, '0');
    const folder = this.isMobile ? 'sm' : 'lg';
    const src = `${this.basePath}/${folder}/f${padded}.webp`;

    return new Promise((resolve) => {
      const img = new Image();
      img.src = src;

      img.decode()
        .then(() => {
          this.loadedFrames.set(frameIndex, img);
          this.loadingSet.delete(frameIndex);
          this.emitProgress();
          resolve(img);
        })
        .catch(() => {
          // If webp is not found on disk, create procedural high-res SVG canvas fallback
          const fallback = this.createFallbackFrame(frameIndex);
          this.loadedFrames.set(frameIndex, fallback);
          this.loadingSet.delete(frameIndex);
          this.emitProgress();
          resolve(fallback);
        });
    });
  }

  private createFallbackFrame(frameIndex: number): HTMLImageElement {
    const canvas = document.createElement('canvas');
    canvas.width = 800;
    canvas.height = 900;
    const ctx = canvas.getContext('2d')!;

    // Clean transparent canvas representing the 3D character
    ctx.clearRect(0, 0, 800, 900);

    // Subtle 3D character silhouette / stylized representation
    const shot = this.getShotForFrame(frameIndex);
    const shotNum = shot ? this.manifest?.shots.indexOf(shot) ?? 0 : 0;
    const progressInShot = shot ? (frameIndex - shot.from) / (shot.to - shot.from || 1) : 0;

    // Head position and torso
    const centerX = 400;
    let headY = 160;
    let torsoY = 280;

    if (shotNum === 1 || shotNum === 2) {
      // Sitting / typing
      headY = 220;
      torsoY = 340;
    }

    // Gentle head turn / breathing motion
    const sway = Math.sin(frameIndex * 0.1) * 3;

    // Draw shadow / base
    const grad = ctx.createRadialGradient(centerX, 850, 10, centerX, 850, 180);
    grad.addColorStop(0, 'rgba(0,0,0,0.12)');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.ellipse(centerX, 850, 160, 24, 0, 0, Math.PI * 2);
    ctx.fill();

    // Body / Outfit
    ctx.fillStyle = '#18181b';
    ctx.beginPath();
    ctx.moveTo(centerX - 95, torsoY + 220);
    ctx.quadraticCurveTo(centerX - 105, torsoY + 60, centerX - 55, torsoY);
    ctx.lineTo(centerX + 55, torsoY);
    ctx.quadraticCurveTo(centerX + 105, torsoY + 60, centerX + 95, torsoY + 220);
    ctx.closePath();
    ctx.fill();

    // Neck
    ctx.fillStyle = '#e2a97e';
    ctx.beginPath();
    ctx.rect(centerX - 22, headY + 70, 44, 40);
    ctx.fill();

    // Head
    ctx.beginPath();
    ctx.ellipse(centerX + sway, headY, 52, 68, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#f5c6a5';
    ctx.fill();

    // Hair
    ctx.fillStyle = '#1c1917';
    ctx.beginPath();
    ctx.arc(centerX + sway, headY - 12, 58, Math.PI * 0.8, Math.PI * 2.2);
    ctx.fill();

    // If typing shot (Shot 2), draw open laptop
    if (shotNum === 2) {
      ctx.fillStyle = '#27272a';
      // Laptop base
      ctx.fillRect(centerX - 90, 520, 180, 12);
      // Laptop screen at ~105 degree angle
      ctx.fillStyle = '#3f3f46';
      ctx.beginPath();
      ctx.moveTo(centerX - 80, 520);
      ctx.lineTo(centerX - 75, 410);
      ctx.lineTo(centerX + 75, 410);
      ctx.lineTo(centerX + 80, 520);
      ctx.closePath();
      ctx.fill();

      // Screen glow
      ctx.fillStyle = 'rgba(255, 31, 31, 0.25)';
      ctx.fillRect(centerX - 70, 418, 140, 95);
    }

    const img = new Image();
    img.src = canvas.toDataURL('image/png');
    return img;
  }

  private async startStreaming() {
    if (!this.manifest) return;
    const total = this.manifest.count;

    // Shot boundary frames first
    const boundaryFrames: number[] = [];
    this.manifest.shots.forEach((shot) => {
      boundaryFrames.push(shot.from);
      boundaryFrames.push(shot.to);
    });

    for (const f of boundaryFrames) {
      await this.loadSingleFrame(f);
    }

    // Stride order: 8 -> 4 -> 2 -> 1
    const strides = [8, 4, 2, 1];
    (async () => {
      for (const stride of strides) {
        for (let i = 0; i < total; i += stride) {
          if (!this.loadedFrames.has(i)) {
            await this.loadSingleFrame(i);
          }
        }
      }
    })();
  }

  public getShotForFrame(f: number): ManifestShot | null {
    if (!this.manifest) return null;
    const roundF = Math.round(f);
    for (const shot of this.manifest.shots) {
      if (roundF >= Math.min(shot.from, shot.to) && roundF <= Math.max(shot.from, shot.to)) {
        return shot;
      }
    }
    return this.manifest.shots[0] || null;
  }

  public getFrame(f: number): {
    img: HTMLImageElement | null;
    shot: ManifestShot | null;
    loadedCount: number;
  } {
    const shot = this.getShotForFrame(f);
    const roundF = Math.round(f);

    if (this.loadedFrames.has(roundF)) {
      return {
        img: this.loadedFrames.get(roundF)!,
        shot,
        loadedCount: this.loadedFrames.size,
      };
    }

    // Fall back to nearest loaded frame in same shot
    if (shot) {
      let nearestDist = Infinity;
      let nearestFrame = roundF;
      for (const k of this.loadedFrames.keys()) {
        if (k >= Math.min(shot.from, shot.to) && k <= Math.max(shot.from, shot.to)) {
          const dist = Math.abs(k - roundF);
          if (dist < nearestDist) {
            nearestDist = dist;
            nearestFrame = k;
          }
        }
      }

      if (this.loadedFrames.has(nearestFrame)) {
        return {
          img: this.loadedFrames.get(nearestFrame)!,
          shot,
          loadedCount: this.loadedFrames.size,
        };
      }
    }

    // Fall back to any loaded frame or null
    const firstLoaded = this.loadedFrames.values().next().value || null;
    return {
      img: firstLoaded,
      shot,
      loadedCount: this.loadedFrames.size,
    };
  }
}

export const frameLoader = new FrameLoaderEngine();

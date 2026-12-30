import React, { useEffect, useRef, useState } from 'react';

const FRAME_NAMES = [
  'sit_idle_0',
  'sit_idle_1',
  'walk_right_0',
  'walk_right_1',
  'walk_right_2',
  'walk_right_3',
  'walk_left_0',
  'walk_left_1',
  'walk_left_2',
  'walk_left_3',
  'jump_0',
  'jump_1',
  'sleep_0',
  'sleep_1',
  'sleep_belly_0',
  'sleep_belly_1',
  'belly_rub_0',
  'belly_rub_1',
  'sleep_sploot_0',
  'sleep_loaf_0',
  'stretch_0',
  'stretch_1',
  'groom_0',
  'groom_1',
  'groom_2',
  'stand_front',
] as const;

type FrameName = (typeof FRAME_NAMES)[number];
type SleepPose = 'curled' | 'bellyUp' | 'sploot' | 'loaf';
type CatState = 'idle' | 'walk' | 'jump' | 'sleep' | 'groom' | 'stretch' | 'bellyRub';

interface LoadedSprite {
  img: HTMLImageElement;
  w: number;
  h: number;
  alpha: Uint8ClampedArray;
}

type SpriteMap = Record<FrameName, LoadedSprite>;

interface Bounds {
  minX: number;
  maxX: number;
  minY: number;
  floorY: number;
  displaySize: number;
}

const SLEEP_POSES: SleepPose[] = ['curled', 'bellyUp', 'sploot', 'loaf'];
const SOURCE_SIZE = 224;
const GRAVITY = 1400;

function rand(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function loadCatSprites(folder: string): Promise<SpriteMap> {
  const entries: Array<[FrameName, LoadedSprite]> = [];
  return Promise.all(
    FRAME_NAMES.map(
      (name) =>
        new Promise<void>((resolve, reject) => {
          const img = new Image();
          img.onload = () => {
            const off = document.createElement('canvas');
            off.width = img.width;
            off.height = img.height;
            const octx = off.getContext('2d');
            if (octx) {
              octx.drawImage(img, 0, 0);
              const rgba = octx.getImageData(0, 0, img.width, img.height).data;
              const alpha = new Uint8ClampedArray(img.width * img.height);
              for (let i = 0; i < alpha.length; i++) {
                alpha[i] = rgba[i * 4 + 3];
              }
              entries.push([name, { img, w: img.width, h: img.height, alpha }]);
            }
            resolve();
          };
          img.onerror = () => reject(new Error(`Failed to load /desk-cats/${folder}/${name}.png`));
          img.src = `/desk-cats/${folder}/${name}.png`;
        })
    )
  ).then(() => Object.fromEntries(entries) as SpriteMap);
}

class PixelCatEntity {
  id: string;
  sprites: SpriteMap;
  x: number;
  y: number;
  airOffset = 0;
  airVy = 0;
  vx = 0;
  facingRight: boolean;

  state: CatState = 'idle';
  sleepPose: SleepPose = 'curled';
  jumpPhase: 'crouch' | 'air' | 'land' = 'crouch';
  stateTimer = rand(2.0, 4.0);
  animTimer = 0;
  frameIndex = 0;

  blinkTimer = rand(2.0, 4.2);
  isBlinking = false;
  sleepElapsed = 0;
  bellyRubElapsed = 0;
  standFrontTimer = 0;

  isDragging = false;
  dragOffset = { x: 0, y: 0 };
  dropTargetY: number | null = null;

  speechBubble: string | null = null;
  speechBubbleTimer = 0;

  interactionCooldown = 8.0;
  isMeetingPause = false;
  isCuddling = false;

  private finalDest: { x: number; y: number } | null = null;
  private arrivalAction: (() => void) | null = null;
  private walkSpeed = 48;
  private walkElapsed = 0;
  private walkStartX = 0;
  private walkStartY = 0;
  private walkEndX = 0;
  private walkEndY = 0;
  private walkDuration = 1;
  private walkWaveAmp = 0;
  private walkPhase = 0;

  private isTargetedLeap = false;
  private leapStart = { x: 0, y: 0 };
  private leapEnd = { x: 0, y: 0 };
  private leapElapsed = 0;
  private leapDuration = 0.6;
  private leapArcHeight = 55;

  constructor(id: string, sprites: SpriteMap, x: number, y: number, facingRight: boolean) {
    this.id = id;
    this.sprites = sprites;
    this.x = x;
    this.y = y;
    this.facingRight = facingRight;
    this.walkStartX = x;
    this.walkStartY = y;
    this.walkEndX = x;
    this.walkEndY = y;
  }

  get hasActiveDestination(): boolean {
    return this.finalDest !== null || this.isTargetedLeap;
  }

  getDrawRect(displaySize: number): { x: number; y: number; w: number; h: number } {
    const bottomPad = 12 * (displaySize / SOURCE_SIZE);
    let breathScaleY = 1.0;
    if (this.state === 'sleep' && (this.sleepPose === 'sploot' || this.sleepPose === 'loaf')) {
      breathScaleY = 1.0 + 0.022 * Math.sin(this.sleepElapsed * 2.2);
    }
    const h = displaySize * breathScaleY;
    return {
      x: this.x - displaySize * 0.5,
      y: this.y - this.airOffset - h + bottomPad * breathScaleY,
      w: displaySize,
      h,
    };
  }

  say(text: string, duration = 2.6): void {
    this.speechBubble = text;
    this.speechBubbleTimer = duration;
  }

  getRenderFrame(): { frame: LoadedSprite; flip: boolean } {
    if (this.isDragging || this.dropTargetY !== null) {
      return { frame: this.sprites.jump_1, flip: !this.facingRight };
    }
    if (this.standFrontTimer > 0 && this.state === 'idle') {
      return { frame: this.sprites.stand_front, flip: false };
    }
    switch (this.state) {
      case 'idle':
        return {
          frame: this.sprites[this.isBlinking ? 'sit_idle_1' : 'sit_idle_0'],
          flip: !this.facingRight,
        };
      case 'walk': {
        const prefix = this.facingRight ? 'walk_right_' : 'walk_left_';
        const key = `${prefix}${this.frameIndex % 4}` as FrameName;
        return { frame: this.sprites[key], flip: false };
      }
      case 'jump':
        return {
          frame: this.sprites[this.jumpPhase === 'air' ? 'jump_1' : 'jump_0'],
          flip: !this.facingRight,
        };
      case 'sleep':
        if (this.sleepPose === 'curled') {
          return {
            frame: this.sprites[(this.frameIndex % 2 === 0 ? 'sleep_0' : 'sleep_1') as FrameName],
            flip: false,
          };
        }
        if (this.sleepPose === 'bellyUp') {
          return {
            frame: this.sprites[(this.frameIndex % 2 === 0 ? 'sleep_belly_0' : 'sleep_belly_1') as FrameName],
            flip: false,
          };
        }
        if (this.sleepPose === 'sploot') {
          return { frame: this.sprites.sleep_sploot_0, flip: false };
        }
        return { frame: this.sprites.sleep_loaf_0, flip: false };
      case 'groom': {
        const seq: FrameName[] = ['groom_0', 'groom_1', 'groom_2', 'groom_1'];
        return { frame: this.sprites[seq[this.frameIndex % seq.length]], flip: !this.facingRight };
      }
      case 'stretch':
        return {
          frame: this.sprites[(this.frameIndex % 2 === 0 ? 'stretch_0' : 'stretch_1') as FrameName],
          flip: !this.facingRight,
        };
      case 'bellyRub':
        return {
          frame: this.sprites[(this.frameIndex % 2 === 0 ? 'belly_rub_0' : 'belly_rub_1') as FrameName],
          flip: false,
        };
    }
  }

  hitTest(px: number, py: number, displaySize: number): boolean {
    const r = this.getDrawRect(displaySize);
    if (px < r.x || px > r.x + r.w || py < r.y || py > r.y + r.h) return false;
    const { frame, flip } = this.getRenderFrame();
    let nx = (px - r.x) / r.w;
    if (flip) nx = 1 - nx;
    const ny = (py - r.y) / r.h;
    const cx = Math.floor(nx * frame.w);
    const cy = Math.floor(ny * frame.h);
    const radius = 8;
    for (let y = Math.max(0, cy - radius); y <= Math.min(frame.h - 1, cy + radius); y++) {
      for (let x = Math.max(0, cx - radius); x <= Math.min(frame.w - 1, cx + radius); x++) {
        if (frame.alpha[y * frame.w + x] > 20) return true;
      }
    }
    return false;
  }

  update(dt: number, bounds: Bounds): void {
    const cdt = Math.min(dt, 0.05);
    if (this.interactionCooldown > 0) this.interactionCooldown = Math.max(0, this.interactionCooldown - cdt);
    if (this.speechBubbleTimer > 0) {
      this.speechBubbleTimer = Math.max(0, this.speechBubbleTimer - cdt);
      if (this.speechBubbleTimer <= 0) this.speechBubble = null;
    }

    if (this.isDragging) {
      this.x = clamp(this.x, bounds.minX, bounds.maxX);
      this.y = clamp(this.y, bounds.minY, bounds.floorY);
      this.airOffset = 0;
      return;
    }

    if (this.dropTargetY !== null) {
      this.airVy += GRAVITY * cdt;
      this.y += this.airVy * cdt;
      if (this.y >= this.dropTargetY) {
        this.y = this.dropTargetY;
        this.airVy = 0;
        this.dropTargetY = null;
        this.state = 'jump';
        this.jumpPhase = 'land';
        this.stateTimer = 0.12;
      }
      return;
    }

    if (this.standFrontTimer > 0) this.standFrontTimer = Math.max(0, this.standFrontTimer - cdt);

    switch (this.state) {
      case 'idle':
        this.airOffset = 0;
        this.blinkTimer -= cdt;
        if (this.blinkTimer <= 0) {
          this.isBlinking = !this.isBlinking;
          this.blinkTimer = this.isBlinking ? 0.16 : rand(2.3, 4.6);
        }
        this.stateTimer -= cdt;
        if (this.stateTimer <= 0 && !this.isMeetingPause) {
          this.chooseNextCozyBehavior(bounds);
        }
        break;

      case 'walk': {
        this.airOffset = 0;
        this.walkElapsed += cdt;
        const p = Math.min(1, this.walkElapsed / Math.max(0.05, this.walkDuration));
        const eased = p * p * (3 - 2 * p);
        const speedFactor = Math.max(0.35, 6 * p * (1 - p));
        const frameDuration = clamp(0.21 / speedFactor, 0.13, 0.28);

        this.animTimer += cdt;
        if (this.animTimer >= frameDuration) {
          this.animTimer -= frameDuration;
          this.frameIndex = (this.frameIndex + 1) % 4;
        }

        const bx = this.walkStartX + (this.walkEndX - this.walkStartX) * eased;
        const by = this.walkStartY + (this.walkEndY - this.walkStartY) * eased;
        const sway = this.walkWaveAmp * Math.sin(p * Math.PI) * Math.sin(p * Math.PI * 2 + this.walkPhase);

        this.x = clamp(bx, bounds.minX, bounds.maxX);
        this.y = clamp(by + sway, bounds.minY, bounds.floorY);

        if (p >= 1) {
          this.x = clamp(this.walkEndX, bounds.minX, bounds.maxX);
          this.y = clamp(this.walkEndY, bounds.minY, bounds.floorY);
          this.continueToDestination(bounds);
        }
        break;
      }

      case 'jump':
        if (this.jumpPhase === 'crouch') {
          this.stateTimer -= cdt;
          if (this.stateTimer <= 0) {
            this.jumpPhase = 'air';
            if (this.isTargetedLeap) {
              this.leapElapsed = 0;
            } else {
              this.airVy = rand(320, 400);
              const hop = rand(28, 52);
              this.vx = this.facingRight ? hop : -hop;
            }
          }
        } else if (this.jumpPhase === 'air') {
          if (this.isTargetedLeap) {
            this.leapElapsed += cdt;
            const t = Math.min(1, this.leapElapsed / Math.max(0.1, this.leapDuration));
            this.x = clamp(this.leapStart.x + (this.leapEnd.x - this.leapStart.x) * t, bounds.minX, bounds.maxX);
            this.y = clamp(this.leapStart.y + (this.leapEnd.y - this.leapStart.y) * t, bounds.minY, bounds.floorY);
            this.airOffset = 4 * this.leapArcHeight * t * (1 - t);
            if (t >= 1) {
              this.x = clamp(this.leapEnd.x, bounds.minX, bounds.maxX);
              this.y = clamp(this.leapEnd.y, bounds.minY, bounds.floorY);
              this.airOffset = 0;
              this.isTargetedLeap = false;
              this.jumpPhase = 'land';
              this.stateTimer = 0.12;
            }
          } else {
            this.airVy -= GRAVITY * cdt;
            this.x += this.vx * cdt;
            this.airOffset += this.airVy * cdt;
            if (this.x <= bounds.minX) {
              this.x = bounds.minX;
              this.facingRight = true;
              this.vx = Math.abs(this.vx);
            } else if (this.x >= bounds.maxX) {
              this.x = bounds.maxX;
              this.facingRight = false;
              this.vx = -Math.abs(this.vx);
            }
            if (this.airOffset <= 0) {
              this.airOffset = 0;
              this.vx = 0;
              this.airVy = 0;
              this.jumpPhase = 'land';
              this.stateTimer = 0.12;
            }
          }
        } else {
          this.airOffset = 0;
          this.stateTimer -= cdt;
          if (this.stateTimer <= 0) {
            if (this.finalDest) {
              this.continueToDestination(bounds);
            } else {
              this.enterIdle(rand(2.0, 4.2));
            }
          }
        }
        break;

      case 'sleep':
        this.airOffset = 0;
        this.sleepElapsed += cdt;
        this.animTimer += cdt;
        if (this.animTimer >= 0.95) {
          this.animTimer -= 0.95;
          this.frameIndex = (this.frameIndex + 1) % 2;
        }
        this.stateTimer -= cdt;
        if (this.stateTimer <= 0) {
          this.isCuddling = false;
          if (Math.random() < 0.65) {
            this.enterStretch();
          } else {
            this.enterIdle(rand(2.0, 4.0));
          }
        }
        break;

      case 'groom':
        this.airOffset = 0;
        this.animTimer += cdt;
        if (this.animTimer >= 0.25) {
          this.animTimer -= 0.25;
          this.frameIndex = (this.frameIndex + 1) % 4;
        }
        this.stateTimer -= cdt;
        if (this.stateTimer <= 0) this.enterIdle(rand(2.0, 4.0));
        break;

      case 'stretch':
        this.airOffset = 0;
        this.animTimer += cdt;
        if (this.animTimer >= 1.15) {
          this.animTimer -= 1.15;
          this.frameIndex = Math.min(this.frameIndex + 1, 1);
        }
        this.stateTimer -= cdt;
        if (this.stateTimer <= 0) this.enterIdle(rand(1.8, 3.5));
        break;

      case 'bellyRub':
        this.airOffset = 0;
        this.bellyRubElapsed += cdt;
        this.animTimer += cdt;
        if (this.animTimer >= 0.22) {
          this.animTimer -= 0.22;
          this.frameIndex = (this.frameIndex + 1) % 2;
        }
        this.stateTimer -= cdt;
        if (this.stateTimer <= 0) {
          this.enterSleep('bellyUp', rand(12.0, 22.0));
        }
        break;
    }
  }

  private chooseNextCozyBehavior(bounds: Bounds): void {
    this.isCuddling = false;
    const roll = Math.random();
    if (roll < 0.36) {
      // Roam across the viewport, gently favoring bottom/margins so center reading stays pleasant
      const sx = rand(bounds.minX + 12, bounds.maxX - 12);
      const sy = Math.random() < 0.55 ? bounds.floorY : rand(bounds.minY + 20, bounds.floorY);
      this.walkTo(sx, sy, rand(40, 54), () => {
        const after = Math.random();
        if (after < 0.5) {
          const pose = SLEEP_POSES[Math.floor(Math.random() * SLEEP_POSES.length)];
          this.enterSleep(pose, rand(14, 24));
        } else if (after < 0.74) {
          this.enterStretch();
        } else {
          this.enterIdle(rand(2.8, 5.5));
        }
      });
    } else if (roll < 0.54) {
      this.enterIdle(rand(2.8, 5.5));
    } else if (roll < 0.72) {
      this.enterGroom(rand(3.5, 6.0));
    } else if (roll < 0.85) {
      this.enterStretch();
    } else {
      const pose = SLEEP_POSES[Math.floor(Math.random() * SLEEP_POSES.length)];
      this.enterSleep(pose, rand(14, 24));
    }
  }

  walkTo(tx: number, ty: number, speed = 46, onArrival: (() => void) | null = null): void {
    this.isMeetingPause = false;
    this.isCuddling = false;
    this.standFrontTimer = 0;
    this.dropTargetY = null;
    this.airOffset = 0;
    this.isTargetedLeap = false;

    this.finalDest = { x: tx, y: ty };
    this.arrivalAction = onArrival;
    this.walkSpeed = speed;
    this.planNextStep();
  }

  private planNextStep(): void {
    if (!this.finalDest) return;
    const dx = this.finalDest.x - this.x;
    const dy = this.finalDest.y - this.y;
    const dist = Math.hypot(dx, dy);

    if (dist <= 10) {
      this.x = this.finalDest.x;
      this.y = this.finalDest.y;
      this.finalDest = null;
      const cb = this.arrivalAction;
      this.arrivalAction = null;
      if (cb) cb();
      else this.enterIdle(rand(2.5, 4.5));
      return;
    }

    if (Math.abs(dy) > 36 || (Math.abs(dy) > 14 && Math.abs(dy) > Math.abs(dx) * 0.45)) {
      const stepX = Math.abs(dx) > 175 ? (dx >= 0 ? 175 : -175) : dx * 0.75;
      const stepY = Math.abs(dy) > 155 ? (dy >= 0 ? 155 : -155) : dy;
      this.beginLeap(this.x + stepX, this.y + stepY);
      return;
    }

    const stepX = Math.abs(dx) > 220 ? (dx >= 0 ? 220 : -220) : dx;
    const stepY = dy;
    const segDist = Math.hypot(stepX, stepY);

    this.walkStartX = this.x;
    this.walkStartY = this.y;
    this.walkEndX = this.x + stepX;
    this.walkEndY = this.y + stepY;
    this.walkDuration = Math.max(0.65, segDist / this.walkSpeed);
    this.walkElapsed = 0;
    this.walkWaveAmp = clamp(segDist * 0.06, 5, 14) * (Math.random() < 0.5 ? 1 : -1);
    this.walkPhase = rand(0, Math.PI);
    if (Math.abs(stepX) > 2) this.facingRight = stepX >= 0;

    this.state = 'walk';
    this.frameIndex = 0;
    this.animTimer = 0;
  }

  private continueToDestination(bounds: Bounds): void {
    if (this.finalDest) {
      this.finalDest = {
        x: clamp(this.finalDest.x, bounds.minX, bounds.maxX),
        y: clamp(this.finalDest.y, bounds.minY, bounds.floorY),
      };
      this.planNextStep();
    } else {
      this.enterIdle(rand(2.5, 4.5));
    }
  }

  private beginLeap(tx: number, ty: number): void {
    this.isTargetedLeap = true;
    this.leapStart = { x: this.x, y: this.y };
    this.leapEnd = { x: tx, y: ty };
    const dist = Math.hypot(tx - this.x, ty - this.y);
    this.leapDuration = clamp(dist / 260, 0.45, 0.75);
    this.leapArcHeight = clamp(Math.abs(ty - this.y) * 0.35 + 32, 38, 82);
    this.leapElapsed = 0;
    if (Math.abs(tx - this.x) > 3) this.facingRight = tx >= this.x;
    this.state = 'jump';
    this.jumpPhase = 'crouch';
    this.stateTimer = 0.13;
  }

  enterIdle(duration: number, lookAtViewerFor = 0): void {
    this.state = 'idle';
    this.vx = 0;
    this.airOffset = 0;
    this.finalDest = null;
    this.arrivalAction = null;
    this.isTargetedLeap = false;
    this.isCuddling = false;
    this.isBlinking = false;
    this.blinkTimer = rand(1.5, 3.5);
    this.stateTimer = duration;
    this.standFrontTimer = lookAtViewerFor;
  }

  enterSleep(pose: SleepPose | null = null, duration = rand(14, 26), cuddling = false): void {
    this.state = 'sleep';
    this.sleepPose = pose || SLEEP_POSES[Math.floor(Math.random() * SLEEP_POSES.length)];
    this.vx = 0;
    this.airOffset = 0;
    this.finalDest = null;
    this.arrivalAction = null;
    this.isTargetedLeap = false;
    this.isMeetingPause = false;
    this.isCuddling = cuddling;
    this.standFrontTimer = 0;
    this.sleepElapsed = 0;
    this.frameIndex = 0;
    this.animTimer = 0;
    this.stateTimer = duration;
  }

  enterBellyRub(duration = 2.8): void {
    if (this.state !== 'bellyRub') {
      this.bellyRubElapsed = 0;
      this.frameIndex = 0;
      this.animTimer = 0;
    }
    this.state = 'bellyRub';
    this.vx = 0;
    this.airOffset = 0;
    this.finalDest = null;
    this.arrivalAction = null;
    this.isTargetedLeap = false;
    this.isMeetingPause = false;
    this.isCuddling = false;
    this.standFrontTimer = 0;
    this.stateTimer = duration;
  }

  enterStretch(duration = 2.3): void {
    this.state = 'stretch';
    this.vx = 0;
    this.airOffset = 0;
    this.finalDest = null;
    this.arrivalAction = null;
    this.isTargetedLeap = false;
    this.isMeetingPause = false;
    this.isCuddling = false;
    this.standFrontTimer = 0;
    this.frameIndex = 0;
    this.animTimer = 0;
    this.stateTimer = duration;
  }

  enterGroom(duration = rand(3.5, 5.5)): void {
    this.state = 'groom';
    this.vx = 0;
    this.airOffset = 0;
    this.finalDest = null;
    this.arrivalAction = null;
    this.isTargetedLeap = false;
    this.isCuddling = false;
    this.standFrontTimer = 0;
    this.frameIndex = 0;
    this.animTimer = 0;
    this.stateTimer = duration;
  }

  triggerJump(): void {
    this.finalDest = null;
    this.arrivalAction = null;
    this.isTargetedLeap = false;
    this.isMeetingPause = false;
    this.isCuddling = false;
    this.standFrontTimer = 0;
    this.dropTargetY = null;
    this.airOffset = 0;
    this.state = 'jump';
    this.jumpPhase = 'crouch';
    this.vx = 0;
    this.airVy = 0;
    this.stateTimer = 0.11;
  }

  releaseFromDrag(bounds: Bounds): void {
    this.y = clamp(this.y, bounds.minY, bounds.floorY);
    this.airOffset = 0;
    this.finalDest = null;
    this.arrivalAction = null;
    this.isTargetedLeap = false;
    this.isCuddling = false;
    if (this.y < bounds.floorY - 12) {
      this.dropTargetY = bounds.floorY;
      this.airVy = 0;
    } else {
      this.dropTargetY = null;
      this.enterIdle(rand(2.0, 4.0));
    }
  }

  toggleSleepWake(): void {
    if (this.state === 'sleep' || this.state === 'bellyRub') {
      this.isCuddling = false;
      this.enterStretch();
    } else {
      this.enterSleep();
    }
  }
}

export const PixelDeskCats: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const catsRef = useRef<PixelCatEntity[]>([]);
  const [visible, setVisible] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  const visibleRef = useRef(visible);
  visibleRef.current = visible;

  const getBounds = (): Bounds => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const displaySize = w < 768 ? 96 : 132;
    const halfW = displaySize * 0.36;
    const bodyH = displaySize * 0.8;
    return {
      minX: halfW + 12,
      maxX: Math.max(halfW + 16, w - halfW - 12),
      minY: 74 + bodyH,
      floorY: Math.max(74 + bodyH + 20, h - 14),
      displaySize,
    };
  };

  useEffect(() => {
    let cancelled = false;
    let rafId = 0;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = false;
    };
    resize();
    window.addEventListener('resize', resize);

    let meetingPairActive = false;
    let meetingTimer = 0;
    let nextAutoCuddleTimer = 18;

    const startCuddle = (cx: number, cy: number) => {
      const cats = catsRef.current;
      if (cats.length < 2) return;
      const offset = getBounds().displaySize * 0.25;
      const dur = rand(18, 28);
      const p1: SleepPose = Math.random() < 0.5 ? 'curled' : 'loaf';
      const p2: SleepPose = Math.random() < 0.5 ? 'curled' : Math.random() < 0.5 ? 'bellyUp' : 'sploot';
      cats[0].walkTo(cx - offset, cy, 46, () => cats[0].enterSleep(p1, dur, true));
      cats[1].walkTo(cx + offset, cy, 46, () => cats[1].enterSleep(p2, dur, true));
    };

    const catAt = (px: number, py: number): PixelCatEntity | null => {
      const displaySize = getBounds().displaySize;
      const cats = catsRef.current;
      for (let i = cats.length - 1; i >= 0; i--) {
        if (cats[i].hitTest(px, py, displaySize)) return cats[i];
      }
      return null;
    };

    let activeCat: PixelCatEntity | null = null;
    let downPt: { x: number; y: number } | null = null;
    let didDrag = false;
    let pendingClickTimer: number | null = null;
    let lastClickTime = 0;
    let lastClickCatId: string | null = null;
    let lastRubCatId: string | null = null;
    let lastRubPt: { x: number; y: number } | null = null;
    let rubAccum = 0;
    let lastRubTime = 0;

    const onWindowPointerMove = (e: PointerEvent) => {
      if (!visibleRef.current) {
        canvas.style.pointerEvents = 'none';
        return;
      }
      const x = e.clientX;
      const y = e.clientY;

      if (activeCat) {
        canvas.style.pointerEvents = 'auto';
        return;
      }

      const hovered = catAt(x, y);
      canvas.style.pointerEvents = hovered ? 'auto' : 'none';
      canvas.style.cursor = hovered ? 'grab' : 'default';

      const now = performance.now();
      if (now - lastRubTime > 700) rubAccum = 0;
      if (!hovered || hovered.isDragging || hovered.dropTargetY !== null) {
        lastRubCatId = null;
        rubAccum = 0;
        return;
      }
      if (lastRubCatId === hovered.id && lastRubPt) {
        const d = Math.hypot(x - lastRubPt.x, y - lastRubPt.y);
        if (d < 40) rubAccum += d;
        if (rubAccum >= 52) {
          rubAccum = 0;
          if (hovered.state !== 'bellyRub') {
            hovered.enterBellyRub(2.8);
            hovered.say('purrr~', 1.8);
          } else {
            hovered.stateTimer = 2.6;
          }
        }
      } else {
        lastRubCatId = hovered.id;
        rubAccum = 0;
      }
      lastRubPt = { x, y };
      lastRubTime = now;
    };

    const onPointerDown = (e: PointerEvent) => {
      if (!visibleRef.current) return;
      const cat = catAt(e.clientX, e.clientY);
      if (!cat) return;

      const now = performance.now();
      if (lastClickCatId === cat.id && now - lastClickTime < 320) {
        if (pendingClickTimer !== null) window.clearTimeout(pendingClickTimer);
        pendingClickTimer = null;
        activeCat = null;
        lastClickCatId = null;
        cat.toggleSleepWake();
        return;
      }
      lastClickTime = now;
      lastClickCatId = cat.id;

      activeCat = cat;
      downPt = { x: e.clientX, y: e.clientY };
      didDrag = false;
      cat.dragOffset = { x: cat.x - e.clientX, y: cat.y - e.clientY };
      canvas.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!activeCat || !downPt) return;
      if (!didDrag && Math.hypot(e.clientX - downPt.x, e.clientY - downPt.y) >= 4) {
        didDrag = true;
        if (pendingClickTimer !== null) window.clearTimeout(pendingClickTimer);
        pendingClickTimer = null;
        activeCat.isDragging = true;
        activeCat.isMeetingPause = false;
        activeCat.isCuddling = false;
        activeCat.dropTargetY = null;
      }
      if (didDrag) {
        activeCat.x = e.clientX + activeCat.dragOffset.x;
        activeCat.y = e.clientY + activeCat.dragOffset.y;
      }
    };

    const onPointerUp = () => {
      if (!activeCat) return;
      const cat = activeCat;
      activeCat = null;

      if (didDrag) {
        didDrag = false;
        cat.isDragging = false;
        cat.releaseFromDrag(getBounds());
        canvas.style.pointerEvents = 'none';
        return;
      }

      if (pendingClickTimer !== null) window.clearTimeout(pendingClickTimer);
      pendingClickTimer = window.setTimeout(() => {
        if ((cat.state === 'sleep' && cat.sleepPose === 'bellyUp') || cat.state === 'bellyRub') {
          cat.enterBellyRub(2.8);
          cat.say('purrr~', 1.8);
        } else {
          cat.triggerJump();
        }
      }, 220);
    };

    window.addEventListener('pointermove', onWindowPointerMove);
    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerup', onPointerUp);

    const drawZzz = (cat: PixelCatEntity, r: { x: number; y: number; w: number; h: number }) => {
      const glyphs = ['z', 'z', 'Z'];
      const cycle = 2.4;
      const bx = r.x + r.w * 0.28;
      const by = r.y + r.h * 0.36;
      ctx.save();
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      glyphs.forEach((g, idx) => {
        const phase = ((cat.sleepElapsed + idx * 0.75) % cycle) / cycle;
        const alpha = phase < 0.2 ? phase / 0.2 : Math.max(0, 1 - (phase - 0.2) / 0.8);
        const rise = phase * 28;
        const sway = Math.sin(phase * Math.PI * 2 + idx) * 4;
        ctx.font = `bold ${10 + idx * 2.5}px ui-monospace, monospace`;
        ctx.lineWidth = 3;
        ctx.strokeStyle = `rgba(38, 28, 34, ${alpha * 0.65})`;
        ctx.fillStyle = `rgba(255, 250, 252, ${alpha * 0.96})`;
        const gx = bx + idx * 7 + sway;
        const gy = by - rise;
        ctx.strokeText(g, gx, gy);
        ctx.fillText(g, gx, gy);
      });
      ctx.restore();
    };

    const drawHearts = (cat: PixelCatEntity, r: { x: number; y: number; w: number; h: number }) => {
      const glyphs = ['♥', '♡', '♥'];
      const cycle = 1.8;
      const bx = r.x + r.w * 0.5;
      const by = r.y + r.h * 0.32;
      ctx.save();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      glyphs.forEach((g, idx) => {
        const phase = ((cat.bellyRubElapsed + idx * 0.55) % cycle) / cycle;
        const alpha = phase < 0.2 ? phase / 0.2 : Math.max(0, 1 - (phase - 0.2) / 0.8);
        const rise = phase * 32;
        const sway = Math.sin(phase * Math.PI * 2 + idx * 1.4) * 8;
        ctx.font = `${12 + (idx % 2) * 3}px sans-serif`;
        ctx.fillStyle = `rgba(217, 108, 146, ${alpha * 0.95})`;
        ctx.fillText(g, bx + (idx - 1) * 12 + sway, by - rise);
      });
      ctx.restore();
    };

    const drawBubble = (text: string, r: { x: number; y: number; w: number; h: number }) => {
      ctx.save();
      ctx.font = '600 11px -apple-system, BlinkMacSystemFont, sans-serif';
      const tw = ctx.measureText(text).width;
      const bw = tw + 16;
      const bh = 24;
      const bx = clamp(r.x + r.w * 0.5 - bw * 0.5, 10, window.innerWidth - bw - 10);
      const by = Math.max(66, r.y - 8);
      ctx.fillStyle = 'rgba(255, 248, 251, 0.94)';
      ctx.strokeStyle = 'rgba(217, 140, 168, 0.45)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(bx, by, bw, bh, 9);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#3d2e34';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(text, bx + bw * 0.5, by + bh * 0.5 + 0.5);
      ctx.restore();
    };

    Promise.all([loadCatSprites('cat1'), loadCatSprites('cat2')]).then(([s1, s2]) => {
      if (cancelled) return;
      const b = getBounds();
      const cat1 = new PixelCatEntity('cat1', s1, window.innerWidth * 0.25, b.floorY, true);
      cat1.walkTo(window.innerWidth * 0.45, b.floorY, 48);

      const cat2 = new PixelCatEntity('cat2', s2, window.innerWidth * 0.72, b.floorY, false);
      cat2.enterSleep('bellyUp', 16);

      catsRef.current = [cat1, cat2];

      let last = performance.now();
      const tick = (now: number) => {
        if (cancelled) return;
        const dt = (now - last) / 1000;
        last = now;

        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

        if (visibleRef.current) {
          const bounds = getBounds();
          const cats = catsRef.current;
          cats.forEach((c) => c.update(dt, bounds));

          if (cats.length === 2) {
            const [c1, c2] = cats;
            if (!c1.isDragging && !c2.isDragging) {
              if (
                !c1.isCuddling &&
                !c2.isCuddling &&
                !c1.hasActiveDestination &&
                !c2.hasActiveDestination &&
                c1.state !== 'jump' &&
                c2.state !== 'jump' &&
                c1.state !== 'bellyRub' &&
                c2.state !== 'bellyRub'
              ) {
                nextAutoCuddleTimer -= dt;
                if (nextAutoCuddleTimer <= 0) {
                  nextAutoCuddleTimer = rand(26, 42);
                  startCuddle(
                    rand(bounds.minX + 50, Math.max(bounds.minX + 50, bounds.maxX - 50)),
                    Math.random() < 0.55 ? bounds.floorY : rand(bounds.minY + 20, bounds.floorY)
                  );
                }
              }

              const minSep =
                c1.isCuddling || c2.isCuddling ? bounds.displaySize * 0.48 : bounds.displaySize * 0.65;
              const noticeDist = bounds.displaySize * 0.9;
              const dist2D = Math.hypot(c1.x - c2.x, c1.y - c2.y);

              if (meetingPairActive) {
                meetingTimer -= dt;
                if (meetingTimer <= 0) {
                  meetingPairActive = false;
                  c1.isMeetingPause = false;
                  c2.isMeetingPause = false;
                  c1.interactionCooldown = rand(14, 24);
                  c2.interactionCooldown = rand(14, 24);
                  if (Math.random() < 0.45) {
                    startCuddle((c1.x + c2.x) * 0.5, (c1.y + c2.y) * 0.5);
                  } else {
                    const chosen = Math.random() < 0.5 ? c1 : c2;
                    chosen.enterGroom(rand(3.0, 4.8));
                  }
                }
              } else if (
                !c1.isCuddling &&
                !c2.isCuddling &&
                !c1.hasActiveDestination &&
                !c2.hasActiveDestination &&
                c1.state !== 'sleep' &&
                c2.state !== 'sleep' &&
                c1.state !== 'bellyRub' &&
                c2.state !== 'bellyRub' &&
                c1.state !== 'jump' &&
                c2.state !== 'jump' &&
                c1.interactionCooldown <= 0 &&
                c2.interactionCooldown <= 0 &&
                dist2D <= noticeDist &&
                (c1.state === 'walk' || c2.state === 'walk')
              ) {
                meetingPairActive = true;
                meetingTimer = rand(1.2, 1.8);
                c1.isMeetingPause = true;
                c2.isMeetingPause = true;
                c1.facingRight = c2.x >= c1.x;
                c2.facingRight = c1.x >= c2.x;
                c1.enterIdle(meetingTimer + 0.5);
                c2.enterIdle(meetingTimer + 0.5);
              }

              if (Math.abs(c1.y - c2.y) < 36) {
                const dx = c2.x - c1.x;
                const absDx = Math.abs(dx);
                if (absDx < minSep) {
                  const overlap = (minSep - absDx) * 0.5;
                  const sign = dx >= 0 ? 1 : -1;
                  c1.x = clamp(c1.x - sign * overlap, bounds.minX, bounds.maxX);
                  c2.x = clamp(c2.x + sign * overlap, bounds.minX, bounds.maxX);
                }
              }
            }
          }

          const sorted = [...cats].sort((a, b) => a.y - b.y);
          for (const cat of sorted) {
            const r = cat.getDrawRect(bounds.displaySize);
            const { frame, flip } = cat.getRenderFrame();

            ctx.save();
            ctx.imageSmoothingEnabled = false;
            if (flip) {
              ctx.translate(r.x + r.w * 0.5, r.y + r.h * 0.5);
              ctx.scale(-1, 1);
              ctx.drawImage(frame.img, -r.w * 0.5, -r.h * 0.5, r.w, r.h);
            } else {
              ctx.drawImage(frame.img, r.x, r.y, r.w, r.h);
            }
            ctx.restore();

            if (cat.state === 'sleep' && !cat.isDragging && cat.dropTargetY === null) {
              drawZzz(cat, r);
            }
            if (cat.state === 'bellyRub' && !cat.isDragging) {
              drawHearts(cat, r);
            }
            if (cat.speechBubble) {
              drawBubble(cat.speechBubble, r);
            }
          }

          if (
            cats.length === 2 &&
            cats[0].isCuddling &&
            cats[1].isCuddling &&
            cats[0].state === 'sleep' &&
            cats[1].state === 'sleep'
          ) {
            const r1 = cats[0].getDrawRect(bounds.displaySize);
            const r2 = cats[1].getDrawRect(bounds.displaySize);
            const mx = (r1.x + r1.w * 0.5 + r2.x + r2.w * 0.5) * 0.5;
            const my = Math.min(r1.y, r2.y) + 20;
            const pulse = 0.7 + 0.3 * Math.sin(cats[0].sleepElapsed * 2.5);
            ctx.save();
            ctx.font = '15px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillStyle = `rgba(217, 108, 146, ${pulse})`;
            ctx.fillText('♥', mx, my);
            ctx.restore();
          }
        }

        rafId = requestAnimationFrame(tick);
      };

      rafId = requestAnimationFrame(tick);
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onWindowPointerMove);
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', onPointerUp);
    };
  }, []);

  const triggerCuddle = () => {
    const b = getBounds();
    const cx = rand(b.minX + 50, Math.max(b.minX + 50, b.maxX - 50));
    const cy = Math.random() < 0.6 ? b.floorY : rand(b.minY + 20, b.floorY);
    const offset = b.displaySize * 0.25;
    const dur = rand(18, 28);
    const cats = catsRef.current;
    if (cats.length < 2) return;
    cats[0].walkTo(cx - offset, cy, 46, () => cats[0].enterSleep('curled', dur, true));
    cats[1].walkTo(cx + offset, cy, 46, () => cats[1].enterSleep('bellyUp', dur, true));
    cats[0].say('Cuddle time!', 2.2);
  };

  const triggerBellyRub = () => {
    catsRef.current.forEach((c) => {
      c.enterBellyRub(3.5);
      c.say('purrr~', 2.0);
    });
  };

  const triggerCall = () => {
    const b = getBounds();
    const midX = window.innerWidth * 0.5;
    const offset = b.displaySize * 0.42;
    const cats = catsRef.current;
    cats[0]?.walkTo(midX - offset, b.floorY, 64, () => cats[0].enterIdle(3.0, 1.8));
    cats[1]?.walkTo(midX + offset, b.floorY, 64, () => cats[1].enterIdle(3.0, 1.8));
  };

  const triggerSleep = () => {
    catsRef.current.forEach((c) => c.enterSleep());
  };

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="fixed inset-0 z-[85] w-screen h-screen"
        style={{ pointerEvents: 'none', imageRendering: 'pixelated' }}
      />

      {/* Discreet pixel-cat companion controls at bottom-center */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-[98] flex items-center gap-1 bg-[#0A0C0E]/75 text-white px-2.5 py-1 rounded-full shadow-lg border border-white/10 select-none backdrop-blur-md opacity-45 hover:opacity-100 transition-opacity">
        <button
          type="button"
          onClick={() => setMenuOpen((o) => !o)}
          className="px-1.5 py-0.5 text-[11px] font-semibold tracking-wide hover:text-[#f2b8ce]"
          title="Pixel cat companions"
        >
          🐱🐱
        </button>
        {menuOpen && (
          <>
            <button
              type="button"
              onClick={triggerCuddle}
              className="px-2 py-0.5 rounded-full text-[10px] font-semibold hover:bg-white/15"
            >
              Cuddle
            </button>
            <button
              type="button"
              onClick={triggerBellyRub}
              className="px-2 py-0.5 rounded-full text-[10px] font-semibold hover:bg-white/15"
            >
              Belly Rub
            </button>
            <button
              type="button"
              onClick={triggerCall}
              className="px-2 py-0.5 rounded-full text-[10px] font-semibold hover:bg-white/15"
            >
              Call
            </button>
            <button
              type="button"
              onClick={triggerSleep}
              className="px-2 py-0.5 rounded-full text-[10px] font-semibold hover:bg-white/15"
            >
              Sleep
            </button>
            <button
              type="button"
              onClick={() => setVisible((v) => !v)}
              className="px-2 py-0.5 rounded-full text-[10px] font-semibold hover:bg-white/15"
            >
              {visible ? 'Hide' : 'Show'}
            </button>
          </>
        )}
      </div>
    </>
  );
};

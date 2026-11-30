import React, { useEffect, useRef } from 'react';
import { director, SCENES } from '../engine/director';
import { frameLoader, ManifestShot } from '../engine/frames';

export const Stage: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const parallaxRef = useRef({ x: 0, y: 0, currentX: 0, currentY: 0 });
  const lastKeyRef = useRef<string>('');

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;

    const handleMouseMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      parallaxRef.current.x = nx * 14;
      parallaxRef.current.y = ny * 14;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    const render = () => {
      // Lerp mouse parallax
      const p = parallaxRef.current;
      p.currentX += (p.x - p.currentX) * 0.06;
      p.currentY += (p.y - p.currentY) * 0.06;

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const dpr = Math.min(2, window.devicePixelRatio || 1);

      if (canvas.width !== Math.round(vw * dpr) || canvas.height !== Math.round(vh * dpr)) {
        canvas.width = Math.round(vw * dpr);
        canvas.height = Math.round(vh * dpr);
      }

      const state = director.state;
      const activeScene = SCENES[state.activeSceneIndex] || SCENES[0];
      const isMobile = vw < 820;

      // Draw key check
      const currentKey = `${state.currentFrame.toFixed(2)}_${state.inTransition}_${state.transitionT.toFixed(3)}_${frameLoader.loadedFrames.size}_${vw}_${vh}_${p.currentX.toFixed(1)}_${p.currentY.toFixed(1)}`;

      if (currentKey !== lastKeyRef.current) {
        lastKeyRef.current = currentKey;

        ctx.save();
        ctx.scale(dpr, dpr);
        ctx.clearRect(0, 0, vw, vh);

        // Helper to draw shot frame
        const drawFrame = (frameNum: number, sceneConfig: typeof activeScene, shiftX = 0, customAlpha = 1) => {
          const frameFloor = Math.floor(frameNum);
          const frac = frameNum - frameFloor;

          const f1 = frameLoader.getFrame(frameFloor);
          const f2 = frac > 0.01 ? frameLoader.getFrame(frameFloor + 1) : null;

          const shot = f1.shot || sceneConfig;
          const box: [number, number, number, number] = (shot as ManifestShot).box || [300, 40, 1000, 860];
          const cx = (shot as ManifestShot).cx ?? 0.5;

          const boxW = box[2];
          let scale = (vh * sceneConfig.k) / 900;
          let anchorX = sceneConfig.x;

          if (isMobile) {
            anchorX = 0.5;
            scale = Math.min((vh * 0.74) / 900, (vw * 1.05) / (boxW || 900));
          }

          const offX = anchorX * vw - cx * 1600 * scale + p.currentX + shiftX;
          const offY = vh - 900 * scale + p.currentY;

          const destX = offX + box[0] * scale;
          const destY = offY + box[1] * scale;
          const destW = box[2] * scale;
          const destH = box[3] * scale;

          if (f1.img) {
            ctx.globalAlpha = customAlpha * (1 - (f2 && f2.shot === shot ? frac : 0));
            ctx.drawImage(f1.img, destX, destY, destW, destH);
          }

          if (f2 && f2.img && f2.shot === shot) {
            ctx.globalAlpha = customAlpha * frac;
            ctx.drawImage(f2.img, destX, destY, destW, destH);
          }
        };

        if (!state.inTransition) {
          // Single normal shot
          drawFrame(state.currentFrame, activeScene, 0, 1);
        } else {
          // Blade transition
          const t = state.transitionT;
          const prevSceneIndex = Math.max(0, state.activeSceneIndex - 1);
          const outgoingScene = SCENES[prevSceneIndex];
          const incomingScene = activeScene;

          const skew = 0.2 * vh;
          const e = -skew + (vw + 2 * skew) * t;

          // Line coordinates: (e + skew, 0) to (e - skew, vh)
          const topX = e + skew;
          const botX = e - skew;

          // 1. Draw Outgoing Shot (clipped to polygon to the right of blade line)
          ctx.save();
          ctx.beginPath();
          ctx.moveTo(topX, 0);
          ctx.lineTo(vw, 0);
          ctx.lineTo(vw, vh);
          ctx.lineTo(botX, vh);
          ctx.closePath();
          ctx.clip();

          const outgoingAlpha = 1 - 0.35 * t;
          const outgoingShift = 60 * t;
          drawFrame(state.fromFrame, outgoingScene, outgoingShift, outgoingAlpha);
          ctx.restore();

          // 2. Draw Incoming Shot (clipped to polygon to the left of blade line)
          ctx.save();
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(topX, 0);
          ctx.lineTo(botX, vh);
          ctx.lineTo(0, vh);
          ctx.closePath();
          ctx.clip();

          const incomingShift = -60 * (1 - t);
          drawFrame(state.toFrame, incomingScene, incomingShift, 1);
          ctx.restore();

          // 3. Draw Blade: 3px line with 24px glow and 90px gradient trail
          const isWhiteBlade = state.isContactTransition;
          const bladeColor = isWhiteBlade ? '#ffffff' : '#ff1f1f';
          const glowColor = isWhiteBlade ? 'rgba(255, 255, 255, 0.7)' : 'rgba(255, 31, 31, 0.7)';

          // Gradient trail (behind blade towards incoming left side)
          ctx.save();
          const trailWidth = 90;
          ctx.beginPath();
          ctx.moveTo(topX, 0);
          ctx.lineTo(topX - trailWidth, 0);
          ctx.lineTo(botX - trailWidth, vh);
          ctx.lineTo(botX, vh);
          ctx.closePath();

          const grad = ctx.createLinearGradient(topX - trailWidth, 0, topX, 0);
          grad.addColorStop(0, 'rgba(255, 31, 31, 0)');
          grad.addColorStop(1, isWhiteBlade ? 'rgba(255, 255, 255, 0.25)' : 'rgba(255, 31, 31, 0.25)');
          ctx.fillStyle = grad;
          ctx.fill();

          // The 3px blade line
          ctx.beginPath();
          ctx.moveTo(topX, 0);
          ctx.lineTo(botX, vh);
          ctx.lineWidth = 3;
          ctx.strokeStyle = bladeColor;
          ctx.shadowColor = glowColor;
          ctx.shadowBlur = 24;
          ctx.stroke();
          ctx.restore();
        }

        ctx.restore();
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="stage-canvas" />;
};

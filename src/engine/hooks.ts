import { useEffect, useState, useRef } from 'react';
import { director, FrameDirectorState } from './director';

export function useDirectorSubscriber(callback: (state: FrameDirectorState) => void) {
  const cbRef = useRef(callback);
  cbRef.current = callback;

  useEffect(() => {
    return director.subscribe((state) => {
      cbRef.current(state);
    });
  }, []);
}

export function useDirectorState(): FrameDirectorState {
  const [state, setState] = useState<FrameDirectorState>(director.state);

  useEffect(() => {
    return director.subscribe((newState) => {
      // Only set state when active scene changes or transitions start/end to avoid high frequency re-renders
      setState((prev) => {
        if (
          prev.activeSceneId !== newState.activeSceneId ||
          prev.inTransition !== newState.inTransition ||
          Math.abs(prev.progress - newState.progress) > 0.05
        ) {
          return newState;
        }
        return prev;
      });
    });
  }, []);

  return state;
}

export function useMouseParallax() {
  const mouse = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      mouse.current.targetX = nx * 14;
      mouse.current.targetY = ny * 14;
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  return mouse;
}

export function useIsMobile(breakpoint = 820): boolean {
  const [isMobile, setIsMobile] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return window.innerWidth < breakpoint;
    }
    return false;
  });

  useEffect(() => {
    const onResize = () => {
      setIsMobile(window.innerWidth < breakpoint);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [breakpoint]);

  return isMobile;
}

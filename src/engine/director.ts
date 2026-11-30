import Lenis from 'lenis';
import gsap from 'gsap';

export interface SceneConfig {
  id: string;
  label: string;
  shotIndex: number;
  from: number;
  to: number;
  x: number;
  k: number;
  heightVh: number;
}

export interface SceneState {
  id: string;
  enter: number;
  p: number;
  exit: number;
  vis: number;
}

export interface FrameDirectorState {
  y: number;
  totalHeight: number;
  progress: number;
  activeSceneId: string;
  activeSceneIndex: number;
  scenes: Record<string, SceneState>;
  
  // Transition & Stage values
  inTransition: boolean;
  transitionT: number;
  fromSceneId: string | null;
  toSceneId: string | null;
  fromFrame: number;
  toFrame: number;
  currentFrame: number;
  isContactTransition: boolean;
}

export const SCENES: SceneConfig[] = [
  { id: 'hero', label: 'Hello', shotIndex: 0, from: 0, to: 74, x: 0.70, k: 1.0, heightVh: 230 },
  { id: 'about', label: 'About', shotIndex: 1, from: 75, to: 149, x: 0.27, k: 1.0, heightVh: 280 },
  { id: 'work', label: 'Work', shotIndex: 2, from: 150, to: 224, x: 0.77, k: 0.86, heightVh: 460 },
  { id: 'journey', label: 'Journey', shotIndex: 3, from: 225, to: 269, x: 0.26, k: 1.0, heightVh: 240 },
  { id: 'skills', label: 'Toolkit', shotIndex: 3, from: 270, to: 288, x: 0.50, k: 0.98, heightVh: 280 },
  { id: 'awards', label: 'Awards', shotIndex: 3, from: 289, to: 299, x: 0.75, k: 1.0, heightVh: 320 },
  { id: 'contact', label: 'Contact', shotIndex: 0, from: 74, to: 0, x: 0.50, k: 1.0, heightVh: 240 },
];

function clamp(val: number, min = 0, max = 1): number {
  return Math.min(Math.max(val, min), max);
}

function easeInOutSine(x: number): number {
  return -(Math.cos(Math.PI * x) - 1) / 2;
}

export type DirectorSubscriber = (state: FrameDirectorState) => void;

class DirectorEngine {
  private lenis: Lenis | null = null;
  private subscribers = new Set<DirectorSubscriber>();
  private sectionBounds: { top: number; height: number }[] = [];
  private isPreloaderFinished = false;

  public state: FrameDirectorState = {
    y: 0,
    totalHeight: 1,
    progress: 0,
    activeSceneId: 'hero',
    activeSceneIndex: 0,
    scenes: {},
    inTransition: false,
    transitionT: 0,
    fromSceneId: null,
    toSceneId: null,
    fromFrame: 0,
    toFrame: 0,
    currentFrame: 0,
    isContactTransition: false,
  };

  constructor() {
    if (typeof window !== 'undefined') {
      window.history.scrollRestoration = 'manual';
    }
  }

  public init() {
    if (typeof window === 'undefined') return;

    // Configure Lenis
    this.lenis = new Lenis({
      lerp: 0.075,
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.4,
    });

    // Keep Lenis stopped until preloader finishes
    this.lenis.stop();

    // Drive Lenis with gsap.ticker lagSmoothing(0)
    gsap.ticker.lagSmoothing(0);
    gsap.ticker.add((time: number) => {
      this.lenis?.raf(time * 1000);
    });

    this.lenis.on('scroll', (e: { scroll: number }) => {
      this.update(e.scroll);
    });

    window.addEventListener('resize', () => {
      this.cacheBounds();
      this.update(this.lenis?.scroll || window.scrollY || 0);
    });

    // Initial cache and measurement
    setTimeout(() => {
      this.cacheBounds();
      this.update(0);
    }, 50);
  }

  public cacheBounds() {
    if (typeof window === 'undefined') return;
    const vh = window.innerHeight;
    this.sectionBounds = [];

    let accumulatedTop = 0;
    SCENES.forEach((scene) => {
      const sectionEl = document.getElementById(`scene-${scene.id}`);
      let top = accumulatedTop;
      let height = (scene.heightVh / 100) * vh;

      if (sectionEl) {
        const rect = sectionEl.getBoundingClientRect();
        top = window.scrollY + rect.top;
        height = rect.height || height;
      }

      this.sectionBounds.push({ top, height });
      accumulatedTop += height;
    });

    this.state.totalHeight = document.documentElement.scrollHeight - vh;
  }

  public startAfterPreloader() {
    this.isPreloaderFinished = true;
    this.cacheBounds();
    this.lenis?.start();
    this.update(0);
  }

  public subscribe(cb: DirectorSubscriber): () => void {
    this.subscribers.add(cb);
    cb(this.state);
    return () => {
      this.subscribers.delete(cb);
    };
  }

  public scrollToScene(id: string) {
    const index = SCENES.findIndex((s) => s.id === id);
    if (index === -1 || !this.lenis) return;
    const bounds = this.sectionBounds[index];
    if (bounds) {
      this.lenis.scrollTo(bounds.top, {
        duration: 2.2,
        easing: (t) => 1 - Math.pow(1 - t, 4), // easeOutQuart
      });
    }
  }

  public scrollToTop() {
    this.lenis?.scrollTo(0, {
      duration: 2.0,
      easing: (t) => 1 - Math.pow(1 - t, 4),
    });
  }

  private update(y: number) {
    if (typeof window === 'undefined') return;
    const vh = window.innerHeight;
    const totalScrollable = Math.max(1, document.documentElement.scrollHeight - vh);
    const progress = clamp(y / totalScrollable);

    const lead = 0.78 * vh;
    const span = 0.62 * vh;

    // Active scene determination
    let activeIndex = 0;
    for (let i = 0; i < SCENES.length; i++) {
      const b = this.sectionBounds[i];
      if (b && y >= b.top - lead) {
        activeIndex = i;
      }
    }
    const activeScene = SCENES[activeIndex];

    // Compute scene states
    const sceneStates: Record<string, SceneState> = {};
    for (let i = 0; i < SCENES.length; i++) {
      const s = SCENES[i];
      const b = this.sectionBounds[i] || { top: 0, height: vh * 2 };
      const top = b.top;
      const h = b.height;

      const enter = clamp((y - (top - vh)) / vh);
      const p = clamp((y - top) / (h - vh));
      const exit = clamp((y - (top + h - vh)) / vh);
      const vis = clamp(Math.min(enter * 1.6, 1 - exit * 2.2));

      sceneStates[s.id] = { id: s.id, enter, p, exit, vis };
    }

    // Fractional frame within active scene
    const activeP = sceneStates[activeScene.id].p;
    const intraFrame = activeScene.from + (activeScene.to - activeScene.from) * activeP;

    // Transition between scenes
    let inTransition = false;
    let transitionT = 0;
    let fromSceneId: string | null = null;
    let toSceneId: string | null = null;
    let fromFrame = intraFrame;
    let toFrame = intraFrame;
    let isContact = false;

    // Check if crossing into activeIndex from activeIndex - 1
    if (activeIndex > 0) {
      const prevScene = SCENES[activeIndex - 1];
      const currentBounds = this.sectionBounds[activeIndex];
      if (currentBounds) {
        const distFromBoundary = y - (currentBounds.top - lead);
        if (distFromBoundary >= 0 && distFromBoundary <= span) {
          inTransition = true;
          transitionT = easeInOutSine(clamp(distFromBoundary / span));
          fromSceneId = prevScene.id;
          toSceneId = activeScene.id;
          fromFrame = prevScene.to;
          toFrame = activeScene.from;
          isContact = activeScene.id === 'contact';
        }
      }
    }

    this.state = {
      y,
      totalHeight: totalScrollable,
      progress,
      activeSceneId: activeScene.id,
      activeSceneIndex: activeIndex,
      scenes: sceneStates,
      inTransition,
      transitionT,
      fromSceneId,
      toSceneId,
      fromFrame,
      toFrame,
      currentFrame: intraFrame,
      isContactTransition: isContact,
    };

    // Notify subscribers
    this.subscribers.forEach((cb) => cb(this.state));
  }
}

export const director = new DirectorEngine();

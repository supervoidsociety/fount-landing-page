import type { SplitText } from "../gsap";

export interface MotionContext {
  container: HTMLElement;
  isDesktop: boolean;
  isDesktopStage: boolean;
  m: number;
  splits: SplitText[];
  cleanupFns: Array<() => void>;
}

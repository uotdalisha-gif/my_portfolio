/**
 * Runs a canvas render loop with automatic performance and accessibility guards:
 * - Skips continuous animation when `prefers-reduced-motion: reduce` is active (draws 1 static frame).
 * - Pauses `requestAnimationFrame` when the canvas is off-screen (`IntersectionObserver`) or tab is hidden.
 * - Throttles frame rate to ~30 FPS on mobile viewports (< 768px) to save battery and GPU.
 */
export function startCanvasLoop(
  canvas: HTMLCanvasElement,
  drawFrame: () => void
): () => void {
  let animationFrameId = 0;
  let isVisible = true;
  let isRunning = false;
  let lastFrameTime = 0;

  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const root = document.documentElement;
  const isMobile = () => window.innerWidth < 768 || window.matchMedia('(pointer: coarse)').matches;
  const isThemeChanging = () => root.classList.contains('is-theme-changing');

  const stop = () => {
    if (animationFrameId) {
      cancelAnimationFrame(animationFrameId);
      animationFrameId = 0;
    }
    isRunning = false;
  };

  const tick = (now: number) => {
    if (!isRunning) return;

    const minInterval = isMobile() ? 1000 / 30 : 0;
    if (minInterval === 0 || now - lastFrameTime >= minInterval) {
      lastFrameTime = now;
      drawFrame();
    }

    animationFrameId = requestAnimationFrame(tick);
  };

  const start = () => {
    if (motionQuery.matches) {
      stop();
      drawFrame();
      return;
    }
    if (isRunning || !isVisible || document.hidden || isThemeChanging()) return;
    isRunning = true;
    lastFrameTime = performance.now();
    animationFrameId = requestAnimationFrame(tick);
  };

  let observer: IntersectionObserver | null = null;
  if (typeof IntersectionObserver !== 'undefined') {
    observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) {
          start();
        } else {
          stop();
        }
      },
      { threshold: 0.01 }
    );
    observer.observe(canvas);
  }

  const handleVisibilityChange = () => {
    if (document.hidden) {
      stop();
    } else if (isVisible) {
      start();
    }
  };

  const handleMotionChange = () => {
    if (motionQuery.matches) {
      stop();
      drawFrame();
    } else if (isVisible && !document.hidden) {
      start();
    }
  };

  document.addEventListener('visibilitychange', handleVisibilityChange);
  motionQuery.addEventListener('change', handleMotionChange);

  const themeClassObserver = new MutationObserver(() => {
    if (isThemeChanging()) {
      stop();
    } else if (isVisible && !document.hidden) {
      start();
    }
  });
  themeClassObserver.observe(root, { attributes: true, attributeFilter: ['class'] });

  start();

  return () => {
    stop();
    observer?.disconnect();
    themeClassObserver.disconnect();
    document.removeEventListener('visibilitychange', handleVisibilityChange);
    motionQuery.removeEventListener('change', handleMotionChange);
  };
}

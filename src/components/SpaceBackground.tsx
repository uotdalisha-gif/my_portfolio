import React, { useEffect, useRef } from 'react';

interface Star {
  x: number;
  y: number;
  radius: number;
  depth: number;
  baseAlpha: number;
  twinkleSpeed: number;
  twinklePhase: number;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  life: number;
  maxLife: number;
}

export const SpaceBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const root = document.documentElement;
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let rafId = 0;
    let isRunning = false;
    let scrollY = window.scrollY;
    let isLight = root.classList.contains('light-theme');
    let shootingStar: ShootingStar | null = null;
    let nextShootingStarAt = performance.now() + 3500 + Math.random() * 5000;

    // Offscreen sprites rebuilt only on resize
    let moonSprite: HTMLCanvasElement | null = null;
    let moonSpriteSize = 0;
    let lightBgCache: HTMLCanvasElement | null = null;
    let lightBgLoaded = false;

    const lightBgImg = new Image();
    lightBgImg.src = '/light-bg.jpg';

    const stars: Star[] = [];
    const STAR_COUNT = 200;

    const initStars = () => {
      stars.length = 0;
      for (let i = 0; i < STAR_COUNT; i++) {
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          radius: Math.random() * 1.4 + 0.4,
          depth: Math.random() * 0.8 + 0.2,
          baseAlpha: Math.random() * 0.6 + 0.25,
          twinkleSpeed: Math.random() * 0.025 + 0.008,
          twinklePhase: Math.random() * Math.PI * 2
        });
      }
    };

    const buildMoonSprite = () => {
      const r = Math.min(width, height) * 0.09;
      const logicalSize = Math.ceil(r * 3.2);
      moonSpriteSize = logicalSize;

      const offscreen = document.createElement('canvas');
      offscreen.width = Math.ceil(logicalSize * dpr);
      offscreen.height = Math.ceil(logicalSize * dpr);
      const mctx = offscreen.getContext('2d');
      if (!mctx) return;

      mctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const cx = logicalSize / 2;
      const cy = logicalSize / 2;

      // Soft blue halo fading out to 1.5x radius
      const halo = mctx.createRadialGradient(cx, cy, r * 0.85, cx, cy, r * 1.5);
      halo.addColorStop(0, 'rgba(190, 215, 255, 0.32)');
      halo.addColorStop(0.55, 'rgba(190, 215, 255, 0.1)');
      halo.addColorStop(1, 'rgba(190, 215, 255, 0)');
      mctx.fillStyle = halo;
      mctx.beginPath();
      mctx.arc(cx, cy, r * 1.5, 0, Math.PI * 2);
      mctx.fill();

      // Pale cold disc lit from upper left
      const disc = mctx.createRadialGradient(
        cx - r * 0.35,
        cy - r * 0.35,
        r * 0.1,
        cx,
        cy,
        r
      );
      disc.addColorStop(0, '#f8fbff');
      disc.addColorStop(0.55, '#dde6f2');
      disc.addColorStop(1, '#b9c6d8');
      mctx.fillStyle = disc;
      mctx.beginPath();
      mctx.arc(cx, cy, r, 0, Math.PI * 2);
      mctx.fill();

      // Five craters clipped to the disc
      mctx.save();
      mctx.beginPath();
      mctx.arc(cx, cy, r, 0, Math.PI * 2);
      mctx.clip();

      const craters = [
        { dx: -0.32, dy: -0.18, cr: 0.16 },
        { dx: 0.24, dy: -0.28, cr: 0.12 },
        { dx: 0.35, dy: 0.22, cr: 0.2 },
        { dx: -0.12, dy: 0.36, cr: 0.14 },
        { dx: 0.05, dy: 0.04, cr: 0.09 }
      ];
      mctx.fillStyle = 'rgba(120, 135, 160, 0.22)';
      for (const c of craters) {
        mctx.beginPath();
        mctx.arc(cx + c.dx * r, cy + c.dy * r, c.cr * r, 0, Math.PI * 2);
        mctx.fill();
      }
      mctx.restore();

      moonSprite = offscreen;
    };

    const buildLightBgCache = () => {
      if (!lightBgLoaded || lightBgImg.naturalWidth === 0 || lightBgImg.naturalHeight === 0) {
        lightBgCache = null;
        return;
      }

      const offscreen = document.createElement('canvas');
      offscreen.width = Math.ceil(width * dpr);
      offscreen.height = Math.ceil(height * dpr);
      const lctx = offscreen.getContext('2d');
      if (!lctx) return;

      lctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const imgW = lightBgImg.naturalWidth;
      const imgH = lightBgImg.naturalHeight;
      const scale = Math.max(width / imgW, height / imgH);
      const drawW = imgW * scale;
      const drawH = imgH * scale;
      const offsetX = (width - drawW) / 2;
      const offsetY = (height - drawH) / 2;

      lctx.drawImage(lightBgImg, offsetX, offsetY, drawW, drawH);
      lightBgCache = offscreen;
    };

    lightBgImg.onload = () => {
      lightBgLoaded = true;
      buildLightBgCache();
      if (isLight && (motionQuery.matches || !isRunning)) {
        drawFrame(performance.now());
      }
    };

    lightBgImg.onerror = () => {
      lightBgLoaded = false;
      lightBgCache = null;
      if (isLight && (motionQuery.matches || !isRunning)) {
        drawFrame(performance.now());
      }
    };

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.ceil(width * dpr);
      canvas.height = Math.ceil(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      initStars();
      buildMoonSprite();
      buildLightBgCache();

      if (motionQuery.matches || !isRunning) {
        drawFrame(performance.now());
      }
    };

    const drawDarkFrame = (now: number) => {
      const grad = ctx.createLinearGradient(0, 0, 0, height);
      grad.addColorStop(0, '#03040d');
      grad.addColorStop(0.55, '#050816');
      grad.addColorStop(1, '#020308');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Moon sprite after background and before stars
      if (moonSprite) {
        const moonX = width * 0.78;
        const moonY = height * 0.2;
        const half = moonSpriteSize / 2;
        ctx.drawImage(moonSprite, moonX - half, moonY - half, moonSpriteSize, moonSpriteSize);
      }

      // Twinkling stars with scroll parallax
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        if (!motionQuery.matches) {
          s.twinklePhase += s.twinkleSpeed;
        }
        const twinkle = 0.65 + 0.35 * Math.sin(s.twinklePhase);
        const alpha = s.baseAlpha * twinkle;

        const parallaxOffset = scrollY * s.depth * 0.12;
        const drawY = (((s.y - parallaxOffset) % height) + height) % height;

        ctx.beginPath();
        ctx.arc(s.x, drawY, s.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(226, 232, 240, ${alpha})`;
        ctx.fill();
      }

      // Occasional shooting star when motion is allowed
      if (!motionQuery.matches) {
        if (!shootingStar && now >= nextShootingStarAt) {
          shootingStar = {
            x: Math.random() * width * 0.8 + width * 0.1,
            y: Math.random() * height * 0.35,
            vx: (Math.random() > 0.5 ? 1 : -1) * (9 + Math.random() * 5),
            vy: 4 + Math.random() * 3,
            length: 70 + Math.random() * 50,
            life: 0,
            maxLife: 40
          };
        }

        if (shootingStar) {
          shootingStar.x += shootingStar.vx;
          shootingStar.y += shootingStar.vy;
          shootingStar.life += 1;

          const progress = shootingStar.life / shootingStar.maxLife;
          const opacity = Math.sin(progress * Math.PI) * 0.85;
          const norm = Math.hypot(shootingStar.vx, shootingStar.vy) || 1;
          const tailX = shootingStar.x - (shootingStar.vx / norm) * shootingStar.length;
          const tailY = shootingStar.y - (shootingStar.vy / norm) * shootingStar.length;

          const shootGrad = ctx.createLinearGradient(shootingStar.x, shootingStar.y, tailX, tailY);
          shootGrad.addColorStop(0, `rgba(191, 219, 254, ${opacity})`);
          shootGrad.addColorStop(1, 'rgba(96, 165, 250, 0)');

          ctx.beginPath();
          ctx.strokeStyle = shootGrad;
          ctx.lineWidth = 1.5;
          ctx.moveTo(shootingStar.x, shootingStar.y);
          ctx.lineTo(tailX, tailY);
          ctx.stroke();

          if (shootingStar.life >= shootingStar.maxLife) {
            shootingStar = null;
            nextShootingStarAt = now + 4500 + Math.random() * 7000;
          }
        }
      }
    };

    const drawLightFrame = () => {
      if (lightBgLoaded && lightBgCache) {
        // 1. Cached cover-fit landscape photo
        ctx.drawImage(lightBgCache, 0, 0, width, height);
      } else {
        // Fallback sky gradient if light-bg.jpg is missing or still loading
        const fallbackGrad = ctx.createLinearGradient(0, 0, 0, height);
        fallbackGrad.addColorStop(0, '#c9e4f5');
        fallbackGrad.addColorStop(0.55, '#eef7fb');
        fallbackGrad.addColorStop(1, '#fdf6e9');
        ctx.fillStyle = fallbackGrad;
        ctx.fillRect(0, 0, width, height);
      }

      // 2. Subtle sun glow at (78%, 16%) using screen composite mode
      const sunX = width * 0.78;
      const sunY = height * 0.16;
      const glowR = Math.min(width, height) * 0.42;

      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      const sunGlow = ctx.createRadialGradient(sunX, sunY, 0, sunX, sunY, glowR);
      sunGlow.addColorStop(0, 'rgba(255, 245, 210, 0.45)');
      sunGlow.addColorStop(0.5, 'rgba(255, 245, 210, 0.16)');
      sunGlow.addColorStop(1, 'rgba(255, 245, 210, 0)');
      ctx.fillStyle = sunGlow;
      ctx.beginPath();
      ctx.arc(sunX, sunY, glowR, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // 3. Top-to-bottom readability gradient (top -> 45% height)
      const readGrad = ctx.createLinearGradient(0, 0, 0, height * 0.45);
      readGrad.addColorStop(0, 'rgba(255, 255, 255, 0.55)');
      readGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = readGrad;
      ctx.fillRect(0, 0, width, height * 0.45);
    };

    const drawFrame = (now: number) => {
      if (isLight) {
        drawLightFrame();
      } else {
        drawDarkFrame(now);
      }
    };

    const tick = (now: number) => {
      if (!isRunning) return;
      drawFrame(now);
      rafId = requestAnimationFrame(tick);
    };

    const stop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      isRunning = false;
    };

    const start = () => {
      if (motionQuery.matches) {
        stop();
        drawFrame(performance.now());
        return;
      }
      if (isRunning || document.hidden) return;
      isRunning = true;
      rafId = requestAnimationFrame(tick);
    };

    const handleScroll = () => {
      scrollY = window.scrollY;
      if (motionQuery.matches) {
        drawFrame(performance.now());
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stop();
      } else {
        start();
      }
    };

    const handleMotionChange = () => {
      if (motionQuery.matches) {
        stop();
        drawFrame(performance.now());
      } else {
        start();
      }
    };

    const classObserver = new MutationObserver(() => {
      const nextLight = root.classList.contains('light-theme');
      if (nextLight !== isLight) {
        isLight = nextLight;
        if (motionQuery.matches || !isRunning) {
          drawFrame(performance.now());
        }
      }
    });

    handleResize();
    classObserver.observe(root, { attributes: true, attributeFilter: ['class'] });
    window.addEventListener('resize', handleResize);
    window.addEventListener('scroll', handleScroll, { passive: true });
    document.addEventListener('visibilitychange', handleVisibilityChange);
    motionQuery.addEventListener('change', handleMotionChange);

    start();

    return () => {
      stop();
      classObserver.disconnect();
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      motionQuery.removeEventListener('change', handleMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 0 }}
    />
  );
};

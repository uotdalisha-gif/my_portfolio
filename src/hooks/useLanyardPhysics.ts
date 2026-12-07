import { useEffect, useRef, useCallback } from 'react';

const STIFFNESS = 0.055;
const DAMPING = 0.82;
const GRAVITY = 0.12;
const REST_Y = -GRAVITY / STIFFNESS; // ~ -2.1818

export function useLanyardPhysics() {
  const cardRef = useRef<HTMLDivElement>(null);
  const clipRef = useRef<HTMLDivElement>(null);
  const ropeMainRef = useRef<SVGPathElement>(null);
  const ropeAccentRef = useRef<SVGPathElement>(null);

  const isDraggingRef = useRef(false);
  const dragStartRef = useRef({ x: 0, y: 0 });
  const physicsRef = useRef({ x: 0, y: REST_Y, vx: 0, vy: 0, rot: -3, vRot: 0 });
  const rafIdRef = useRef(0);

  const applyToDom = useCallback((x: number, y: number, rot: number) => {
    const transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) rotate(${rot.toFixed(2)}deg)`;
    if (cardRef.current) {
      cardRef.current.style.transform = transform;
    }
    if (clipRef.current) {
      clipRef.current.style.transform = transform;
    }

    const qx = (120 + x * 0.45).toFixed(2);
    const qy = (80 + y * 0.3).toFixed(2);
    const ex = (120 + x).toFixed(2);
    const ey = (120 + y).toFixed(2);
    const d = `M 120 0 Q ${qx} ${qy} ${ex} ${ey}`;

    if (ropeMainRef.current) {
      ropeMainRef.current.setAttribute('d', d);
    }
    if (ropeAccentRef.current) {
      ropeAccentRef.current.setAttribute('d', d);
    }
  }, []);

  const startLoop = useCallback(() => {
    if (rafIdRef.current) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      physicsRef.current = { x: 0, y: REST_Y, vx: 0, vy: 0, rot: 0, vRot: 0 };
      applyToDom(0, REST_Y, 0);
      return;
    }

    const step = () => {
      const p = physicsRef.current;

      if (!isDraggingRef.current) {
        const ax = -p.x * STIFFNESS;
        const ay = -p.y * STIFFNESS - GRAVITY;

        p.vx = (p.vx + ax) * DAMPING;
        p.vy = (p.vy + ay) * DAMPING;

        p.x += p.vx;
        p.y += p.vy;

        const targetRot = p.x * 0.14 + p.vx * 1.5;
        const rotSpring = (targetRot - p.rot) * 0.1;
        p.vRot = (p.vRot + rotSpring) * 0.78;
        p.rot += p.vRot;

        applyToDom(p.x, p.y, p.rot);

        const atRest =
          Math.abs(p.x) < 0.05 &&
          Math.abs(p.y - REST_Y) < 0.05 &&
          Math.abs(p.vx) < 0.02 &&
          Math.abs(p.vy) < 0.02 &&
          Math.abs(p.rot) < 0.05 &&
          Math.abs(p.vRot) < 0.02;

        if (atRest) {
          p.x = 0;
          p.y = REST_Y;
          p.vx = 0;
          p.vy = 0;
          p.rot = 0;
          p.vRot = 0;
          applyToDom(0, REST_Y, 0);
          rafIdRef.current = 0;
          return;
        }
      } else {
        applyToDom(p.x, p.y, p.rot);
      }

      rafIdRef.current = requestAnimationFrame(step);
    };

    rafIdRef.current = requestAnimationFrame(step);
  }, [applyToDom]);

  useEffect(() => {
    applyToDom(physicsRef.current.x, physicsRef.current.y, physicsRef.current.rot);
    startLoop();
    return () => {
      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = 0;
      }
    };
  }, [applyToDom, startLoop]);

  const handlePointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      e.preventDefault();
      isDraggingRef.current = true;
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        // Ignore if element detached or capture unsupported
      }
      dragStartRef.current = {
        x: e.clientX - physicsRef.current.x,
        y: e.clientY - physicsRef.current.y
      };
      startLoop();
    },
    [startLoop]
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!isDraggingRef.current) return;
      e.preventDefault();
      const newX = e.clientX - dragStartRef.current.x;
      const newY = e.clientY - dragStartRef.current.y;

      const p = physicsRef.current;
      p.vx = newX - p.x;
      p.vy = newY - p.y;
      p.x = newX;
      p.y = newY;
      p.rot = newX * 0.12;

      applyToDom(p.x, p.y, p.rot);
      startLoop();
    },
    [applyToDom, startLoop]
  );

  const handlePointerUp = useCallback(
    (e?: React.PointerEvent<HTMLDivElement>) => {
      if (e && e.pointerId) {
        try {
          if (e.currentTarget.hasPointerCapture(e.pointerId)) {
            e.currentTarget.releasePointerCapture(e.pointerId);
          }
        } catch {
          // Safe fallback
        }
      }
      isDraggingRef.current = false;
      startLoop();
    },
    [startLoop]
  );

  return {
    cardRef,
    clipRef,
    ropeMainRef,
    ropeAccentRef,
    handlePointerDown,
    handlePointerMove,
    handlePointerUp
  };
}

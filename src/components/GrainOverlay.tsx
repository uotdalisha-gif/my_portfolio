import React from 'react';

/**
 * Full-screen static tiled noise texture overlay.
 * Sits on top of everything without blocking clicks.
 */
export const GrainOverlay: React.FC = () => {
  return (
    <div
      className="grain-overlay pointer-events-none fixed inset-0 theme-transition"
      style={{
        zIndex: 9998,
        backgroundImage: 'url(/noise.png)',
        backgroundRepeat: 'repeat',
        backgroundSize: '128px 128px',
        opacity: 0.035
      }}
      aria-hidden="true"
    />
  );
};

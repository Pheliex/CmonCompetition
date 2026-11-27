"use client";

import { MotionConfig } from "motion/react";

/**
 * Konfigurasi Motion global. `reducedMotion="user"` membuat seluruh animasi
 * transform/layout mengikuti preferensi sistem tanpa perlu dicek manual
 * di setiap komponen.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig
      reducedMotion="user"
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </MotionConfig>
  );
}

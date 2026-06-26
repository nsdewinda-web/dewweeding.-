/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';

interface PetalConfig {
  id: number;
  left: string;
  size: string;
  delay: string;
  duration: string;
  isLeaf: boolean;
}

export default function FallingPetals() {
  const [petals, setPetals] = useState<PetalConfig[]>([]);

  useEffect(() => {
    // Generate static random configurations on mounting to prevent re-render flickering
    const newPetals: PetalConfig[] = Array.from({ length: 22 }).map((_, i) => {
      const left = `${Math.random() * 100}%`;
      const sizeVal = Math.random() * 8 + 8; // 8px to 16px
      const size = `${sizeVal}px`;
      const delay = `${Math.random() * 12}s`;
      const duration = `${Math.random() * 8 + 10}s`; // 10s to 18s for elegant slowness
      const isLeaf = Math.random() > 0.5;

      return {
        id: i,
        left,
        size,
        delay,
        duration,
        isLeaf,
      };
    });
    setPetals(newPetals);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-40 overflow-hidden">
      {petals.map((p) => (
        <div
          key={p.id}
          className={`petal ${p.isLeaf ? 'leaf-green' : ''}`}
          style={{
            left: p.left,
            width: p.size,
            height: p.size,
            animationDelay: p.delay,
            animationDuration: p.duration,
          }}
        />
      ))}
    </div>
  );
}

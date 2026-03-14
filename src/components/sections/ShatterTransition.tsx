"use client";

import { useRef, useEffect, useState, ReactNode } from "react";
import { motion, useInView } from "framer-motion";

export default function ShatterTransition({ children }: { children: ReactNode }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-40% 0px -40% 0px" });
  
  const [bricks, setBricks] = useState<{ id: number; w: string; h: number }[]>([]);

  useEffect(() => {
    // Generate bricks based on screen size on mount
    const updateBricks = () => {
      const w = window.innerWidth;
      const h = window.innerHeight * 1.5; // Cover enough area 
      const brickSize = w > 768 ? 100 : 60;
      
      const cols = Math.ceil(w / brickSize);
      const rows = Math.ceil(h / brickSize);
      const total = cols * rows;
      
      const newBricks = Array.from({ length: total }).map((_, i) => ({
        id: i,
        w: `${100 / cols}%`,
        h: brickSize
      }));
      setBricks(newBricks);
    };

    updateBricks();
    window.addEventListener('resize', updateBricks);
    return () => window.removeEventListener('resize', updateBricks);
  }, []);

  return (
    <div ref={containerRef} className="relative w-full bg-white light-theme-wrapper mt-32">
      {/* Black Bricks Overlay */}
      <div className="absolute top-0 left-0 w-full h-[150vh] flex flex-wrap content-start z-50 pointer-events-none overflow-hidden object-top">
        {bricks.map((brick) => (
          <motion.div
            key={brick.id}
            initial={{ y: 0, opacity: 1, rotate: 0, scale: 1 }}
            animate={isInView ? { 
              y: window.innerHeight + 200, 
              opacity: 0, 
              rotate: Math.random() * 90 - 45, 
              scale: Math.random() * 0.5 + 0.2 
            } : {}}
            transition={{
              duration: 1.5,
              ease: "easeIn",
              delay: Math.random() * 1.5 // Random stagger effect
            }}
            style={{ 
              width: brick.w, 
              height: `${brick.h}px`,
              backgroundColor: "#050505" // Matched to var(--bg-color)
            }}
            className="box-border"
          />
        ))}
      </div>

      {/* The actual light-themed content */}
      <div className="relative z-10 text-black">
        {children}
      </div>
    </div>
  );
}

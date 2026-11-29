"use client";

import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";
import {
  mountVillageScene,
  type VillageSceneApi,
} from "@/components/public/village-hero/mountVillageScene";

export type VillageHeroHandle = {
  addWish: (name?: string) => void;
  celebrate: () => void;
  buildCottage: () => void;
};

type Props = {
  className?: string;
  /** Existing reserved-by names to seed as gifts under the tree. */
  initialGifts?: string[];
  layout?: "hero" | "welcome";
};

export const VillageHeroBackground = forwardRef<VillageHeroHandle, Props>(
  function VillageHeroBackground({ className, initialGifts, layout = "hero" }, ref) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const apiRef = useRef<VillageSceneApi | null>(null);
    const initialGiftsRef = useRef(initialGifts);

    useImperativeHandle(ref, () => ({
      addWish: (name?: string) => apiRef.current?.addWish(name),
      celebrate: () => apiRef.current?.celebrate(),
      buildCottage: () => apiRef.current?.buildCottage(),
    }));

    useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      apiRef.current = mountVillageScene(canvas, {
        reducedMotion,
        initialGifts: initialGiftsRef.current,
        layout,
      });
      return () => {
        apiRef.current?.destroy();
        apiRef.current = null;
      };
    }, [layout]);

    return (
      <canvas
        ref={canvasRef}
        className={className}
        aria-hidden="true"
      />
    );
  },
);

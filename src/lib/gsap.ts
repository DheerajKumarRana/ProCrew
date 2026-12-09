"use client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { useGSAP } from "@gsap/react";

// One place to register the GSAP plugins the homepage animations use.
gsap.registerPlugin(useGSAP, ScrollTrigger, DrawSVGPlugin, MotionPathPlugin);

/** Media conditions every homepage animation branches on. */
export const MOTION = {
  reduce: "(prefers-reduced-motion: reduce)",
  wide: "(min-width: 1024px)",
};

export { gsap, ScrollTrigger, useGSAP };

// GSAP, ScrollTrigger and useGSAP, registered once. Safe to import while pre-rendering:
// nothing touches the DOM until an effect runs in the browser.
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger, useGSAP);

// Every effect is wrapped in this, so reduced-motion visitors see everything in place.
export const MOTION_OK = "(prefers-reduced-motion: no-preference)";

export { gsap, ScrollTrigger, useGSAP };

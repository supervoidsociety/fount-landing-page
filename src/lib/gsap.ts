import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

let registered = false;

export function registerGsapPlugins() {
  if (registered || typeof window === "undefined") return;
  gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText, ScrambleTextPlugin, CustomEase);
  CustomEase.create("inkDrop", "M0,0 C0.12,0.88 0.24,1.04 0.5,1 0.72,0.97 0.86,1 1,1");
  CustomEase.create("inkSnap", "M0,0 C0.16,1 0.3,1 1,1");
  registered = true;
}

export { CustomEase, gsap, ScrambleTextPlugin, ScrollTrigger, SplitText, useGSAP };

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let configured = false;

export function configureGsap() {
  if (configured || typeof window === "undefined") return;

  configured = true;
  gsap.config({ force3D: true });
  ScrollTrigger.config({
    limitCallbacks: true,
    ignoreMobileResize: true,
  });
}

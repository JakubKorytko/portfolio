import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const SONIC_START = 0.1;
const SONIC_DURATION = 1.6;

export default function useTimelineAnimations() {
  const root = useRef<HTMLDivElement>(null);
  const desktopRail = useRef<HTMLDivElement>(null);
  const desktopSonic = useRef<HTMLDivElement>(null);
  const desktopEvents = useRef<HTMLDivElement>(null);
  const mobileRail = useRef<HTMLDivElement>(null);
  const mobileSonic = useRef<HTMLDivElement>(null);
  const mobileEvents = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!root.current) return;

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
      }

      const isDesktop = () => window.matchMedia("(min-width: 768px)").matches;

      let active: gsap.core.Timeline | null = null;
      let trigger: ScrollTrigger | null = null;
      let resizeObserver: ResizeObserver | null = null;
      let setupFrame = 0;

      const buildDesktop = () => {
        const rail = desktopRail.current;
        const sonic = desktopSonic.current;
        const eventsRoot = desktopEvents.current;
        if (!rail || !sonic || !eventsRoot) return null;
        if (getComputedStyle(eventsRoot).display === "none") return null;

        const events = [
          ...eventsRoot.querySelectorAll<HTMLElement>(".tl-event"),
        ];
        const years = root.current!.querySelectorAll<HTMLElement>(
          ".tl-year-desktop",
        );
        const railTrack = rail.parentElement;
        if (!railTrack) return null;

        gsap.set(rail, { scaleX: 0, transformOrigin: "left center" });
        gsap.set(sonic, { x: 0, opacity: 1 });
        gsap.set(years, { opacity: 0 });

        events.forEach((event, index) => {
          const bubble = event.querySelector<HTMLElement>(".tl-bubble");
          const line = event.querySelector<HTMLElement>(".tl-connector");
          const dot = event.querySelector<HTMLElement>(".tl-dot");
          const date = event.querySelector<HTMLElement>(".tl-date");
          if (!bubble || !line || !dot || !date) return;

          gsap.set(dot, { scale: 0, transformOrigin: "center" });
          gsap.set(date, { opacity: 0, y: 8 });
          gsap.set(bubble, { scaleY: 0, opacity: 0 });
          gsap.set(line, { scaleY: 0 });

          if (index % 2 === 0) {
            gsap.set(bubble, { transformOrigin: "top center" });
            gsap.set(line, { transformOrigin: "top center" });
          } else {
            gsap.set(bubble, { transformOrigin: "bottom center" });
            gsap.set(line, { transformOrigin: "bottom center" });
          }
        });

        const runDistance = () =>
          Math.max(0, railTrack.offsetWidth - sonic.offsetWidth);

        // When Sonic's left edge reaches the dot center (approx)
        const passAt = (dot: HTMLElement) => {
          const trackLeft = railTrack.getBoundingClientRect().left;
          const dotCenter =
            dot.getBoundingClientRect().left + dot.offsetWidth / 2;
          const progress = gsap.utils.clamp(
            0,
            1,
            (dotCenter - trackLeft - sonic.offsetWidth * 0.5) /
              Math.max(1, runDistance()),
          );
          return SONIC_START + SONIC_DURATION * progress;
        };

        const tl = gsap.timeline({ paused: true });
        tl.to(years, { opacity: 1, duration: 0.25, stagger: 0.05 }, 0);
        tl.to(
          rail,
          { scaleX: 1, duration: SONIC_DURATION, ease: "none" },
          SONIC_START,
        );
        tl.to(
          sonic,
          { x: runDistance, duration: SONIC_DURATION, ease: "none" },
          SONIC_START,
        );

        events.forEach((event) => {
          const dot = event.querySelector<HTMLElement>(".tl-dot");
          if (!dot) return;
          const at = passAt(dot);

          tl.to(
            dot,
            { scale: 1, duration: 0.25, ease: "back.out(2)" },
            at,
          );
          tl.to(
            event.querySelector(".tl-connector"),
            { scaleY: 1, duration: 0.28, ease: "power2.out" },
            at + 0.04,
          );
          tl.to(
            event.querySelector(".tl-bubble"),
            { scaleY: 1, opacity: 1, duration: 0.4, ease: "power2.out" },
            at + 0.08,
          );
          tl.to(
            event.querySelector(".tl-date"),
            { opacity: 1, y: 0, duration: 0.25, ease: "power2.out" },
            at + 0.14,
          );
        });

        return tl;
      };

      const buildMobile = () => {
        const rail = mobileRail.current;
        const sonic = mobileSonic.current;
        const eventsRoot = mobileEvents.current;
        if (!rail || !sonic || !eventsRoot) return null;
        if (getComputedStyle(eventsRoot).display === "none") return null;

        const events = [
          ...eventsRoot.querySelectorAll<HTMLElement>(".tl-event-mobile"),
        ];
        const years = root.current!.querySelectorAll<HTMLElement>(
          ".tl-year-mobile",
        );
        const railTrack = sonic.parentElement;
        if (!railTrack) return null;

        gsap.set(rail, { scaleY: 0, transformOrigin: "top center" });
        gsap.set(sonic, { y: 0, opacity: 1 });
        gsap.set(years, { opacity: 0 });

        events.forEach((event) => {
          const isLeft = event.dataset.side === "left";
          const bubble = event.querySelector<HTMLElement>(".tl-bubble");
          const stem = event.querySelector<HTMLElement>(".tl-stem");
          const dot = event.querySelector<HTMLElement>(".tl-dot");
          const date = event.querySelector<HTMLElement>(".tl-date");

          gsap.set(dot, { scale: 0, transformOrigin: "center" });
          gsap.set(stem, {
            scaleX: 0,
            transformOrigin: isLeft ? "right center" : "left center",
          });
          gsap.set(bubble, {
            scaleX: 0,
            opacity: 0,
            transformOrigin: isLeft ? "right center" : "left center",
          });
          gsap.set(date, { opacity: 0, y: 6 });
        });

        // Rotated 90deg: visual length along the rail ≈ layout width (w-12)
        const runDistance = () =>
          Math.max(0, railTrack.offsetHeight - sonic.offsetWidth);

        const passAt = (dot: HTMLElement) => {
          const trackTop = railTrack.getBoundingClientRect().top;
          const dotCenter =
            dot.getBoundingClientRect().top + dot.offsetHeight / 2;
          const progress = gsap.utils.clamp(
            0,
            1,
            (dotCenter - trackTop - sonic.offsetWidth * 0.5) /
              Math.max(1, runDistance()),
          );
          return SONIC_START + SONIC_DURATION * progress;
        };

        const tl = gsap.timeline({ paused: true });
        tl.to(years, { opacity: 1, duration: 0.25, stagger: 0.05 }, 0);
        tl.to(
          rail,
          { scaleY: 1, duration: SONIC_DURATION, ease: "none" },
          SONIC_START,
        );
        tl.to(
          sonic,
          { y: runDistance, duration: SONIC_DURATION, ease: "none" },
          SONIC_START,
        );

        events.forEach((event) => {
          const dot = event.querySelector<HTMLElement>(".tl-dot");
          if (!dot) return;
          const at = passAt(dot);

          tl.to(
            dot,
            { scale: 1, duration: 0.25, ease: "back.out(2)" },
            at,
          );
          tl.to(
            event.querySelector(".tl-stem"),
            { scaleX: 1, duration: 0.28, ease: "power2.out" },
            at + 0.04,
          );
          tl.to(
            event.querySelector(".tl-bubble"),
            { scaleX: 1, opacity: 1, duration: 0.4, ease: "power2.out" },
            at + 0.08,
          );
          tl.to(
            event.querySelector(".tl-date"),
            { opacity: 1, y: 0, duration: 0.25, ease: "power2.out" },
            at + 0.14,
          );
        });

        return tl;
      };

      const setup = () => {
        const inView = trigger?.isActive ?? false;
        const savedProgress = inView ? (active?.progress() ?? 0) : 0;

        trigger?.kill();
        active?.kill();
        active = isDesktop() ? buildDesktop() : buildMobile();
        if (!active || !root.current) return;

        trigger = ScrollTrigger.create({
          trigger: root.current,
          start: "top 75%",
          onEnter: () => active?.play(0),
          onEnterBack: () => active?.play(0),
          onLeave: () => active?.pause(0),
          onLeaveBack: () => active?.pause(0),
        });

        if (savedProgress > 0) {
          active.progress(savedProgress);
          if (savedProgress < 1) {
            active.play();
          }
        }
      };

      const scheduleSetup = () => {
        cancelAnimationFrame(setupFrame);
        setupFrame = requestAnimationFrame(() => {
          setup();
          ScrollTrigger.refresh();
        });
      };

      const observeLayout = () => {
        resizeObserver?.disconnect();
        resizeObserver = null;

        const target = isDesktop()
          ? desktopEvents.current
          : mobileEvents.current;
        if (!target) return;

        resizeObserver = new ResizeObserver(scheduleSetup);
        resizeObserver.observe(target);
      };

      const runSetup = () => {
        setup();
        observeLayout();
        ScrollTrigger.refresh();
      };

      const bootId = requestAnimationFrame(runSetup);

      const media = window.matchMedia("(min-width: 768px)");
      const onBreakpoint = () => {
        scheduleSetup();
        requestAnimationFrame(observeLayout);
      };
      media.addEventListener("change", onBreakpoint);

      return () => {
        cancelAnimationFrame(bootId);
        cancelAnimationFrame(setupFrame);
        media.removeEventListener("change", onBreakpoint);
        resizeObserver?.disconnect();
        trigger?.kill();
        active?.kill();
      };
    },
    { scope: root },
  );

  return {
    root,
    desktopRail,
    desktopSonic,
    desktopEvents,
    mobileRail,
    mobileSonic,
    mobileEvents,
  };
}

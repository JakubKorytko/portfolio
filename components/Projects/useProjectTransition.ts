import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

gsap.registerPlugin(useGSAP);

export function useProjectTransition(activeId: string) {
  const previewRef = useRef<HTMLDivElement>(null);
  const displayedIdRef = useRef(activeId);
  const pendingIdRef = useRef<string | null>(null);
  const [displayedId, setDisplayedId] = useState(activeId);

  useGSAP(
    () => {
      if (activeId === displayedIdRef.current) return;

      const el = previewRef.current;
      if (!el) return;

      pendingIdRef.current = activeId;
      gsap.killTweensOf(el);

      gsap.to(el, {
        opacity: 0,
        y: 14,
        duration: 0.22,
        ease: "power2.in",
        onComplete: () => {
          const nextId = pendingIdRef.current;
          if (!nextId || nextId === displayedIdRef.current) return;

          displayedIdRef.current = nextId;
          setDisplayedId(nextId);

          gsap.fromTo(
            el,
            { opacity: 0, y: -10 },
            { opacity: 1, y: 0, duration: 0.32, ease: "power2.out" },
          );
        },
      });
    },
    { dependencies: [activeId], scope: previewRef },
  );

  return { previewRef, displayedId };
}

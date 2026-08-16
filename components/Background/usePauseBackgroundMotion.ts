import { useEffect, useState } from "react";

const SCROLL_IDLE_MS = 120;

export default function usePauseBackgroundMotion() {
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    let scrollIdleTimer: number | undefined;
    let hidden = document.visibilityState !== "visible";
    let scrolling = false;

    const sync = () => {
      setPaused(hidden || scrolling);
    };

    const onVisibilityChange = () => {
      hidden = document.visibilityState !== "visible";
      sync();
    };

    const onScroll = () => {
      scrolling = true;
      sync();
      window.clearTimeout(scrollIdleTimer);
      scrollIdleTimer = window.setTimeout(() => {
        scrolling = false;
        sync();
      }, SCROLL_IDLE_MS);
    };

    sync();
    document.addEventListener("visibilitychange", onVisibilityChange);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(scrollIdleTimer);
    };
  }, []);

  return paused;
}

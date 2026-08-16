"use client";

import { useEffect, useMemo, useState } from "react";
import styles from "./Background.module.scss";
import { codeSnippets } from "./codeSnippets";
import usePauseBackgroundMotion from "./usePauseBackgroundMotion";

const MAX_BLOCKS = 24;

function columnsForWidth(width: number) {
  if (width < 640) return 2;
  if (width < 1024) return 3;
  if (width < 1536) return 4;
  if (width < 2560) return 5;
  return 6;
}

function blockCountForViewport(width: number, height: number) {
  const columns = columnsForWidth(width);
  const rowEstimate = width < 1024 ? 210 : 180;
  const rows = Math.ceil((height * 1.2) / rowEstimate);

  return Math.max(8, Math.min(columns * rows, MAX_BLOCKS));
}

export default function Background() {
  const paused = usePauseBackgroundMotion();
  const [blockCount, setBlockCount] = useState(12);

  useEffect(() => {
    const update = () =>
      setBlockCount(
        blockCountForViewport(window.innerWidth, window.innerHeight),
      );

    update();
    window.addEventListener("resize", update, { passive: true });
    return () => window.removeEventListener("resize", update);
  }, []);

  const blocks = useMemo(
    () =>
      Array.from(
        { length: blockCount },
        (_, index) => codeSnippets[index % codeSnippets.length],
      ),
    [blockCount],
  );

  return (
    <div
      className={`${styles.background} ${paused ? styles.paused : ""}`}
      aria-hidden="true"
    >
      <div className={styles.base} />
      <div className={styles.ambient} />
      <div className={styles.grid} />
      <div className={styles.codeLayer}>
        {blocks.map((snippet, index) => (
          <pre key={index} className={styles.codeBlock}>
            {snippet}
          </pre>
        ))}
      </div>
      <div className={styles.noise} />
      <div className={styles.vignette} />
    </div>
  );
}

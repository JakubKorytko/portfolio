"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import ConsoleComponentButtons from "./ConsoleComponentButtons";
import ConsoleComponentHeaderLinks from "./ConsoleComponentHeaderLinks";
import type { ConsoleData, SectionsObject } from "./ConsoleComponent.type";
import styles from "./ConsoleComponent.module.scss";
import { useProjectTransition } from "./useProjectTransition";
import { useLocale } from "@/i18n/LocaleProvider";

export default function Projects() {
  const { t } = useLocale();
  const projects = t.projects;
  const rootRef = useRef<HTMLDivElement>(null);

  const sections: SectionsObject = useMemo(
    () =>
      Object.fromEntries(projects.map((project) => [project.name, project.id])),
    [projects],
  );

  const [consoleData, setConsoleData] = useState<ConsoleData>({
    size: { width: 1000, height: 0 },
    headerVisible: false,
    sections,
    activeId: projects[1]?.id ?? projects[0].id,
  });

  useEffect(() => {
    setConsoleData((prev) => ({
      ...prev,
      sections,
    }));
  }, [sections]);

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;

    const updateSize = (width: number, height: number) => {
      setConsoleData((prev) => ({
        ...prev,
        size: { width, height },
      }));
    };

    updateSize(node.clientWidth, node.clientHeight);

    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      updateSize(entry.contentRect.width, entry.contentRect.height);
    });

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const isMobile = consoleData.size.width > 0 && consoleData.size.width < 700;
  const { previewRef, displayedId } = useProjectTransition(consoleData.activeId);
  const active =
    projects.find((project) => project.id === displayedId) ?? projects[0];

  const toggleMenu = () =>
    setConsoleData(({ headerVisible, ...rest }) => ({
      ...rest,
      headerVisible: !headerVisible,
    }));

  const selectProject = (id: string) =>
    setConsoleData((prev) => ({
      ...prev,
      activeId: id,
      headerVisible: false,
    }));

  const closeMenu = () =>
    setConsoleData((prev) => ({ ...prev, headerVisible: false }));

  const decorativeCallbacks = useMemo(
    () => ({
      minimize: () => undefined,
      maximize: () => undefined,
      close: () => undefined,
    }),
    [],
  );

  return (
    <section className="flex w-full max-w-screen-2xl flex-col items-center gap-8 px-2 sm:px-4">
      <h2 className="text-center text-2xl font-bold text-[var(--primary)] sm:text-3xl md:text-4xl">
        {t.projectsTitle}
      </h2>

      <div
        ref={rootRef}
        className={`${styles["console-component"]} flex flex-col`}
      >
        <div className={styles["console-component-wrapper"]}>
          <header
            className={styles["console-header"]}
            data-mobile={isMobile.toString()}
          >
            <ConsoleComponentHeaderLinks.Hamburger
              showWhen={isMobile}
              onClick={toggleMenu}
            />
            <div
              className={`${styles["console-header-handler"]} absolute top-0 left-0 z-0 h-full w-full`}
            />
            <div className={styles["console-header-name"]}>
              <h4 className="z-10">jakub@korytko.dev: ~</h4>
            </div>
            <ConsoleComponentButtons callbacks={decorativeCallbacks} />
            <ConsoleComponentHeaderLinks
              sections={consoleData.sections}
              consoleSize={consoleData.size}
              activeId={consoleData.activeId}
              menuVisibility={consoleData.headerVisible}
              isMobile={isMobile}
              onSelect={selectProject}
              onCloseMenu={closeMenu}
            />
          </header>

          <div className={styles["console-content"]}>
            <div ref={previewRef} className={styles["project-preview"]}>
              <Image
                src={active.image}
                alt={`${active.name} preview`}
                fill
                className={styles["project-image"]}
                sizes="(max-width: 700px) 100vw, min(72rem, 90vw)"
                priority
              />
              <Link
                href={active.url}
                target="_blank"
                rel="noopener noreferrer"
                className={styles["project-card"]}
              >
                <Image src="/icons/github.svg" alt="" width={28} height={28} />
                <p>{active.description}</p>
              </Link>
            </div>
            <div className={styles["blurry-bg"]} />
          </div>
        </div>
      </div>
    </section>
  );
}

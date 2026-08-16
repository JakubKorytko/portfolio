"use client";

import Image from "next/image";
import Conditional from "./Conditional";
import type {
  ConsoleComponentHeaderLinksProps,
  HamburgerProps,
} from "./ConsoleComponent.type";
import styles from "./ConsoleComponent.module.scss";

function Hamburger({ onClick: toggleMenu, showWhen }: HamburgerProps) {
  return (
    <Conditional showWhen={showWhen}>
      <div className={styles["hamburger-wrapper"]}>
        <button
          type="button"
          className={styles["console-header-button"]}
          onClick={toggleMenu}
          aria-label="Open projects menu"
        >
          <Image
            className={`h-full w-full ${styles["filter-BEBEBE"]}`}
            src="/icons/hamburger.svg"
            alt=""
            width={20}
            height={20}
          />
        </button>
      </div>
    </Conditional>
  );
}

function ConsoleComponentHeaderLinks({
  sections,
  consoleSize,
  activeId,
  menuVisibility,
  isMobile,
  onSelect,
  onCloseMenu,
}: ConsoleComponentHeaderLinksProps) {
  const displayLinks =
    consoleSize.width >= 700 || (consoleSize.width > 0 && menuVisibility);

  const links = Object.keys(sections).map((key) => (
    <li key={key} className={!isMobile ? "float-left" : ""}>
      <button
        type="button"
        data-active={sections[key] === activeId ? "true" : "false"}
        onClick={() => onSelect(sections[key])}
      >
        {key}
      </button>
    </li>
  ));

  return (
    <Conditional showWhen={displayLinks}>
      <nav className={styles["console-header-links"]}>
        <Conditional showWhen={isMobile}>
          <div className={`${styles["modal-menu-header"]} flex w-full flex-row`}>
            <div className="basis-3/12" />
            <div className="flex basis-6/12 justify-center">
              <h4 className="p-2 text-white">Options</h4>
            </div>
            <div className="flex basis-3/12 items-center justify-center">
              <button
                type="button"
                className={styles["console-header-button"]}
                onClick={onCloseMenu}
                aria-label="Close projects menu"
              >
                <Image
                  src="/icons/close.svg"
                  alt=""
                  width={20}
                  height={20}
                  className={`h-full w-full ${styles["filter-BEBEBE"]}`}
                />
              </button>
            </div>
            <div className={styles["blurry-bg"]} />
          </div>
        </Conditional>
        <ul className="overflow-hidden pb-1 pl-1">{links}</ul>
      </nav>
    </Conditional>
  );
}

ConsoleComponentHeaderLinks.Hamburger = Hamburger;
export default ConsoleComponentHeaderLinks;

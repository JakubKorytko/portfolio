"use client";

import Sonic from "@/public/images/sonic.gif";
import Image from "next/image";
import { useLayoutEffect, useRef } from "react";
import useTimelineAnimations from "./useTimelineAnimations";
import { useLocale } from "@/i18n/LocaleProvider";
import type { DescriptionPart, TimelineEventMessage } from "@/i18n/messages";
import styles from "./Timeline.module.scss";

const getYearFromDate = (dateString: string): string => {
  return dateString.split(" ")[1];
};

function DescriptionText({ parts }: { parts: DescriptionPart[] }) {
  return (
    <>
      {parts.map((part, index) =>
        part.accent ? (
          <span key={index} className={styles.bubbleAccent}>
            {part.text}
          </span>
        ) : (
          <span key={index}>{part.text}</span>
        ),
      )}
    </>
  );
}

function TimelineBubble({
  event,
  className,
  textClassName,
}: {
  event: TimelineEventMessage;
  className: string;
  textClassName: string;
}) {
  return (
    <div
      className={`tl-bubble relative overflow-hidden rounded-xl ${styles.bubble} ${className}`}
    >
      {event.image && (
        <Image
          src={event.image}
          alt=""
          fill
          className="object-cover opacity-[0.07] mix-blend-luminosity"
          sizes="16rem"
          aria-hidden
        />
      )}
      <p className={`relative z-10 ${styles.bubbleText} ${textClassName}`}>
        <DescriptionText parts={event.description} />
      </p>
    </div>
  );
}

const DesktopTimelineEvent = ({
  event,
  isEven,
}: {
  event: TimelineEventMessage;
  isEven: boolean;
}) => {
  const date = (
    <p className={`tl-date date ${styles.date}`}>{event.date}</p>
  );
  const description = (
    <TimelineBubble
      event={event}
      className="w-64 max-w-xs p-4"
      textClassName="mt-2 text-sm leading-relaxed"
    />
  );
  const line = (
    <div className={`tl-connector line h-12 ${styles.connector}`} />
  );
  const box = (
    <div
      className={`description flex ${isEven ? "flex-col" : "flex-col-reverse"}`}
    >
      {description}
    </div>
  );
  const dot = (
    <div
      className={`tl-dot dot relative z-10 h-6 w-6 shrink-0 rounded-full ${styles.dot}`}
    />
  );

  return (
    <div className="tl-event relative flex flex-col items-center md:w-1/6">
      {isEven && (
        <>
          {date}
          {dot}
        </>
      )}
      <div className="flex flex-col items-center">
        {isEven && line}
        {box}
        {!isEven && line}
      </div>
      {!isEven && (
        <>
          {dot}
          {date}
        </>
      )}
    </div>
  );
};

const DOT_SIZE = 20;

const MobileTimelineEvent = ({
  event,
  isLeft,
  pullUp,
}: {
  event: TimelineEventMessage;
  isLeft: boolean;
  pullUp: boolean;
}) => {
  const card = (
    <TimelineBubble
      event={event}
      className="w-48 shrink-0 px-3 py-2.5 sm:w-52"
      textClassName="text-sm leading-snug"
    />
  );

  const date = (
    <p className={`tl-date mt-2 w-48 text-center sm:w-52 ${styles.date}`}>
      {event.date}
    </p>
  );

  const stem = (
    <span
      aria-hidden
      className={`tl-stem min-w-[8px] flex-1 ${styles.connectorHorizontal}`}
    />
  );

  const connectorSpacer = (
    <span aria-hidden className="invisible min-w-[8px] flex-1" />
  );

  const dot = (
    <div
      className={`tl-dot relative z-10 shrink-0 rounded-full ${styles.dot}`}
      style={{ width: DOT_SIZE, height: DOT_SIZE }}
    />
  );

  const halfWidth = `calc(50% - ${DOT_SIZE / 2}px)`;

  return (
    <div
      className={`tl-event-mobile relative w-full ${pullUp ? "-mt-14 sm:-mt-16" : ""}`}
      data-side={isLeft ? "left" : "right"}
    >
      <div className="flex items-center">
        {isLeft ? (
          <>
            <div
              className="flex items-center justify-end"
              style={{ width: halfWidth }}
            >
              {card}
              {stem}
            </div>
            {dot}
            <div style={{ width: halfWidth }} />
          </>
        ) : (
          <>
            <div style={{ width: halfWidth }} />
            {dot}
            <div
              className="flex items-center justify-start"
              style={{ width: halfWidth }}
            >
              {stem}
              {card}
            </div>
          </>
        )}
      </div>

      <div className="flex">
        {isLeft ? (
          <>
            <div
              className="flex items-start justify-end"
              style={{ width: halfWidth }}
            >
              {date}
              {connectorSpacer}
            </div>
            <div style={{ width: DOT_SIZE }} />
            <div style={{ width: halfWidth }} />
          </>
        ) : (
          <>
            <div style={{ width: halfWidth }} />
            <div style={{ width: DOT_SIZE }} />
            <div
              className="flex items-start justify-start"
              style={{ width: halfWidth }}
            >
              {connectorSpacer}
              {date}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default function Timeline() {
  const { t, locale } = useLocale();
  const events = t.timeline;

  const earliestEvent = events[0];
  const latestEvent = events[events.length - 1];

  const earliestEventYear = getYearFromDate(earliestEvent.date);
  const latestEventYear = getYearFromDate(latestEvent.date);

  const desktopContainerRef = useRef<HTMLDivElement>(null);
  const anim = useTimelineAnimations();

  useLayoutEffect(() => {
    const root = desktopContainerRef.current;
    if (!root) return;

    const clearLayout = () => {
      for (const element of root.querySelectorAll(".description")) {
        if (element instanceof HTMLElement) element.style.minHeight = "";
      }
      for (const element of Array.from(root.children)) {
        if (!(element instanceof HTMLElement)) continue;
        element.style.marginTop = "";
        element.style.marginBottom = "";
      }
    };

    const applyLayout = () => {
      if (getComputedStyle(root).display === "none") {
        clearLayout();
        return false;
      }

      clearLayout();

      const descriptionElements = [
        ...root.querySelectorAll(".description"),
      ].filter((el): el is HTMLElement => el instanceof HTMLElement);
      const lineEl = root.querySelector(".line");
      const dateEl = root.querySelector(".date");
      const lineHeight =
        lineEl instanceof HTMLElement ? lineEl.offsetHeight : 0;
      const dateHeight =
        dateEl instanceof HTMLElement ? dateEl.offsetHeight : 0;

      const maxHeight = descriptionElements.reduce(
        (max, el) => Math.max(max, el.offsetHeight),
        0,
      );

      if (maxHeight === 0) return false;

      for (const element of descriptionElements) {
        element.style.minHeight = `${maxHeight}px`;
      }

      const offset = maxHeight + lineHeight - dateHeight;
      for (const [index, element] of Array.from(root.children).entries()) {
        if (!(element instanceof HTMLElement)) continue;
        if (index % 2 === 0) element.style.marginTop = `${offset}px`;
        else element.style.marginBottom = `${offset}px`;
      }
      return true;
    };

    let retryId = 0;
    const layoutDesktop = () => {
      cancelAnimationFrame(retryId);
      if (applyLayout()) return;
      retryId = requestAnimationFrame(() => {
        applyLayout();
      });
    };

    layoutDesktop();

    const media = window.matchMedia("(min-width: 768px)");
    media.addEventListener("change", layoutDesktop);

    let resizeTimer: number | undefined;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(layoutDesktop, 150);
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(retryId);
      media.removeEventListener("change", layoutDesktop);
      window.removeEventListener("resize", onResize);
      window.clearTimeout(resizeTimer);
    };
  }, [locale]);

  return (
    <div
      ref={anim.root}
      className="flex w-full max-w-screen-2xl flex-col items-center md:flex-row md:justify-center"
    >
      <div className={`tl-year-desktop hidden md:block md:pr-4 ${styles.year}`}>
        {earliestEventYear}
      </div>

      <div className="relative w-full py-4 md:py-16">
        <div className="absolute top-1/2 right-0 left-0 hidden h-2 -translate-y-1/2 md:block">
          <div
            ref={anim.desktopRail}
            className={`h-full w-full origin-left ${styles.rail}`}
          />
          <div
            ref={anim.desktopSonic}
            className="absolute bottom-full left-0 z-20"
          >
            <Image src={Sonic} alt="Sonic" className="h-auto w-12 max-w-none" />
          </div>
        </div>

        <div
          ref={(node) => {
            desktopContainerRef.current = node;
            anim.desktopEvents.current = node;
          }}
          className="relative hidden md:flex md:flex-row md:justify-between"
        >
          {events.map((event, index) => (
            <DesktopTimelineEvent
              key={index}
              event={event}
              isEven={index % 2 === 0}
            />
          ))}
        </div>

        <div
          ref={anim.mobileEvents}
          className="relative flex flex-col px-3 md:hidden"
        >
          <div className="tl-year-mobile relative z-10 flex justify-center">
            <span className={styles.year}>{earliestEventYear}</span>
          </div>

          <div className="relative -mt-1">
            <div className="pointer-events-none absolute inset-x-0 top-0 bottom-4">
              <div className="absolute top-0 bottom-0 left-1/2 z-0 w-[3px] -translate-x-1/2 overflow-hidden">
                <div
                  ref={anim.mobileRail}
                  className={`h-full w-full origin-top ${styles.railVertical}`}
                />
              </div>
              <div
                ref={anim.mobileSonic}
                className="absolute top-0 left-[calc(50%+4px)] z-20"
              >
                <Image
                  src={Sonic}
                  alt="Sonic"
                  className="h-auto w-12 max-w-none rotate-90"
                />
              </div>
            </div>

            {events.map((event, index) => (
              <MobileTimelineEvent
                key={index}
                event={event}
                isLeft={index % 2 === 0}
                pullUp={index > 0}
              />
            ))}

            <div className="relative z-10 h-14 w-full" aria-hidden />
          </div>

          <div className="tl-year-mobile relative z-10 flex justify-center">
            <span className={styles.year}>{latestEventYear}</span>
          </div>
        </div>
      </div>

      <div className={`tl-year-desktop hidden md:block md:pl-4 ${styles.year}`}>
        {latestEventYear}
      </div>
    </div>
  );
}

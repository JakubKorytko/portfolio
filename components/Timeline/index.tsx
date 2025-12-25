"use client"

import events from "./source";
import Sonic from "@/public/images/sonic.gif";
import Image from "next/image";
import { useEffect, useLayoutEffect, useRef } from "react";

// Types
interface TimelineEvent {
  date: string;
  description: string;
}

// Helper functions
const getYearFromDate = (dateString: string): string => {
  return dateString.split(" ")[1];
};

const sortEventsByDate = (events: TimelineEvent[], ascending: boolean = true): TimelineEvent[] => {
  return [...events].sort((a, b) => {
    const timeA = new Date(a.date).getTime();
    const timeB = new Date(b.date).getTime();
    return ascending ? timeA - timeB : timeB - timeA;
  });
};

// Timeline Event Component for Desktop
const DesktopTimelineEvent = ({
  event,
  index,
  isEven
}: {
  event: TimelineEvent;
  index: number;
  isEven: boolean;
}) => {

  const date = <p className="text-sm text-[#D9D9D9] font-bold">{event.date}</p>
  const description = <div className="bg-[#D9D9D9] text-black rounded-xl shadow-lg p-4 w-64 max-w-xs "><p className="text-black text-sm mt-2">{event.description}</p></div>
  const line = <div className="w-1 h-12 bg-[#D9D9D9] line" />
  const box = <div className={`description flex ${isEven ? "flex-col" : "flex-col-reverse"}`}>
    {description}
  </div>
  const dot = <div className="w-7 h-7 bg-[#D9D9D9] rounded-full z-10" />

  return (
    <div className={`relative flex flex-col items-center md:w-1/6`}>
      {isEven && (
        <>
          {date}
          {dot}
        </>
      )}
      <div className={`flex flex-col items-center`}>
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
  )
};

// Timeline Event Component for Mobile
const MobileTimelineEvent = ({
  event,
  index
}: {
  event: TimelineEvent;
  index: number;
}) => (
  <div className="relative flex flex-col items-center mb-12 w-full">
    {/* Event point */}
    <div className="absolute left-1/2 -translate-x-1/2 w-6 h-6 bg-[#D9D9D9] rounded-full z-10" />

    {/* Date */}
    <p className="text-sm text-[#D9D9D9] font-bold mt-6">{event.date}</p>

    {/* Event box */}
    <div
      className={`mt-2 bg-[#D9D9D9] text-black rounded-xl shadow-lg p-4 w-[85%] ${index % 2 === 0 ? "ml-auto" : "mr-auto"
        }`}
    >
      <p className="text-black text-sm mt-2">{event.description}</p>
    </div>
  </div>
);

// Main Timeline Component
export default function Timeline() {
  const sortedEvents = sortEventsByDate(events);
  const earliestEvent = sortedEvents[0];
  const latestEvent = sortedEvents[sortedEvents.length - 1];

  const earliestEventYear = getYearFromDate(earliestEvent.date);
  const latestEventYear = getYearFromDate(latestEvent.date);

  const desktopContainerRef = useRef<HTMLDivElement>(null);


  useLayoutEffect(() => {
    const descriptionElements = desktopContainerRef.current?.querySelectorAll(".description");
    const directChildren = desktopContainerRef.current?.children;
    const lineHeight = desktopContainerRef.current?.querySelector(".line")?.offsetHeight;

    let maxHeight = 0;
    for (const element of descriptionElements ?? []) {
      const height = (element as HTMLElement).offsetHeight;
      if (height > maxHeight) {
        maxHeight = height;
      }
    }

    for (const element of descriptionElements ?? []) {
      (element as HTMLElement).style.minHeight = `${maxHeight}px`;
    }

    for (const [index, element] of Array.from(directChildren ?? []).entries()) {
      if (index % 2 === 0) {
        (element as HTMLElement).style.marginTop = `${maxHeight + lineHeight}px`;
      } else {
        (element as HTMLElement).style.marginBottom = `${maxHeight + lineHeight}px`;
      }
    }


  }, []);

  return (
    <div className="flex flex-row items-center w-full justify-center max-w-screen-2xl">
      {/* Start year */}
      <div className="text-2xl text-[#D9D9D9] font-bold text-center pr-4">
        {earliestEventYear}
      </div>

      {/* Timeline container */}
      <div className="relative w-full py-16">
        {/* Main timeline line */}

        <div className="absolute top-1/2 left-0 right-0 h-2 bg-[var(--primary)] hidden md:block">
        <Image
          src={Sonic}
          alt="Sonic"
          className="absolute -top-12 right-0 w-12 h-auto"
        />
        </div>
        <div className="absolute top-0 bottom-0 left-1/2 w-2 bg-[var(--primary)] md:hidden" />

        {/* Desktop timeline (horizontal) */}
        <div ref={desktopContainerRef} className="hidden md:flex md:flex-row md:justify-between relative">
          {events.map((event, index) => (
            <DesktopTimelineEvent
              key={index}
              event={event}
              index={index}
              isEven={index % 2 === 0}
            />
          ))}
        </div>

        {/* Mobile timeline (vertical) */}
        <div className="flex flex-col md:hidden relative items-center">
          {events.map((event, index) => (
            <MobileTimelineEvent
              key={index}
              event={event}
              index={index}
            />
          ))}
        </div>

      </div>

      {/* End year */}
      <div className="flex justify-between items-center pl-4">
        <div className="text-2xl text-[#D9D9D9] font-bold text-center">
          {latestEventYear}
        </div>
      </div>
    </div>
  );
}

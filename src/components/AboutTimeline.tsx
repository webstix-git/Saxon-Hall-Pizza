"use client";

import { useEffect, useRef, useState } from "react";

type TimelineItem = {
  year: string;
  title: string;
  paragraphs: string[];
};

export default function AboutTimeline({ items }: { items: TimelineItem[] }) {
  const listRef = useRef<HTMLOListElement>(null);
  const [progress, setProgress] = useState(0);
  const [track, setTrack] = useState({ top: 20, height: 0 });

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const update = () => {
      const years = list.querySelectorAll<HTMLElement>(".about-timeline-year");
      const first = years[0];
      const last = years[years.length - 1];
      if (!first || !last) return;

      const listTop = list.getBoundingClientRect().top;
      const start = first.getBoundingClientRect().top + first.getBoundingClientRect().height / 2;
      const end = last.getBoundingClientRect().top + last.getBoundingClientRect().height / 2;
      const lineHeight = Math.max(end - start, 1);
      setTrack({ top: start - listTop, height: lineHeight });

      if (reduceMotion) {
        setProgress(1);
        return;
      }

      const fillPoint = window.innerHeight * 0.62;
      const next = Math.min(Math.max((fillPoint - start) / lineHeight, 0), 1);
      setProgress(next);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [items.length]);

  return (
    <ol
      ref={listRef}
      className="about-timeline"
      style={{
        ["--timeline-progress" as string]: String(progress),
        ["--timeline-top" as string]: `${track.top}px`,
        ["--timeline-height" as string]: `${track.height}px`,
      }}
    >
      <span className="about-timeline-track" aria-hidden="true">
        <span className="about-timeline-fill" />
        <span className="about-timeline-drip" />
      </span>
      {items.map((item) => (
        <li key={item.year} className="about-timeline-item">
          <div className="about-timeline-year">{item.year}</div>
          <div className="about-timeline-body">
            <h3>{item.title}</h3>
            {item.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </li>
      ))}
    </ol>
  );
}

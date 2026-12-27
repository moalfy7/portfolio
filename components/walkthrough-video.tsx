"use client";

import { useRef, useState } from "react";
import { Play } from "lucide-react";

export type VideoChapter = {
  /** Seconds from the start of the video. */
  at: number;
  label: string;
};

type WalkthroughVideoProps = {
  src: string;
  poster: string;
  chapters: VideoChapter[];
  title: string;
  caption?: string;
  /** Human-readable length shown in the player chrome, e.g. "85 sec". */
  length?: string;
};

function formatTime(total: number) {
  const s = Math.max(0, Math.floor(total));
  return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
}

export default function WalkthroughVideo({
  src,
  poster,
  chapters,
  title,
  caption,
  length,
}: WalkthroughVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [active, setActive] = useState(0);
  const [started, setStarted] = useState(false);

  const jumpTo = (index: number) => {
    const video = videoRef.current;
    if (!video) return;
    const target = chapters[index];
    if (!target) return;
    setActive(index);
    const seek = () => {
      video.currentTime = target.at;
      const play = video.play();
      if (play) play.catch(() => {});
    };
    if (video.readyState >= 1) seek();
    else video.addEventListener("loadedmetadata", seek, { once: true });
  };

  const onTimeUpdate = () => {
    const video = videoRef.current;
    if (!video) return;
    let next = 0;
    for (let i = 0; i < chapters.length; i++) {
      if (video.currentTime >= chapters[i].at - 0.15) next = i;
    }
    setActive(next);
  };

  return (
    <figure className="not-prose my-8">
      <div className="overflow-hidden rounded-xl border border-slate-800 bg-[#0b1220] shadow-[0_36px_80px_-48px_rgba(0,0,0,0.9)]">
        <div className="flex items-center justify-between gap-3 border-b border-slate-800 bg-slate-900/80 px-4 py-2.5">
          <span className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.16em] text-slate-300">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-teal" />
            Recorded walkthrough
          </span>
          <span className="font-mono text-[10.5px] text-slate-400">1280×720 · {length ?? "MP4"}</span>
        </div>

        <div className="relative aspect-video w-full bg-black">
          <video
            ref={videoRef}
            controls
            playsInline
            preload="metadata"
            poster={poster}
            aria-label={title}
            className="h-full w-full"
            onPlay={() => setStarted(true)}
            onTimeUpdate={onTimeUpdate}
            onSeeked={onTimeUpdate}
          >
            <source src={src} type="video/mp4" />
            Your browser cannot play this video.{" "}
            <a href={src} className="underline">
              Download the MP4 walkthrough
            </a>
            .
          </video>
          {!started ? (
            <button
              type="button"
              onClick={() => jumpTo(0)}
              className="group absolute inset-0 flex items-center justify-center bg-gradient-to-t from-black/55 via-black/5 to-transparent focus-visible:outline-offset-[-6px]"
              aria-label="Play the LOCATE walkthrough"
            >
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-teal text-navy shadow-xl transition-transform duration-200 group-hover:scale-105 group-hover:bg-[#8dffe9]">
                <Play className="ml-0.5 h-6 w-6" fill="currentColor" aria-hidden="true" />
              </span>
            </button>
          ) : null}
        </div>

        <div className="border-t border-slate-800 bg-slate-950/60 p-3 sm:p-4">
          <p className="sr-only" id="walkthrough-chapters-label">
            Video chapters
          </p>
          <div className="flex flex-wrap gap-1.5" role="group" aria-labelledby="walkthrough-chapters-label">
            {chapters.map((chapter, index) => {
              const isActive = index === active;
              return (
                <button
                  key={chapter.label}
                  type="button"
                  onClick={() => jumpTo(index)}
                  aria-pressed={isActive}
                  className={`inline-flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-[12px] transition-colors ${
                    isActive
                      ? "bg-teal font-medium text-navy"
                      : "bg-white/[0.04] text-slate-300 hover:bg-white/[0.08] hover:text-slate-100"
                  }`}
                >
                  <span className={`font-mono text-[10.5px] ${isActive ? "text-navy/80" : "text-slate-400"}`}>
                    {formatTime(chapter.at)}
                  </span>
                  {chapter.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>
      {caption ? (
        <figcaption className="mt-3 flex gap-2 text-[13px] leading-relaxed text-slate-400">
          <span aria-hidden="true" className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-[2px] bg-teal" />
          <span>{caption}</span>
        </figcaption>
      ) : null}
    </figure>
  );
}

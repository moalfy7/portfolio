"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { Maximize2, X, ZoomIn, ZoomOut } from "lucide-react";

export type ScreenshotTab = {
  label: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
  url?: string;
};

const ZOOM_STEPS = [1, 1.5, 2, 2.5, 3] as const;
const DOUBLE_CLICK_ZOOM_INDEX = 2;

const toolbarButtonClass =
  "inline-flex h-8 w-8 items-center justify-center rounded-full text-slate-300 transition-colors hover:bg-white/10 hover:text-slate-100 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-slate-300";

/** Size the lightbox image to fit most of the viewport while keeping its aspect ratio. */
function fitFrame(naturalWidth: number, naturalHeight: number) {
  const maxWidth = Math.max(200, Math.min(window.innerWidth - 32, 1400));
  const maxHeight = Math.max(160, window.innerHeight - 176);
  const scale = Math.min(maxWidth / naturalWidth, maxHeight / naturalHeight);
  return {
    width: Math.round(naturalWidth * scale),
    height: Math.round(naturalHeight * scale),
  };
}

export default function ScreenshotTabs({ tabs }: { tabs: ScreenshotTab[] }) {
  const [active, setActive] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [zoomIndex, setZoomIndex] = useState(0);
  const [frame, setFrame] = useState({ width: 0, height: 0 });
  const baseId = useId();
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);
  const current = tabs[active];
  const zoom = ZOOM_STEPS[zoomIndex];
  const zoomPercent = Math.round(zoom * 100);
  const { width: naturalWidth, height: naturalHeight } = current;

  const onTabKeyDown = (event: ReactKeyboardEvent<HTMLButtonElement>, index: number) => {
    let next = index;
    if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
    else if (event.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = tabs.length - 1;
    else return;
    event.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  const openLightbox = () => {
    lastFocusedRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setFrame(fitFrame(current.width, current.height));
    setZoomIndex(0);
    setLightboxOpen(true);
  };

  const closeLightbox = () => setLightboxOpen(false);

  // Keep the fitted image sized to the viewport while the lightbox is open.
  useEffect(() => {
    if (!lightboxOpen) return;
    const update = () => setFrame(fitFrame(naturalWidth, naturalHeight));
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [lightboxOpen, naturalWidth, naturalHeight]);

  // Scroll lock, focus handling, Escape/zoom shortcuts and a simple focus trap.
  useEffect(() => {
    if (!lightboxOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setLightboxOpen(false);
        return;
      }
      if (event.key === "+" || event.key === "=") {
        event.preventDefault();
        setZoomIndex((index) => Math.min(index + 1, ZOOM_STEPS.length - 1));
        return;
      }
      if (event.key === "-" || event.key === "_") {
        event.preventDefault();
        setZoomIndex((index) => Math.max(index - 1, 0));
        return;
      }
      if (event.key === "0") {
        event.preventDefault();
        setZoomIndex(0);
        return;
      }
      if (event.key === "Tab") {
        const dialog = dialogRef.current;
        if (!dialog) return;
        const focusable = dialog.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const activeElement = document.activeElement;
        if (event.shiftKey) {
          if (activeElement === first || !dialog.contains(activeElement)) {
            event.preventDefault();
            last.focus();
          }
        } else if (activeElement === last || !dialog.contains(activeElement)) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      lastFocusedRef.current?.focus();
    };
  }, [lightboxOpen]);

  // Keep the zoomed image centred inside its scrollable viewport.
  useEffect(() => {
    if (!lightboxOpen) return;
    const viewport = viewportRef.current;
    if (!viewport) return;
    viewport.scrollLeft = (viewport.scrollWidth - viewport.clientWidth) / 2;
    viewport.scrollTop = (viewport.scrollHeight - viewport.clientHeight) / 2;
  }, [lightboxOpen, zoomIndex, frame.width, frame.height]);

  const lightbox =
    lightboxOpen && frame.width > 0
      ? createPortal(
          <div
            className="fixed inset-0 z-[90] flex items-center justify-center overflow-y-auto bg-slate-950/80 p-4 backdrop-blur-sm sm:p-6"
            onClick={closeLightbox}
          >
            <div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-label={`${current.label} screenshot, enlarged`}
              className="flex flex-col"
              style={{
                width: Math.min(
                  Math.max(frame.width, Math.min(320, window.innerWidth - 32)),
                  window.innerWidth - 32,
                ),
              }}
            >
              <div className="mb-2 flex items-center justify-between gap-3">
                <span className="min-w-0 truncate font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-slate-300">
                  {current.label}
                </span>
                <div
                  className="flex shrink-0 items-center gap-1"
                  onClick={(event) => event.stopPropagation()}
                >
                  <button
                    type="button"
                    onClick={() => setZoomIndex((index) => Math.max(index - 1, 0))}
                    disabled={zoomIndex === 0}
                    aria-label="Zoom out"
                    title="Zoom out (−)"
                    className={toolbarButtonClass}
                  >
                    <ZoomOut className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setZoomIndex(0)}
                    disabled={zoomIndex === 0}
                    aria-label={`Reset zoom to 100% (currently ${zoomPercent}%)`}
                    title="Reset zoom (0)"
                    className="inline-flex h-8 min-w-[3.25rem] items-center justify-center rounded-full px-2 font-mono text-[11px] tabular-nums text-slate-300 transition-colors hover:bg-white/10 hover:text-slate-100 focus-visible:outline-offset-2 disabled:cursor-default disabled:hover:bg-transparent"
                  >
                    {zoomPercent}%
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setZoomIndex((index) => Math.min(index + 1, ZOOM_STEPS.length - 1))
                    }
                    disabled={zoomIndex === ZOOM_STEPS.length - 1}
                    aria-label="Zoom in"
                    title="Zoom in (+)"
                    className={toolbarButtonClass}
                  >
                    <ZoomIn className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <span aria-hidden="true" className="mx-1 h-5 w-px bg-slate-700" />
                  <button
                    ref={closeButtonRef}
                    type="button"
                    onClick={closeLightbox}
                    aria-label="Close screenshot"
                    title="Close (Esc)"
                    className={toolbarButtonClass}
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div
                ref={viewportRef}
                onClick={(event) => event.stopPropagation()}
                className="relative overflow-auto overscroll-contain rounded-xl bg-slate-950 ring-1 ring-slate-700 shadow-[0_30px_90px_-30px_rgba(0,0,0,0.9)]"
                style={{
                  width: frame.width,
                  height: frame.height,
                  maxWidth: "100%",
                  maxHeight: "calc(100dvh - 176px)",
                }}
              >
                <Image
                  src={current.src}
                  alt={current.alt}
                  width={current.width}
                  height={current.height}
                  sizes="96vw"
                  unoptimized
                  loading="eager"
                  draggable={false}
                  onDoubleClick={() =>
                    setZoomIndex((index) => (index === 0 ? DOUBLE_CLICK_ZOOM_INDEX : 0))
                  }
                  className={`block max-w-none select-none ${
                    zoom > 1 ? "cursor-zoom-out" : "cursor-zoom-in"
                  }`}
                  style={{ width: frame.width * zoom, height: frame.height * zoom }}
                />
              </div>

              <p className="mx-auto mt-3 max-w-[62ch] text-center text-[13px] leading-relaxed text-slate-300">
                {current.caption}
              </p>
              <p className="mt-1 text-center font-mono text-[10px] uppercase tracking-[0.14em] text-slate-400">
                Double-click to zoom · Esc to close
              </p>
            </div>
          </div>,
          document.body,
        )
      : null;

  return (
    <>
      <div className="not-prose my-8">
        <div className="scroll-x -mx-1 px-1 pb-1">
          <div
            role="tablist"
            aria-label="Product screens"
            className="inline-flex min-w-full gap-1 rounded-full border border-slate-800 bg-slate-800/40 p-1 sm:min-w-0"
          >
            {tabs.map((tab, index) => {
              const selected = index === active;
              return (
                <button
                  key={tab.label}
                  ref={(node) => {
                    tabRefs.current[index] = node;
                  }}
                  type="button"
                  role="tab"
                  id={`${baseId}-tab-${index}`}
                  aria-selected={selected}
                  aria-controls={`${baseId}-panel`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(index)}
                  onKeyDown={(event) => onTabKeyDown(event, index)}
                  className={`relative shrink-0 rounded-full px-3.5 py-2 text-[12.5px] font-medium transition-colors sm:px-4 sm:text-[13px] ${
                    selected ? "text-navy" : "text-slate-400 hover:text-slate-100"
                  }`}
                >
                  {selected ? (
                    <span
                      aria-hidden="true"
                      className="tab-pill-in absolute inset-0 rounded-full bg-teal"
                    />
                  ) : null}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div
          role="tabpanel"
          id={`${baseId}-panel`}
          aria-labelledby={`${baseId}-tab-${active}`}
          tabIndex={0}
          className="mt-4 overflow-hidden rounded-xl border border-slate-800 bg-slate-800/40 shadow-[0_30px_70px_-48px_rgba(0,0,0,0.9)] focus-visible:outline-offset-4"
        >
          <div className="flex h-8 items-center gap-3 border-b border-slate-800 bg-slate-950/60 px-3.5">
            <span aria-hidden="true" className="flex shrink-0 gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
              <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
              <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
            </span>
            <span className="mx-auto truncate rounded-full bg-slate-800 px-3 font-mono text-[10px] tracking-[0.04em] text-slate-300">
              {current.url ?? "locate — preview"}
            </span>
            <span aria-hidden="true" className="w-[42px] shrink-0" />
          </div>
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-950">
            <button
              type="button"
              onClick={openLightbox}
              aria-label={`Enlarge screenshot: ${current.label}`}
              className="group/enlarge relative block h-full w-full cursor-zoom-in focus-visible:outline-offset-[-4px]"
            >
              <div key={current.src} className="tab-panel-in absolute inset-0">
                <Image
                  src={current.src}
                  alt={current.alt}
                  width={current.width}
                  height={current.height}
                  sizes="(min-width: 1100px) 1040px, 100vw"
                  unoptimized
                  className="h-full w-full object-contain object-center"
                />
              </div>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-navy/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-slate-200 opacity-80 shadow-lg backdrop-blur-sm transition-opacity group-hover/enlarge:opacity-100 group-focus-visible/enlarge:opacity-100"
              >
                <Maximize2 className="h-3 w-3" />
                Click to enlarge
              </span>
            </button>
          </div>
        </div>
        <p className="mt-3 flex gap-2 text-[13px] leading-relaxed text-slate-400" aria-live="polite">
          <span aria-hidden="true" className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-[2px] bg-teal" />
          <span>{current.caption}</span>
        </p>
      </div>
      {lightbox}
    </>
  );
}

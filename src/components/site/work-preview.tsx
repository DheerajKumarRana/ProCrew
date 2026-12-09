"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { ArrowLeft, ArrowRight, MapPin, X } from "lucide-react";
import { ArrowLink } from "./arrow-link";

export type Site = { name: string; tag: string; url: string; image: string; summary?: string; country?: string };

/**
 * Large preview of one client site in a modal dialog. Esc, the close button or
 * a click on the backdrop closes it; arrow keys / buttons step through sites.
 */
export function WorkPreview({
  site,
  onClose,
  onStep,
}: {
  site: Site;
  onClose: () => void;
  onStep?: (dir: 1 | -1) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const el = dialog.current;
    el?.showModal();
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";
    return () => {
      html.style.overflow = prev;
      el?.close();
    };
  }, []);

  useEffect(() => {
    if (!onStep) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") onStep(1);
      if (e.key === "ArrowLeft") onStep(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onStep]);

  return (
    <dialog
      ref={dialog}
      data-lenis-prevent
      aria-label={`${site.name} website preview`}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className="m-auto w-[min(980px,calc(100%-24px))] overflow-hidden rounded-3xl bg-white p-0 text-text shadow-2xl backdrop:bg-[#06183d]/60 backdrop:backdrop-blur-sm open:animate-[rv-scale_0.45s_cubic-bezier(0.22,1,0.36,1)]"
    >
      <div className="relative">
        <div className="flex items-center gap-1.5 border-b border-line bg-[#F6F8FB] px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
          <span className="mx-auto truncate rounded-md bg-white px-4 py-1 text-xs text-text-muted ring-1 ring-line">
            {site.url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close preview"
            className="grid h-8 w-8 place-items-center rounded-full text-text-muted transition hover:bg-white hover:text-text"
          >
            <X size={17} />
          </button>
        </div>
        <div key={site.image} className="relative aspect-[16/10] max-h-[62vh] w-full animate-[rv-fade_0.4s_ease] bg-canvas">
          <Image src={site.image} alt={`${site.name} website`} fill sizes="980px" className="object-cover object-top" />
        </div>
      </div>
      <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between sm:gap-5 sm:p-6 md:px-8">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2 text-xs text-text-muted">
            <span className="rounded-full bg-brand-soft px-2.5 py-1 text-brand">{site.tag}</span>
            {site.country && (
              <span className="flex items-center gap-1">
                <MapPin size={12} /> {site.country}
              </span>
            )}
          </div>
          <h2 className="mt-2 text-xl font-normal tracking-[-0.02em] sm:text-2xl">{site.name}</h2>
          {site.summary && <p className="mt-1.5 max-w-lg text-[13px] leading-relaxed text-text-muted sm:text-sm">{site.summary}</p>}
        </div>
        <div className="flex shrink-0 items-center gap-2">
          {onStep && (
            <>
              <button type="button" onClick={() => onStep(-1)} aria-label="Previous site" className="circle border border-line text-text hover:border-brand hover:text-brand">
                <ArrowLeft size={17} />
              </button>
              <button type="button" onClick={() => onStep(1)} aria-label="Next site" className="circle border border-line text-text hover:border-brand hover:text-brand">
                <ArrowRight size={17} />
              </button>
            </>
          )}
          <ArrowLink href={site.url} external className="ml-2">
            Visit Website
          </ArrowLink>
        </div>
      </div>
    </dialog>
  );
}

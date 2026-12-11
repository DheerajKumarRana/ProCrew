"use client";
import { useEffect, useState } from "react";
import { profile } from "@/content/profile";
import { WhatsappIcon } from "./brand-icons";

// Opens WhatsApp with a ready-to-send first message.
const message = "Hi ProCrew Digital, I'd like to know more about your services.";

/**
 * Floating WhatsApp chat button, bottom-right on every page, like most online
 * stores. A small "Chat with us" label slides out once, a few seconds after
 * the page loads, then stays on hover.
 */
export function WhatsappButton() {
  const [hint, setHint] = useState(false);
  useEffect(() => {
    const show = setTimeout(() => setHint(true), 4000);
    const hide = setTimeout(() => setHint(false), 10000);
    return () => {
      clearTimeout(show);
      clearTimeout(hide);
    };
  }, []);

  const href = `${profile.whatsapp}?text=${encodeURIComponent(message)}`;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="group fixed bottom-4 right-4 z-[60] flex items-center gap-2 sm:bottom-6 sm:right-6"
    >
      <span
        className={`hidden rounded-full bg-white px-3.5 py-2 text-[13px] font-medium text-text shadow-[0_10px_30px_-10px_rgba(16,24,40,0.35)] transition-all duration-500 sm:block ${
          hint ? "translate-x-0 opacity-100" : "pointer-events-none translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
        }`}
      >
        Chat with us
      </span>
      <span className="relative grid h-12 w-12 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_12px_30px_-8px_rgba(37,211,102,0.8)] transition-transform duration-300 group-hover:scale-110 sm:h-14 sm:w-14">
        {/* Soft pulse ring to draw the eye. */}
        <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-30 [animation-duration:2.4s]" />
        <WhatsappIcon className="relative h-6 w-6 sm:h-7 sm:w-7" />
      </span>
    </a>
  );
}

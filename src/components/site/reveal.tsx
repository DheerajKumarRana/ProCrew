"use client";
import { Fragment, type CSSProperties, type ElementType, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useInView } from "./use-in-view";

// Scroll-reveal building blocks. The motion itself lives in globals.css
// (.rv, .stagger, .split): elements stay hidden until they enter the viewport,
// then play a one-off entrance animation.

type Variant = "up" | "fade" | "scale" | "left" | "right";

const vars = (v: Record<string, string | number>) => v as CSSProperties;

/** Reveals one block. */
export function Reveal({
  children,
  delay = 0,
  variant = "up",
  className,
}: {
  children: ReactNode;
  delay?: number;
  variant?: Variant;
  className?: string;
}) {
  const [ref, inView] = useInView<HTMLDivElement>();
  return (
    <div ref={ref} data-rv={variant} style={vars({ "--d": `${delay}ms` })} className={cn("rv", inView && "in", className)}>
      {children}
    </div>
  );
}

/** Reveals each direct child one after another. */
export function Stagger({
  children,
  as = "div",
  delay = 0,
  step = 90,
  variant = "up",
  margin,
  className,
}: {
  children: ReactNode;
  as?: "div" | "ul" | "ol";
  /** IntersectionObserver rootMargin; use "0px" for content at the very bottom of the page. */
  margin?: string;
  delay?: number;
  step?: number;
  variant?: Variant;
  className?: string;
}) {
  const [ref, inView] = useInView<HTMLElement>(margin);
  const Tag = as as ElementType;
  return (
    <Tag
      ref={ref}
      data-rv={variant}
      style={vars({ "--d": `${delay}ms`, "--step": `${step}ms` })}
      className={cn("stagger", inView && "in", className)}
    >
      {children}
    </Tag>
  );
}

/** Slides a heading in word by word. */
export function SplitText({ text, delay = 0, step = 45, className }: { text: string; delay?: number; step?: number; className?: string }) {
  const [ref, inView] = useInView<HTMLSpanElement>();
  const words = text.split(" ");
  return (
    <span ref={ref} style={vars({ "--d": `${delay}ms`, "--step": `${step}ms` })} className={cn("split", inView && "in", className)}>
      {words.map((w, i) => (
        <Fragment key={i}>
          <span className="split-mask">
            <span className="split-word" style={vars({ "--i": i })}>
              {w}
            </span>
          </span>
          {i < words.length - 1 && " "}
        </Fragment>
      ))}
    </span>
  );
}

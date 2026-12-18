import { useRef, useState } from "react";
import { motion, useReducedMotion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight, Maximize2, MoveHorizontal, Sparkles, Layers } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import LaunchfolioTwoTone from "@/components/kit/LaunchfolioTwoTone";
import Media from "@/components/kit/Media";
import WebsiteEngine from "@/components/sections/hero/WebsiteEngine";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const EASE: [number, number, number, number] = [0.4, 0, 0.2, 1];

type HandImage = {
  src: string;
  alt?: string;
  title?: string;
  category?: string;
};

type Button = { text: string; href: string };

type HeroCardHandProps = {
  availability?: string;
  titleQuiet?: string;
  title: string;
  descriptionLead?: string;
  description?: string;
  primaryButton?: Button & { avatarSrc?: string; youText?: string };
  secondaryButton?: Button;
  images: HandImage[];
  introDelay?: number;
  ariaLabel?: string;
  className?: string;
};

// Base 3D Stack positions for fan-out effect
const STACK_POSES: { x: number; y: number; rotate: number; zIndex: number; scale: number }[] = [
  { x: 0, y: 0, rotate: 0, zIndex: 30, scale: 1 },
  { x: 28, y: -12, rotate: 7, zIndex: 20, scale: 0.94 },
  { x: -28, y: -20, rotate: -7, zIndex: 10, scale: 0.88 },
  { x: 48, y: -30, rotate: 12, zIndex: 5, scale: 0.82 },
];

export default function HeroCardHand({
  availability,
  titleQuiet,
  title,
  descriptionLead,
  description,
  primaryButton,
  secondaryButton,
  images,
  introDelay = 0,
  ariaLabel,
  className,
}: HeroCardHandProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  // Mode switcher state: "engine" (Website Engine interactive 3D) vs "stack" (Project Portfolio Stack)
  const [rightMode, setRightMode] = useState<"engine" | "stack">("engine");

  // Stack ordering state
  const [cards, setCards] = useState(() =>
    images.slice(0, 4).map((img, i) => ({
      ...img,
      id: `hero-card-${i}`,
      originalIndex: i,
    }))
  );

  const [activeHoverId, setActiveHoverId] = useState<string | null>(null);

  // Pointer position for 3D tilt
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduce) return;
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMousePos({ x: x * 15, y: y * -15 });
  };

  const handlePointerLeave = () => {
    setMousePos({ x: 0, y: 0 });
    setActiveHoverId(null);
  };

  // Reorder stack: move top to back or vice versa
  const cycleNext = () => {
    setCards((prev) => {
      const next = [...prev];
      const top = next.shift();
      if (top) next.push(top);
      return next;
    });
  };

  const cyclePrev = () => {
    setCards((prev) => {
      const next = [...prev];
      const last = next.pop();
      if (last) next.unshift(last);
      return next;
    });
  };

  const fade = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0.001, y: 15 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.5, ease: EASE, delay: introDelay + delay },
        };

  return (
    <section
      ref={sectionRef}
      data-card-hand
      data-intro-delay={introDelay}
      aria-label={ariaLabel ?? [titleQuiet, title].filter(Boolean).join(" ")}
      className={cn(
        "relative overflow-x-clip border-b border-border pb-[var(--section-space)] pt-[clamp(7.5rem,11vw,9.5rem)] text-foreground",
        className
      )}
    >
      <div className="mx-auto grid w-[var(--container)] grid-cols-1 items-start gap-[clamp(3rem,5vw,4rem)] lg:grid-cols-[1fr_1.2fr] lg:gap-[clamp(1.5rem,3vw,3rem)]">
        {/* Left Column: Text & CTAs */}
        <div className="flex min-w-0 flex-col items-start lg:sticky lg:top-28">
          {availability && (
            <motion.div
              {...fade(0.1)}
              data-hero-pill
              className="mb-[clamp(1.25rem,2vw,1.75rem)] inline-flex max-w-full items-center gap-2 rounded-full border border-border bg-card/80 backdrop-blur-sm py-1.5 pl-2.5 pr-3 shadow-sm"
            >
              <div aria-hidden="true" className="relative size-2 shrink-0">
                <motion.div
                  animate={reduce ? undefined : { transform: ["scale(1)", "scale(2.4)"], opacity: [0.45, 0] }}
                  transition={{ duration: 2.2, ease: [0, 0, 0.2, 1], repeat: Infinity }}
                  className="absolute inset-0 rounded-full bg-accent"
                />
                <div className="absolute inset-0 rounded-full bg-accent" />
              </div>
              <p className="truncate text-[length:var(--text-label)] font-semibold leading-[1.12]">{availability}</p>
            </motion.div>
          )}

          {/* Headline Line by Line */}
          <LaunchfolioTwoTone
            as="h1"
            quiet={titleQuiet}
            strong={title}
            onLoad
            delay={introDelay + 0.15}
            className="max-w-[12em] text-[length:var(--text-h1)] leading-[0.95]"
          />

          {(descriptionLead || description) && (
            <motion.div
              initial={reduce ? false : { opacity: 0.001, filter: "blur(5px)", y: 10 }}
              animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
              transition={{ duration: 0.6, ease: EASE, delay: introDelay + 0.35 }}
              className="mt-[clamp(1.25rem,2.4vw,2rem)] max-w-[28rem] text-[length:var(--text-body-lg)] leading-[1.4] text-muted-foreground [overflow-wrap:anywhere]"
            >
              {descriptionLead && <p className="inline font-semibold text-foreground">{descriptionLead}</p>}
              {descriptionLead && description && " "}
              {description && <p className="inline">{description}</p>}
            </motion.div>
          )}

          {/* Hero View Switcher Tab (Website Engine vs Project Stack) */}
          <motion.div {...fade(0.4)} className="mt-5 flex items-center gap-2 rounded-full border border-border bg-card/80 p-1 shadow-sm">
            <button
              type="button"
              onClick={() => setRightMode("engine")}
              className={cn(
                "flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[0.75rem] font-bold transition-all",
                rightMode === "engine"
                  ? "bg-accent text-accent-foreground shadow-md"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Sparkles className="size-3.5" />
              <span>Website Engine (Interactive 3D)</span>
            </button>
            <button
              type="button"
              onClick={() => setRightMode("stack")}
              className={cn(
                "flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[0.75rem] font-bold transition-all",
                rightMode === "stack"
                  ? "bg-accent text-accent-foreground shadow-md"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Layers className="size-3.5" />
              <span>Project Stack</span>
            </button>
          </motion.div>

          {(primaryButton || secondaryButton) && (
            <motion.div {...fade(0.5)} className="mt-[clamp(1.75rem,3vw,2.25rem)] flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              {primaryButton && (
                <a href={primaryButton.href} data-hero-button className={cn("btn-primary group w-full sm:w-auto", primaryButton.avatarSrc && "pl-2.5")}>
                  {primaryButton.avatarSrc && (
                    <div className="flex shrink-0 items-center">
                      <Media src={primaryButton.avatarSrc} alt="" decoding="async" className="relative z-[1] size-6 shrink-0 rounded-full object-cover" />
                    </div>
                  )}
                  <span>{primaryButton.text}</span>
                </a>
              )}
              {secondaryButton && (
                <a href={secondaryButton.href} className="btn-secondary w-full sm:w-auto">
                  {secondaryButton.text}
                </a>
              )}
            </motion.div>
          )}
        </div>

        {/* Right Column: Signature Interactive Experience "The Website Engine" */}
        <div className="flex w-full min-w-0 flex-col items-center">
          {rightMode === "engine" ? (
            <WebsiteEngine className="w-full" />
          ) : (
            <div
              ref={containerRef}
              onPointerMove={handlePointerMove}
              onPointerLeave={handlePointerLeave}
              className="relative mx-auto flex aspect-[4/3] w-full max-w-[32rem] flex-col items-center justify-center lg:max-w-none select-none py-6"
            >
              {/* Card Stack Container */}
              <motion.div
                style={
                  reduce
                    ? undefined
                    : {
                        rotateX: mousePos.y,
                        rotateY: mousePos.x,
                        perspective: 1000,
                      }
                }
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
                className="relative aspect-[4/3] w-[88%] sm:w-[82%] max-w-[28rem]"
              >
                <AnimatePresence mode="popLayout">
                  {cards.map((card, index) => {
                    const pose = STACK_POSES[index] || STACK_POSES[STACK_POSES.length - 1];
                    const isHoveredCard = activeHoverId === card.id;
                    const isTop = index === 0;

                    return (
                      <motion.div
                        key={card.id}
                        layout={!reduce}
                        initial={reduce ? false : { opacity: 0, scale: 0.8, y: 100 }}
                        animate={{
                          opacity: 1,
                          scale: isHoveredCard ? pose.scale * 1.05 : pose.scale,
                          x: pose.x,
                          y: isHoveredCard ? pose.y - 14 : pose.y,
                          rotate: isHoveredCard ? 0 : pose.rotate,
                          zIndex: isHoveredCard ? 40 : pose.zIndex,
                        }}
                        exit={{ opacity: 0, scale: 0.7, y: -80, rotate: -15 }}
                        transition={{
                          type: "spring",
                          stiffness: 300,
                          damping: 24,
                        }}
                        drag={isTop ? "x" : false}
                        dragConstraints={{ left: -100, right: 100 }}
                        dragElastic={0.2}
                        onDragEnd={(_, info) => {
                          if (Math.abs(info.offset.x) > 60) {
                            cycleNext();
                          }
                        }}
                        onHoverStart={() => setActiveHoverId(card.id)}
                        onHoverEnd={() => setActiveHoverId(null)}
                        tabIndex={0}
                        onFocus={() => setActiveHoverId(card.id)}
                        onBlur={() => setActiveHoverId(null)}
                        aria-label={`Project card: ${card.alt ?? "Featured Project"}`}
                        className={cn(
                          "absolute inset-0 aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-image)] border border-border bg-card p-1.5 shadow-[0_20px_45px_-15px_rgba(0,0,0,0.4)] cursor-grab active:cursor-grabbing focus:outline-none focus:ring-2 focus:ring-accent transition-shadow duration-300",
                          isTop && "shadow-[0_25px_60px_-15px_rgba(46,91,255,0.25)] border-accent/40"
                        )}
                      >
                        <div className="relative size-full overflow-hidden rounded-[calc(var(--radius-image)-0.25rem)] bg-card/60">
                          <Media
                            src={card.src}
                            alt={card.alt ?? ""}
                            loading="eager"
                            decoding="async"
                            className="size-full aspect-[4/3] object-contain"
                          />

                          <div
                            className={cn(
                              "absolute inset-x-0 bottom-0 bg-gradient-to-t from-background/95 via-background/70 to-transparent p-3 text-left transition-opacity duration-300 flex items-center justify-between",
                              isTop || isHoveredCard ? "opacity-100" : "opacity-0"
                            )}
                          >
                            <div className="truncate pr-2">
                              <p className="truncate text-[length:var(--text-label)] font-bold text-foreground">
                                {card.alt?.split(" interface")[0] ?? "Featured Project"}
                              </p>
                              <p className="text-[0.68rem] text-accent font-semibold tracking-wide uppercase">
                                {isTop ? "Active Project (Drag or Click)" : "In Stack"}
                              </p>
                            </div>
                            <a
                              href="#work"
                              tabIndex={-1}
                              className="flex size-7 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-md hover:scale-105 transition-transform"
                            >
                              <Maximize2 className="size-3.5" />
                            </a>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </motion.div>

              <div className="mt-6 flex items-center gap-3 text-muted-foreground z-50">
                <button
                  type="button"
                  onClick={cyclePrev}
                  aria-label="Previous project card"
                  className="flex size-9 items-center justify-center rounded-full border border-border bg-card/80 text-foreground transition-all hover:border-accent hover:text-accent hover:scale-105 shadow-sm"
                >
                  <ChevronLeft className="size-5" />
                </button>

                <span className="inline-flex items-center gap-1.5 text-[0.72rem] font-semibold text-muted-foreground uppercase tracking-wider px-2">
                  <MoveHorizontal className="size-3.5 text-accent animate-pulse" />
                  Swipe / Drag Stack
                </span>

                <button
                  type="button"
                  onClick={cycleNext}
                  aria-label="Next project card"
                  className="flex size-9 items-center justify-center rounded-full border border-border bg-card/80 text-foreground transition-all hover:border-accent hover:text-accent hover:scale-105 shadow-sm"
                >
                  <ChevronRight className="size-5" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}


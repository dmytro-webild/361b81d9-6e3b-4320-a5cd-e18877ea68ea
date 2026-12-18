import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { ArrowUpRight, Maximize2, X, ChevronLeft, ChevronRight, BookOpen, ChevronDown, CheckCircle2 } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import LaunchfolioTwoTone from "@/components/kit/LaunchfolioTwoTone";
import Media from "@/components/kit/Media";
import { lfSlide } from "@/components/kit/launchfolioReveal";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type CaseStudy = {
  problem: string;
  designChoices: string;
  visitorCapabilities: string;
  keyFeature: string;
};

export type GalleryItem = {
  id: string;
  title: string;
  category: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  href: string;
  isDemo?: boolean;
  caseStudy?: CaseStudy;
};

type GalleryCardHandGridProps = {
  titleQuiet?: string;
  title?: string;
  items?: GalleryItem[];
  viewAll?: { text: string; href: string };
  ariaLabel?: string;
  className?: string;
};

const defaultItems: GalleryItem[] = [
  {
    id: "revora-ai",
    title: "Revora AI",
    category: "Booking & Customer Management OS",
    description: "Automated booking and customer intake platform engineered specifically for local service providers.",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NIHIJ4rRnY7IEdeBlDBgPR8Y95/uploaded-1797575025880-fdoypwmc.png",
    imageAlt: "Revora AI Booking OS interface showing automated scheduling and customer management",
    href: "https://www.revoraautomations.com",
    isDemo: false,
    caseStudy: {
      problem: "Service businesses lose revenue and client trust when appointment booking requires manual back-and-forth phone calls or delayed email responses.",
      designChoices: "Dark-mode high-contrast interface built with focused typography, instant time-slot selection, clear service pricing, and zero-friction client onboarding.",
      visitorCapabilities: "Visitors can select service packages, check real-time availability, schedule appointments, submit intake forms, and receive automated SMS/email confirmations.",
      keyFeature: "Automated booking engine synchronizes schedule availability, manages customer intake forms, and eliminates scheduling friction completely."
    }
  },
  {
    id: "hustle-field-guide",
    title: "Hustle Field Guide",
    category: "Searchable Business Resource & Catalog",
    description: "Comprehensive digital catalog featuring 1,000+ cataloged business ideas with cost and time breakdown tools.",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NIHIJ4rRnY7IEdeBlDBgPR8Y95/uploaded-1797581208893-g57gndm0.png",
    imageAlt: "Hustle Field Guide Atlas Edition cream interface showing catalog of side hustle ideas",
    href: "https://www.hustlefieldguide.com",
    isDemo: false,
    caseStudy: {
      problem: "Aspiring business owners get overwhelmed searching for vetted business ideas without realistic startup cost estimates or execution steps.",
      designChoices: "Warm cream editorial layout inspired by classic field guides, optimized for fast filtering, clear metric callouts, and step-by-step checklists.",
      visitorCapabilities: "Visitors can filter 1,000+ business ideas by startup budget, weekly time commitment, and difficulty level, and download actionable launch checklists.",
      keyFeature: "Side-by-side comparison engine enables users to instantly filter and evaluate business ideas by initial budget and required weekly hours."
    }
  },
  {
    id: "retail-ecommerce",
    title: "Retail & E-Commerce",
    category: "Storefront & Catalog Template",
    description: "Modern online storefront layout featuring product collections, shopping cart experience, and structured checkout workflow.",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NIHIJ4rRnY7IEdeBlDBgPR8Y95/uploaded-1797575055632-linf96zs.png",
    imageAlt: "Retail and E-Commerce demonstration template storefront interface",
    href: "https://client-demo-03-retail-and-e-commerce-wi8t0z.freebuff.site",
    isDemo: true
  },
  {
    id: "events-rentals",
    title: "Events & Rentals",
    category: "Venue & Equipment Rental Template",
    description: "Event venue showcase and rental presentation template designed for space providers and equipment coordinators.",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NIHIJ4rRnY7IEdeBlDBgPR8Y95/uploaded-1797575066565-bwpt7e1c.png",
    imageAlt: "Events and Rentals demonstration template venue booking interface",
    href: "https://client-demo-06-events-and-rentals-5diddc.freebuff.site",
    isDemo: true
  },
  {
    id: "food-hospitality",
    title: "Food & Hospitality",
    category: "Restaurant & Dining Web Template",
    description: "Hospitality web layout featuring interactive digital menus, location details, and online reservation inquiries.",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NIHIJ4rRnY7IEdeBlDBgPR8Y95/uploaded-1797575077308-sg5efxw1.png",
    imageAlt: "Food and Hospitality demonstration template digital menu interface",
    href: "https://client-demo-04-food-and-hospitality-r4gkyk.freebuff.site",
    isDemo: true
  }
];

export default function GalleryCardHandGrid({
  titleQuiet = "Portfolio",
  title = "Featured Projects & Demonstration Templates",
  items = defaultItems,
  viewAll,
  ariaLabel,
  className,
}: GalleryCardHandGridProps) {
  const reduce = useReducedMotion();
  const [expandedCaseStudyId, setExpandedCaseStudyId] = useState<string | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const lightboxRef = useRef<HTMLDivElement>(null);

  // Keyboard controls for Lightbox
  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) => (prev !== null ? (prev - 1 + items.length) % items.length : null));
      }
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) => (prev !== null ? (prev + 1) % items.length : null));
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, items.length]);

  const primaryProjects = items.filter((item) => !item.isDemo);
  const demoProjects = items.filter((item) => item.isDemo);

  return (
    <section
      id="work"
      aria-label={ariaLabel ?? [titleQuiet, title].filter(Boolean).join(" ")}
      className={cn("relative border-b border-border py-[var(--section-space)] text-foreground", className)}
    >
      <div className="mx-auto w-[var(--container)]">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <LaunchfolioTwoTone
              quiet={titleQuiet}
              strong={title}
              className="max-w-[18em] text-[length:var(--text-h2)] leading-[1] tracking-[var(--heading-tracking)]"
            />
            <p className="mt-3 max-w-[32rem] text-[length:var(--text-small)] text-muted-foreground">
              Production web applications and demonstration site templates built for client performance and lead generation.
            </p>
          </div>

          {viewAll && (
            <a href={viewAll.href} className="btn-secondary text-[length:var(--text-small)] shrink-0">
              {viewAll.text}
              <ArrowUpRight className="size-4 shrink-0" strokeWidth={1.75} />
            </a>
          )}
        </div>

        {/* TOP TIER: Primary Projects (Revora AI & Hustle Field Guide) - Largest Cards */}
        <div className="mt-[clamp(2rem,4vw,3rem)] grid grid-cols-1 gap-[clamp(1.5rem,3vw,2.5rem)] lg:grid-cols-2">
          {primaryProjects.map((item) => {
            const isExpanded = expandedCaseStudyId === item.id;
            const globalIndex = items.findIndex((i) => i.id === item.id);

            return (
              <motion.article
                key={item.id}
                {...lfSlide(globalIndex, reduce)}
                className="kit-card flex flex-col justify-between p-[clamp(1.25rem,2vw,1.75rem)]"
              >
                <div>
                  {/* Outside Badge */}
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-[length:var(--text-label)] font-semibold text-accent">
                      <span className="size-1.5 rounded-full bg-accent" />
                      Featured Production Project
                    </span>
                    <span className="text-[length:var(--text-label)] font-medium text-muted-foreground">
                      {item.category}
                    </span>
                  </div>

                  {/* 4:3 Aspect Ratio Screenshot Container with object-fit: contain */}
                  <div
                    onClick={() => setLightboxIndex(globalIndex)}
                    className="group relative aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-image)] border border-border bg-card p-1 transition-all duration-300 hover:border-accent/40 cursor-pointer"
                  >
                    <Media
                      src={item.imageSrc}
                      alt={item.imageAlt}
                      loading="eager"
                      decoding="async"
                      className="size-full aspect-[4/3] object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                    <div className="absolute inset-0 bg-background/0 transition-colors duration-300 group-hover:bg-background/20 flex items-center justify-center opacity-0 group-hover:opacity-100">
                      <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background/90 backdrop-blur-md px-3.5 py-1.5 text-[length:var(--text-label)] font-bold text-foreground shadow-lg">
                        <Maximize2 className="size-3.5" />
                        View Full Screenshot
                      </span>
                    </div>
                  </div>

                  {/* Title & Description */}
                  <div className="mt-4">
                    <h3 className="text-[length:var(--text-h3)] font-semibold leading-[1.2] text-foreground">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[length:var(--text-small)] leading-[1.55] text-muted-foreground">
                      {item.description}
                    </p>
                  </div>

                  {/* Expandable Case Study Drawer */}
                  {item.caseStudy && (
                    <div className="mt-4 border-t border-border pt-3">
                      <button
                        type="button"
                        onClick={() => setExpandedCaseStudyId(isExpanded ? null : item.id)}
                        className="flex w-full items-center justify-between text-left text-[length:var(--text-small)] font-semibold text-accent transition-colors hover:text-accent/80"
                      >
                        <span className="inline-flex items-center gap-2">
                          <BookOpen className="size-4" />
                          {isExpanded ? "Hide Case Study" : "Expand Case Study"}
                        </span>
                        <ChevronDown className={cn("size-4 transition-transform duration-300", isExpanded && "rotate-180")} />
                      </button>

                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
                            className="overflow-hidden"
                          >
                            <div className="mt-3 flex flex-col gap-3.5 rounded-lg border border-border bg-background/60 p-4 text-[length:var(--text-small)]">
                              <div>
                                <h4 className="font-semibold text-foreground flex items-center gap-1.5 text-[length:var(--text-label)] uppercase tracking-wider text-muted-foreground">
                                  Customer Problem
                                </h4>
                                <p className="mt-1 text-muted-foreground leading-[1.5]">{item.caseStudy.problem}</p>
                              </div>

                              <div>
                                <h4 className="font-semibold text-foreground flex items-center gap-1.5 text-[length:var(--text-label)] uppercase tracking-wider text-muted-foreground">
                                  Design Choices
                                </h4>
                                <p className="mt-1 text-muted-foreground leading-[1.5]">{item.caseStudy.designChoices}</p>
                              </div>

                              <div>
                                <h4 className="font-semibold text-foreground flex items-center gap-1.5 text-[length:var(--text-label)] uppercase tracking-wider text-muted-foreground">
                                  What Visitors Can Do
                                </h4>
                                <p className="mt-1 text-muted-foreground leading-[1.5]">{item.caseStudy.visitorCapabilities}</p>
                              </div>

                              <div className="border-t border-border/70 pt-2.5">
                                <div className="flex items-start gap-2 text-foreground font-medium">
                                  <CheckCircle2 className="size-4 shrink-0 text-accent mt-0.5" />
                                  <span>{item.caseStudy.keyFeature}</span>
                                </div>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  )}
                </div>

                {/* Card Footer Actions */}
                <div className="mt-6 flex items-center justify-between gap-3 border-t border-border pt-4">
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(globalIndex)}
                    className="inline-flex items-center gap-1.5 text-[length:var(--text-label)] font-semibold text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <Maximize2 className="size-3.5" />
                    Full Size Screenshot
                  </button>

                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary text-[length:var(--text-label)] inline-flex items-center gap-1.5 py-1.5 px-3.5"
                  >
                    <span>Visit Site</span>
                    <ArrowUpRight className="size-3.5" strokeWidth={2} />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* BOTTOM TIER: Demonstration Templates (3 Columns) */}
        <div className="mt-[clamp(2.5rem,4vw,3.5rem)] flex flex-col gap-4">
          <div className="border-t border-border pt-6">
            <h3 className="text-[length:var(--text-h3)] font-medium leading-[1.2] text-foreground">
              Demonstration Templates
            </h3>
            <p className="mt-1 text-[length:var(--text-small)] text-muted-foreground">
              Ready-to-adapt industry demonstration layouts built for client customization.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-[clamp(1rem,1.5vw,1.5rem)] md:grid-cols-3">
            {demoProjects.map((item) => {
              const globalIndex = items.findIndex((i) => i.id === item.id);

              return (
                <motion.article
                  key={item.id}
                  {...lfSlide(globalIndex, reduce)}
                  className="kit-card flex flex-col justify-between p-[clamp(1.001rem,1.5vw,1.25rem)]"
                >
                  <div>
                    {/* Outside Badge */}
                    <div className="mb-2.5 flex items-center justify-between">
                      <span className="inline-flex items-center gap-1 rounded-full border border-border bg-secondary/80 px-2.5 py-0.5 text-[0.7rem] font-bold text-accent">
                        Demonstration Template
                      </span>
                      <span className="text-[0.7rem] font-medium text-muted-foreground truncate max-w-[10rem]">
                        {item.category.split(" ")[0]}
                      </span>
                    </div>

                    {/* 4:3 Aspect Ratio Screenshot Container */}
                    <div
                      onClick={() => setLightboxIndex(globalIndex)}
                      className="group relative aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-image)] border border-border bg-card p-1 transition-all duration-300 hover:border-accent/40 cursor-pointer"
                    >
                      <Media
                        src={item.imageSrc}
                        alt={item.imageAlt}
                        loading="lazy"
                        decoding="async"
                        className="size-full aspect-[4/3] object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      <div className="absolute inset-0 bg-background/0 transition-colors duration-300 group-hover:bg-background/20 flex items-center justify-center opacity-0 group-hover:opacity-100">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background/90 backdrop-blur-md px-3 py-1 text-[0.7rem] font-bold text-foreground">
                          <Maximize2 className="size-3" />
                          View
                        </span>
                      </div>
                    </div>

                    {/* Title & Description */}
                    <div className="mt-3">
                      <h4 className="text-[length:var(--text-body-lg)] font-semibold leading-[1.25] text-foreground">
                        {item.title}
                      </h4>
                      <p className="mt-1.5 text-[length:var(--text-small)] leading-[1.5] text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-border pt-3">
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(globalIndex)}
                      className="text-[length:var(--text-label)] font-medium text-muted-foreground hover:text-foreground transition-colors"
                    >
                      Screenshot
                    </button>

                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary text-[length:var(--text-label)] py-1 px-3 inline-flex items-center gap-1"
                    >
                      <span>Visit Site</span>
                      <ArrowUpRight className="size-3" />
                    </a>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>

      {/* FULL-SIZE SCREENSHOT LIGHTBOX MODAL WITH KEYBOARD & CLOSE BUTTON */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 backdrop-blur-md p-4 sm:p-6"
            onClick={() => setLightboxIndex(null)}
          >
            <div
              ref={lightboxRef}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[90vh] max-w-[90vw] flex-col items-center justify-center rounded-[var(--radius-card)] border border-border bg-card p-4 shadow-2xl"
            >
              {/* Header bar */}
              <div className="mb-3 flex w-full items-center justify-between border-b border-border pb-3">
                <div className="flex items-center gap-3">
                  <h3 className="text-[length:var(--text-body-lg)] font-bold text-foreground">
                    {items[lightboxIndex].title}
                  </h3>
                  {items[lightboxIndex].isDemo && (
                    <span className="rounded-full bg-accent/20 px-2.5 py-0.5 text-[0.7rem] font-bold text-accent">
                      Demonstration Template
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={items[lightboxIndex].href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary text-[length:var(--text-label)] py-1 px-3 inline-flex items-center gap-1"
                  >
                    <span>Visit Site</span>
                    <ArrowUpRight className="size-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(null)}
                    aria-label="Close screenshot modal"
                    className="flex size-9 items-center justify-center rounded-full bg-secondary text-foreground hover:bg-border transition-colors"
                  >
                    <X className="size-5" />
                  </button>
                </div>
              </div>

              {/* Full Screenshot Viewport */}
              <div className="relative aspect-[4/3] w-full max-w-[54rem] max-h-[70vh] overflow-hidden rounded-[var(--radius-image)] border border-border bg-black/50">
                <Media
                  src={items[lightboxIndex].imageSrc}
                  alt={items[lightboxIndex].imageAlt}
                  loading="eager"
                  className="size-full aspect-[4/3] object-contain"
                />

                {/* Left/Right Navigation buttons inside lightbox */}
                <button
                  type="button"
                  aria-label="Previous image"
                  onClick={() => setLightboxIndex((prev) => (prev !== null ? (prev - 1 + items.length) % items.length : null))}
                  className="absolute left-3 top-1/2 -translate-y-1/2 flex size-10 items-center justify-center rounded-full bg-background/80 text-foreground border border-border hover:bg-background transition-colors"
                >
                  <ChevronLeft className="size-6" />
                </button>
                <button
                  type="button"
                  aria-label="Next image"
                  onClick={() => setLightboxIndex((prev) => (prev !== null ? (prev + 1) % items.length : null))}
                  className="absolute right-3 top-1/2 -translate-y-1/2 flex size-10 items-center justify-center rounded-full bg-background/80 text-foreground border border-border hover:bg-background transition-colors"
                >
                  <ChevronRight className="size-6" />
                </button>
              </div>

              {/* Footer info in lightbox */}
              <div className="mt-3 flex w-full items-center justify-between text-[length:var(--text-small)] text-muted-foreground">
                <p>{items[lightboxIndex].imageAlt}</p>
                <p className="font-mono text-[length:var(--text-label)]">
                  {lightboxIndex + 1} / {items.length} (Use ← → keys or Esc to close)
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

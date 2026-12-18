import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import LaunchfolioTwoTone from "@/components/kit/LaunchfolioTwoTone";
import { lfSlide } from "@/components/kit/launchfolioReveal";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type FaqItem = {
  title: string;
  description: string;
};

type Booking = {
  titleQuiet?: string;
  title: string;
  description?: string;
  imageSrc: string;
  imageAlt?: string;
  cta: { text: string; href: string };
};

type FaqStickyBookingProps = {
  titleQuiet?: string;
  title: string;
  items: FaqItem[];
  booking: Booking;
  ariaLabel?: string;
  className?: string;
};

const pad = (value: number) => String(value).padStart(2, "0");

const FaqStickyBooking = ({ titleQuiet, title, items, booking, ariaLabel, className }: FaqStickyBookingProps) => {
  const uid = useId();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section aria-label={ariaLabel ?? title} className={cn("relative border-b border-border py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto grid w-[var(--container)] grid-cols-1 gap-x-[clamp(1.5rem,3vw,2rem)] gap-y-[clamp(2.5rem,5vw,3.5rem)] lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <div className="min-w-0">
          <LaunchfolioTwoTone quiet={titleQuiet} strong={title} className="min-w-0 max-w-[12em] text-[length:var(--text-h2)] leading-[1] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)]" />
          <ul className="mt-[clamp(2.5rem,5vw,4rem)] flex flex-col gap-[clamp(0.75rem,1.2vw,1rem)]">
            {items.map((item, index) => {
              const isOpen = open === index;
              return (
                <motion.li
                  key={`${index}-${item.title}`}
                  layout={reduce ? false : "position"}
                  {...lfSlide(index, reduce)}
                  transition={{ ...lfSlide(index, reduce).transition, layout: { type: "spring", duration: 0.4, bounce: 0 } }}
                  className="kit-card overflow-hidden rounded-[calc(var(--radius-card)*0.75)]"
                >
                  <h3>
                    <button
                      type="button"
                      id={`${uid}-q-${index}`}
                      aria-expanded={isOpen}
                      aria-controls={`${uid}-a-${index}`}
                      onClick={() => setOpen(isOpen ? null : index)}
                      className="flex w-full cursor-pointer items-start gap-[clamp(0.75rem,1.6vw,1.25rem)] px-[clamp(1rem,1.4vw,1.25rem)] py-[clamp(0.875rem,1.2vw,1rem)] text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
                    >
                      <div aria-hidden="true" className="shrink-0 pt-[0.15em] text-[length:var(--text-body)] leading-[1.4] text-muted-foreground tabular-nums">{pad(index + 1)}</div>
                      <div className="min-w-0 flex-1 text-[length:var(--text-body)] font-semibold leading-[1.4] tracking-[-0.02em] [overflow-wrap:anywhere]">{item.title}</div>
                      <svg aria-hidden="true" viewBox="0 0 12 12" className="mt-[0.35em] size-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M0 6h12" />
                        <motion.path d="M6 0v12" animate={{ scaleY: isOpen ? 0 : 1 }} style={{ originY: "50%" }} transition={{ type: "spring", duration: 0.4, bounce: 0 }} />
                      </svg>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`${uid}-a-${index}`}
                        role="region"
                        aria-labelledby={`${uid}-q-${index}`}
                        initial={reduce ? false : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={reduce ? undefined : { height: 0, opacity: 0 }}
                        transition={{ type: "spring", duration: 0.4, bounce: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-border px-[clamp(1rem,1.4vw,1.25rem)] pb-[clamp(1rem,1.4vw,1.25rem)] pt-[clamp(1rem,1.4vw,1.25rem)]">
                          <p className="max-w-[60ch] text-[length:var(--text-small)] leading-[1.6] text-muted-foreground [overflow-wrap:anywhere]">{item.description}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.li>
              );
            })}
          </ul>
        </div>
        <motion.aside
          initial={reduce ? false : { opacity: 0.001, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.4, 0, 0.2, 1] }}
          className="kit-card min-w-0 self-start p-[clamp(1.5rem,2.4vw,2rem)] lg:sticky lg:top-[6rem]"
        >
          <Media
            src={booking.imageSrc}
            alt={booking.imageAlt ?? ""}
            loading="lazy"
            decoding="async"
            className="size-16 rounded-full object-cover"
          />
          <LaunchfolioTwoTone as="h3" quiet={booking.titleQuiet} strong={booking.title} className="mt-[clamp(1.5rem,2.4vw,2rem)] text-[length:var(--text-h3)] leading-[1.15] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)]" />
          {booking.description && (
            <p className="mt-5 max-w-[34ch] text-[length:var(--text-small)] leading-[1.6] text-muted-foreground [overflow-wrap:anywhere]">{booking.description}</p>
          )}
          <a href={booking.cta.href} className="btn-primary mt-[clamp(1.5rem,2.4vw,2rem)]">
            <svg aria-hidden="true" viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="1.5" y="2.5" width="13" height="12" rx="2" />
              <path d="M1.5 6.5h13M5 1v3M11 1v3M5.5 10l2 2 3.5-3.5" />
            </svg>
            {booking.cta.text}
          </a>
        </motion.aside>
      </div>
    </section>
  );
};

export default FaqStickyBooking;

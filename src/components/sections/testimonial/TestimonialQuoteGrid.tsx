import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import LaunchfolioTwoTone from "@/components/kit/LaunchfolioTwoTone";
import { lfSlide } from "@/components/kit/launchfolioReveal";
import { UserCheck, ShieldCheck, Zap, DollarSign, Globe2, Wrench } from "lucide-react";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type PrincipleItem = {
  title: string;
  description: string;
  icon: "user" | "shield" | "zap" | "dollar" | "globe" | "wrench";
};

type TestimonialQuoteGridProps = {
  titleQuiet?: string;
  title?: string;
  proofLabel?: string;
  items?: PrincipleItem[];
  ariaLabel?: string;
  className?: string;
};

const defaultPrinciples: PrincipleItem[] = [
  {
    title: "Direct 1-on-1 Access",
    description: "You work directly with the developer building your site. No account managers, middle layers, or communication breakdowns.",
    icon: "user"
  },
  {
    title: "Small-Business Experience",
    description: "Informed by running Doorstep Detailing in Colorado, I understand scheduling, client acquisition, and daily business realities.",
    icon: "wrench"
  },
  {
    title: "Modern Frameworks & AI",
    description: "Leveraging React, TypeScript, and AI-assisted automation to build clean, high-performance websites with speed and precision.",
    icon: "zap"
  },
  {
    title: "Transparent Estimates",
    description: "Clear starting prices ($199 - $1,499) and free initial consultations. No surprise fees or long-term lock-in.",
    icon: "dollar"
  },
  {
    title: "Remote & Local Support",
    description: "Based in Denver, Colorado and working seamlessly with clients remotely nationwide.",
    icon: "globe"
  },
  {
    title: "Ongoing Peace of Mind",
    description: "Optional monthly maintenance plans ($29 - $59/mo) to handle software updates, security checks, and minor site fixes.",
    icon: "shield"
  }
];

const renderIcon = (type: PrincipleItem["icon"]) => {
  switch (type) {
    case "user": return <UserCheck className="size-5" strokeWidth={2} />;
    case "wrench": return <Wrench className="size-5" strokeWidth={2} />;
    case "zap": return <Zap className="size-5" strokeWidth={2} />;
    case "dollar": return <DollarSign className="size-5" strokeWidth={2} />;
    case "globe": return <Globe2 className="size-5" strokeWidth={2} />;
    case "shield": return <ShieldCheck className="size-5" strokeWidth={2} />;
    default: return <UserCheck className="size-5" strokeWidth={2} />;
  }
};

const TestimonialQuoteGrid = ({
  titleQuiet = "Core Principles",
  title = "Why Work With an Independent Developer",
  proofLabel = "Direct Collaboration",
  items = defaultPrinciples,
  ariaLabel,
  className,
}: TestimonialQuoteGridProps) => {
  const reduce = useReducedMotion();

  return (
    <section aria-label={ariaLabel ?? title} className={cn("relative border-b border-border py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto w-[var(--container)]">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
          <LaunchfolioTwoTone
            quiet={titleQuiet}
            strong={title}
            className="min-w-0 max-w-[16em] text-[length:var(--text-h2)] leading-[1] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)]"
          />
          {proofLabel && (
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-[length:var(--text-label)] font-semibold">
              <ShieldCheck className="size-4 text-accent" strokeWidth={2} />
              <span>{proofLabel}</span>
            </div>
          )}
        </div>
        <ul className="mt-[clamp(2.5rem,5vw,4rem)] grid grid-cols-1 gap-[clamp(1rem,1.5vw,1.25rem)] lg:grid-cols-2 xl:grid-cols-3">
          {items.map((item, index) => (
            <motion.li
              key={`${index}-${item.title}`}
              {...lfSlide(index % 6, reduce)}
              className="kit-card flex min-w-0 flex-col gap-4 p-[clamp(1.25rem,1.8vw,1.5rem)]"
            >
              <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-[inset_0_2px_4px_0_rgb(255_255_255_/_0.35)]">
                {renderIcon(item.icon)}
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="text-[length:var(--text-body-lg)] font-semibold leading-[1.3]">{item.title}</h3>
                <p className="text-[length:var(--text-small)] leading-[1.6] text-muted-foreground">{item.description}</p>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default TestimonialQuoteGrid;

import { motion, useReducedMotion } from "motion/react";
import { Check, ShieldCheck, ArrowRight } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import LaunchfolioTwoTone from "@/components/kit/LaunchfolioTwoTone";
import { lfSlide } from "@/components/kit/launchfolioReveal";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const EASE: [number, number, number, number] = [0.4, 0, 0.2, 1];

export type ServicePriceItem = {
  name: string;
  price: string;
  description: string;
  features?: string[];
  recommended?: boolean;
};

export type MaintenancePlanItem = {
  name: string;
  price: string;
  description: string;
  features: string[];
};

type PricingTiltedCardProps = {
  titleQuiet?: string;
  title?: string;
  noteLead?: string;
  note?: string;
  services?: ServicePriceItem[];
  maintenancePlans?: MaintenancePlanItem[];
  ariaLabel?: string;
  className?: string;
};

const defaultServices: ServicePriceItem[] = [
  {
    name: "Landing Pages",
    price: "$199",
    description: "High-conversion single page designed to present your offer clearly and generate inquiries."
  },
  {
    name: "Website Redesigns",
    price: "$299",
    description: "Modern overhaul of your current site to improve performance, mobile layout, and visual identity."
  },
  {
    name: "Business Websites",
    price: "$399",
    description: "Multi-page website establishing a polished digital presence for local businesses and services."
  },
  {
    name: "Professional Websites",
    price: "$699",
    description: "Comprehensive site with detailed service breakdowns, editorial layout, and conversion structure.",
    recommended: true
  },
  {
    name: "Booking Websites",
    price: "$899",
    description: "Integrated online scheduling and automated client booking workflows for service providers."
  },
  {
    name: "E-commerce",
    price: "$1,199",
    description: "Full online storefront with product catalog, cart experience, and secure payment processing."
  },
  {
    name: "Custom Web Applications",
    price: "$1,499",
    description: "Tailored web tools, dashboards, and automated workflows engineered for your business operations."
  }
];

const defaultMaintenance: MaintenancePlanItem[] = [
  {
    name: "Essential Maintenance",
    price: "$29",
    description: "Basic checks and minor fixes.",
    features: [
      "Regular site availability checks",
      "Minor content & layout fixes",
      "Basic security scanning",
      "Monthly status summary"
    ]
  },
  {
    name: "Professional Maintenance",
    price: "$59",
    description: "Updates and proactive maintenance.",
    features: [
      "Priority update requests",
      "Framework & dependency updates",
      "Performance optimization",
      "Backup & uptime monitoring"
    ]
  }
];

const PricingTiltedCard = ({
  titleQuiet = "Transparent Investment",
  title = "Services & Starting Estimates",
  noteLead = "All prices are starting estimates.",
  note = "Final project cost is subject to scope. Free initial consultations and estimates for all projects.",
  services = defaultServices,
  maintenancePlans = defaultMaintenance,
  ariaLabel,
  className,
}: PricingTiltedCardProps) => {
  const reduce = useReducedMotion();

  const reveal = (delay = 0) => ({
    initial: reduce ? false : { opacity: 0.001, filter: "blur(5px)", y: 10 },
    whileInView: { opacity: 1, filter: "blur(0px)", y: 0 },
    viewport: { once: true, amount: 0.3 },
    transition: { duration: 0.8, delay, ease: EASE },
  });

  return (
    <section
      id="pricing"
      aria-label={ariaLabel ?? [titleQuiet, title].filter(Boolean).join(" ")}
      className={cn("relative border-b border-border py-[var(--section-space)] text-foreground", className)}
    >
      <div className="mx-auto w-[var(--container)]">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <LaunchfolioTwoTone
            quiet={titleQuiet}
            strong={title}
            className="min-w-0 max-w-[16em] text-[length:var(--text-h2)] leading-[1] tracking-[var(--heading-tracking)] [font-weight:var(--heading-weight)]"
          />
          {(noteLead || note) && (
            <motion.p {...reveal(0.2)} className="max-w-[24em] text-[length:var(--text-body-lg)] leading-[1.4] text-muted-foreground lg:shrink-0 lg:pb-[0.3em]">
              {noteLead && <strong className="block font-semibold text-foreground">{noteLead}</strong>}
              {note}
            </motion.p>
          )}
        </div>

        {/* Services & Starting Prices Grid */}
        <div className="mt-[clamp(2.5rem,5vw,4rem)] grid grid-cols-1 gap-[clamp(1rem,1.5vw,1.25rem)] sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {services.map((item, index) => (
            <motion.div
              key={`${index}-${item.name}`}
              {...lfSlide(index % 6, reduce)}
              className={cn(
                "kit-card flex min-w-0 flex-col justify-between p-[clamp(1.25rem,2vw,1.5rem)]",
                item.recommended && "border-accent/50 bg-secondary/30"
              )}
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-[length:var(--text-body-lg)] font-semibold leading-[1.2]">{item.name}</h3>
                  {item.recommended && (
                    <span className="shrink-0 rounded-full bg-accent/15 px-2.5 py-0.5 text-[0.7rem] font-bold text-accent">
                      Recommended
                    </span>
                  )}
                </div>
                <p className="mt-3 text-[length:var(--text-small)] leading-[1.5] text-muted-foreground">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-border flex items-baseline justify-between">
                <span className="text-[length:var(--text-label)] text-muted-foreground font-medium">Starting at</span>
                <span className="text-[length:calc(var(--text-h3)*1.1)] font-bold tracking-tight text-foreground">{item.price}</span>
              </div>
            </motion.div>
          ))}

          {/* Consultation Card */}
          <motion.div
            {...lfSlide(services.length % 6, reduce)}
            className="kit-card flex min-w-0 flex-col justify-between bg-deep p-[clamp(1.25rem,2vw,1.5rem)] text-deep-foreground"
          >
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-card px-2.5 py-1 text-[length:var(--text-label)] font-semibold text-card-foreground">
                <ShieldCheck className="size-3.5" strokeWidth={2} />
                No Obligation
              </span>
              <h3 className="mt-3 text-[length:var(--text-body-lg)] font-medium leading-[1.2] text-foreground">Custom Estimate</h3>
              <p className="mt-2 text-[length:var(--text-small)] leading-[1.5] opacity-80">
                Have a unique project or need tailored functionality? Get a free initial consultation and custom quote.
              </p>
            </div>
            <a
              href="#contact-booking-card"
              className="mt-6 inline-flex items-center justify-between font-semibold text-[length:var(--text-small)] text-foreground hover:underline"
            >
              <span>Get Free Estimate</span>
              <ArrowRight className="size-4" />
            </a>
          </motion.div>
        </div>

        {/* Optional Monthly Maintenance Plans */}
        <div className="mt-[clamp(3rem,6vw,5rem)] flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <h3 className="text-[length:var(--text-h3)] font-medium leading-[1.2]">Optional Monthly Maintenance</h3>
            <p className="text-[length:var(--text-small)] text-muted-foreground">
              Keep your website secure, updated, and performing reliably month after month.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-[clamp(1rem,2vw,1.5rem)] md:grid-cols-2">
            {maintenancePlans.map((plan, index) => (
              <motion.div
                key={`${index}-${plan.name}`}
                {...lfSlide(index, reduce)}
                className="kit-card flex flex-col justify-between p-[clamp(1.5rem,2.5vw,2rem)]"
              >
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="text-[length:var(--text-h3)] font-semibold leading-[1.2]">{plan.name}</h4>
                    <div className="flex items-baseline gap-1">
                      <span className="text-[length:calc(var(--text-h3)*1.2)] font-bold">{plan.price}</span>
                      <span className="text-[length:var(--text-label)] text-muted-foreground">/ month</span>
                    </div>
                  </div>
                  <p className="mt-2 text-[length:var(--text-small)] text-muted-foreground font-medium">
                    {plan.description}
                  </p>

                  <ul className="mt-6 flex flex-col gap-2.5">
                    {plan.features.map((feature, fIndex) => (
                      <li key={fIndex} className="flex items-center gap-2.5 text-[length:var(--text-small)] text-muted-foreground">
                        <Check className="size-4 shrink-0 text-foreground" strokeWidth={2.25} />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-4 border-t border-border">
                  <a href="#contact-booking-card" className="btn-secondary w-full">
                    Select {plan.name.split(" ")[0]} Plan
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingTiltedCard;

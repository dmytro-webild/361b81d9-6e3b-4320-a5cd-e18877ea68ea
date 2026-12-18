import { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { Check, ShieldCheck, ArrowRight, Calculator, Sparkles } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import LaunchfolioTwoTone from "@/components/kit/LaunchfolioTwoTone";
import { lfSlide } from "@/components/kit/launchfolioReveal";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const EASE: [number, number, number, number] = [0.4, 0, 0.2, 1];

export type ServicePriceItem = {
  name: string;
  price: string;
  amount?: number;
  description: string;
  features?: string[];
  recommended?: boolean;
};

export type MaintenancePlanItem = {
  name: string;
  price: string;
  amount?: number;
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
    amount: 199,
    description: "High-conversion single page designed to present your offer clearly and generate inquiries."
  },
  {
    name: "Website Redesigns",
    price: "$299",
    amount: 299,
    description: "Modern overhaul of your current site to improve performance, mobile layout, and visual identity."
  },
  {
    name: "Business Websites",
    price: "$399",
    amount: 399,
    description: "Multi-page website establishing a polished digital presence for local businesses and services."
  },
  {
    name: "Professional Websites",
    price: "$699",
    amount: 699,
    description: "Comprehensive site with detailed service breakdowns, editorial layout, and conversion structure.",
    recommended: true
  },
  {
    name: "Booking Websites",
    price: "$899",
    amount: 899,
    description: "Integrated online scheduling and automated client booking workflows for service providers."
  },
  {
    name: "E-commerce",
    price: "$1,199",
    amount: 1199,
    description: "Full online storefront with product catalog, cart experience, and secure payment processing."
  },
  {
    name: "Custom Web Applications",
    price: "$1,499",
    amount: 1499,
    description: "Tailored web tools, dashboards, and automated workflows engineered for your business operations."
  }
];

const defaultMaintenance: MaintenancePlanItem[] = [
  {
    name: "Essential Maintenance",
    price: "$29",
    amount: 29,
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
    amount: 59,
    description: "Updates and proactive maintenance.",
    features: [
      "Priority update requests",
      "Framework & dependency updates",
      "Performance optimization",
      "Backup & uptime monitoring"
    ]
  }
];

const ADDONS = [
  { id: "express", name: "Express Turnaround (Priority Queue)", price: 150 },
  { id: "branding", name: "Custom Logo & Visual Identity Assets", price: 250 },
  { id: "automation", name: "AI & Automated Workflow Integration", price: 350 },
];

export default function PricingTiltedCard({
  titleQuiet = "Transparent Investment",
  title = "Services & Starting Estimates",
  noteLead = "All prices are starting estimates.",
  note = "Final project cost is subject to scope. Free initial consultations and estimates for all projects.",
  services = defaultServices,
  maintenancePlans = defaultMaintenance,
  ariaLabel,
  className,
}: PricingTiltedCardProps) {
  const reduce = useReducedMotion();

  // Estimator state
  const [selectedServiceIndex, setSelectedServiceIndex] = useState<number>(3); // Default to Professional Websites
  const [selectedMaintenance, setSelectedMaintenance] = useState<number | null>(0); // Default to Essential ($29)
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);

  // Sync with WebsiteEngine transfers
  useEffect(() => {
    const handleEngineEstimate = (e: Event) => {
      const detail = (e as CustomEvent).detail;
      if (detail && typeof detail.serviceIndex === "number") {
        if (detail.serviceIndex >= 0 && detail.serviceIndex < services.length) {
          setSelectedServiceIndex(detail.serviceIndex);
        }
      }
    };
    window.addEventListener("apply-engine-estimate", handleEngineEstimate);
    return () => window.removeEventListener("apply-engine-estimate", handleEngineEstimate);
  }, [services.length]);

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const selectedService = services[selectedServiceIndex] ?? services[0];
  const servicePrice = selectedService.amount ?? (parseInt(selectedService.price.replace(/[^0-9]/g, ""), 10) || 0);
  const addonsPrice = selectedAddons.reduce((sum, id) => {
    const addon = ADDONS.find((a) => a.id === id);
    return sum + (addon ? addon.price : 0);
  }, 0);

  const oneTimeTotal = servicePrice + addonsPrice;
  const selectedMaint = selectedMaintenance !== null ? maintenancePlans[selectedMaintenance] : null;
  const monthlyTotal = selectedMaint ? (selectedMaint.amount ?? (parseInt(selectedMaint.price.replace(/[^0-9]/g, ""), 10) || 0)) : 0;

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
              onClick={() => setSelectedServiceIndex(index)}
              className={cn(
                "kit-card flex min-w-0 flex-col justify-between p-[clamp(1.25rem,2vw,1.5rem)] cursor-pointer transition-all duration-300",
                selectedServiceIndex === index
                  ? "border-accent bg-accent/10 shadow-[0_0_20px_rgba(46,91,255,0.2)]"
                  : item.recommended
                  ? "border-accent/40 bg-secondary/30 hover:border-accent"
                  : "hover:border-border/80"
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

        {/* INTERACTIVE PROJECT ESTIMATOR CALCULATOR */}
        <motion.div
          {...lfSlide(0, reduce)}
          className="mt-[clamp(3rem,5vw,4.5rem)] rounded-[var(--radius-card)] border border-accent/40 bg-card p-[clamp(1.5rem,3vw,2.5rem)] shadow-[0_16px_36px_-12px_rgba(0,0,0,0.3)]"
        >
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between border-b border-border pb-4">
            <div className="flex items-center gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-md">
                <Calculator className="size-5" />
              </div>
              <div>
                <h3 className="text-[length:var(--text-h3)] font-bold text-foreground">Interactive Cost Estimator</h3>
                <p className="text-[length:var(--text-small)] text-muted-foreground">
                  Select your required scope, optional add-ons, and maintenance tier for an instant estimate.
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 self-start rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-[length:var(--text-label)] font-semibold text-accent">
              <Sparkles className="size-3.5" />
              Instant Calculator
            </span>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {/* 1. Base Service Selection */}
            <div className="flex flex-col gap-3">
              <label className="text-[length:var(--text-small)] font-bold uppercase tracking-wider text-muted-foreground">
                1. Select Service Tier
              </label>
              <select
                value={selectedServiceIndex}
                onChange={(e) => setSelectedServiceIndex(Number(e.target.value))}
                className="w-full rounded-[var(--radius-button)] border border-border bg-background p-3 text-[length:var(--text-small)] font-medium text-foreground outline-none focus:border-accent focus:ring-1 focus:ring-accent"
              >
                {services.map((item, idx) => (
                  <option key={idx} value={idx}>
                    {item.name} ({item.price})
                  </option>
                ))}
              </select>
              <p className="text-[length:var(--text-label)] text-muted-foreground leading-[1.4]">
                {selectedService.description}
              </p>
            </div>

            {/* 2. Maintenance Tier Selection */}
            <div className="flex flex-col gap-3">
              <label className="text-[length:var(--text-small)] font-bold uppercase tracking-wider text-muted-foreground">
                2. Monthly Maintenance
              </label>
              <div className="flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedMaintenance(null)}
                  className={cn(
                    "flex items-center justify-between rounded-[var(--radius-button)] border p-2.5 text-left text-[length:var(--text-small)] transition-colors",
                    selectedMaintenance === null
                      ? "border-accent bg-accent/10 font-bold text-accent"
                      : "border-border bg-background text-muted-foreground hover:text-foreground"
                  )}
                >
                  <span>No Monthly Maintenance</span>
                  <span>$0</span>
                </button>
                {maintenancePlans.map((plan, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedMaintenance(idx)}
                    className={cn(
                      "flex items-center justify-between rounded-[var(--radius-button)] border p-2.5 text-left text-[length:var(--text-small)] transition-colors",
                      selectedMaintenance === idx
                        ? "border-accent bg-accent/10 font-bold text-accent"
                        : "border-border bg-background text-muted-foreground hover:text-foreground"
                    )}
                  >
                    <span>{plan.name}</span>
                    <span>{plan.price}/mo</span>
                  </button>
                ))}
              </div>
            </div>

            {/* 3. Scope Add-ons */}
            <div className="flex flex-col gap-3">
              <label className="text-[length:var(--text-small)] font-bold uppercase tracking-wider text-muted-foreground">
                3. Optional Add-ons
              </label>
              <div className="flex flex-col gap-2">
                {ADDONS.map((addon) => {
                  const isChecked = selectedAddons.includes(addon.id);
                  return (
                    <label
                      key={addon.id}
                      className={cn(
                        "flex items-center justify-between rounded-[var(--radius-button)] border p-2.5 text-left text-[length:var(--text-small)] cursor-pointer transition-colors",
                        isChecked
                          ? "border-accent bg-accent/10 font-semibold text-accent"
                          : "border-border bg-background text-muted-foreground hover:text-foreground"
                      )}
                    >
                      <div className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => toggleAddon(addon.id)}
                          className="size-4 accent-accent"
                        />
                        <span className="text-[0.82rem]">{addon.name}</span>
                      </div>
                      <span className="shrink-0 font-medium">+${addon.price}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          </div>

          {/* ESTIMATOR TOTAL DISPLAY */}
          <div className="mt-8 border-t border-border pt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between bg-secondary/30 -mx-[clamp(1.5rem,3vw,2.5rem)] -mb-[clamp(1.5rem,3vw,2.5rem)] p-[clamp(1.25rem,2.5vw,2rem)] rounded-b-[var(--radius-card)]">
            <div>
              <span className="text-[length:var(--text-label)] font-semibold uppercase tracking-wider text-muted-foreground">
                Estimated Investment Total
              </span>
              <div className="flex items-baseline gap-3 mt-1">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={oneTimeTotal}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.25 }}
                    className="text-[length:calc(var(--text-h1)*0.9)] font-bold text-foreground tracking-tight"
                  >
                    ${oneTimeTotal.toLocaleString()}
                  </motion.span>
                </AnimatePresence>
                <span className="text-[length:var(--text-small)] font-semibold text-muted-foreground">
                  one-time starting estimate
                </span>
                {monthlyTotal > 0 && (
                  <span className="text-[length:var(--text-body-lg)] font-bold text-accent">
                    + ${monthlyTotal}/mo maintenance
                  </span>
                )}
              </div>

              {/* Accessible Screen Reader Live Region */}
              <div className="sr-only" aria-live="polite">
                {`Estimated investment total is ${oneTimeTotal} dollars one-time starting estimate${
                  monthlyTotal > 0 ? ` plus ${monthlyTotal} dollars per month for maintenance` : ""
                }`}
              </div>
            </div>

            <a
              href="#contact-booking-card"
              className="btn-primary text-[length:var(--text-small)] inline-flex items-center justify-center gap-2 px-6 py-3 shrink-0"
            >
              <span>Inquire With This Estimate</span>
              <ArrowRight className="size-4" />
            </a>
          </div>
        </motion.div>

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
}

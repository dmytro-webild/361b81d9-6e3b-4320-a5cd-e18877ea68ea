import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import LaunchfolioTwoTone from "@/components/kit/LaunchfolioTwoTone";
import { lfSlide } from "@/components/kit/launchfolioReveal";
import { Wrench, Cpu, Rocket, Phone, Mail, MapPin } from "lucide-react";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type AboutSectionProps = {
  ariaLabel?: string;
  className?: string;
};

export default function AboutSection({ ariaLabel, className }: AboutSectionProps) {
  const reduce = useReducedMotion();

  return (
    <section
      id="about"
      aria-label={ariaLabel ?? "About Me"}
      className={cn("relative border-b border-border py-[var(--section-space)] text-foreground", className)}
    >
      <div className="mx-auto w-[var(--container)]">
        <div className="grid grid-cols-1 gap-[clamp(2.5rem,5vw,4rem)] lg:grid-cols-2 lg:gap-x-[clamp(2rem,6vw,6rem)]">
          <div className="flex min-w-0 flex-col gap-6 lg:sticky lg:top-[clamp(5rem,8vw,7rem)] lg:self-start">
            <LaunchfolioTwoTone
              quiet="About Me"
              strong="Firsthand Business Experience."
              className="text-[length:var(--text-h2)] leading-[1] tracking-[var(--heading-tracking)]"
            />
            <p className="max-w-[24em] text-[length:var(--text-body-lg)] leading-[1.5] text-muted-foreground">
              I am an independent web designer & developer based in Denver, Colorado. I build practical digital solutions informed by real small-business operations.
            </p>

            <div className="flex flex-col gap-3 pt-2">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="mailto:caedmonbeckwith@gmail.com"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-[length:var(--text-small)] font-semibold transition-colors hover:bg-secondary"
                >
                  <Mail className="size-4 text-accent" strokeWidth={2} />
                  caedmonbeckwith@gmail.com
                </a>
                <a
                  href="tel:607-296-5438"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-[length:var(--text-small)] font-semibold transition-colors hover:bg-secondary"
                >
                  <Phone className="size-4 text-accent" strokeWidth={2} />
                  607-296-5438
                </a>
              </div>
              <div className="flex items-center gap-2 text-[length:var(--text-label)] text-muted-foreground">
                <MapPin className="size-3.5 shrink-0" strokeWidth={2} />
                <span>Denver, Colorado • Remote Projects Nationwide • Free Initial Consultations & Estimates</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <motion.div {...lfSlide(0, reduce)} className="kit-card flex flex-col gap-4 p-[clamp(1.25rem,2vw,1.5rem)]">
              <div className="flex items-center gap-3">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-[inset_0_2px_4px_0_rgb(255_255_255_/_0.35)]">
                  <Wrench className="size-5" strokeWidth={2} />
                </div>
                <h3 className="text-[length:var(--text-body-lg)] font-semibold leading-[1.3]">Doorstep Detailing Experience</h3>
              </div>
              <p className="text-[length:var(--text-small)] leading-[1.6] text-muted-foreground">
                Having founded and operated my own mobile detailing business, <strong className="font-semibold text-foreground">Doorstep Detailing</strong>, I understand client communication, scheduling bottlenecks, and marketing realities firsthand. I design and code websites that solve practical operational challenges because I've managed them myself.
              </p>
            </motion.div>

            <motion.div {...lfSlide(1, reduce)} className="kit-card flex flex-col gap-4 p-[clamp(1.25rem,2vw,1.5rem)]">
              <div className="flex items-center gap-3">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-[inset_0_2px_4px_0_rgb(255_255_255_/_0.35)]">
                  <Cpu className="size-5" strokeWidth={2} />
                </div>
                <h3 className="text-[length:var(--text-body-lg)] font-semibold leading-[1.3]">Modern Development & Automation</h3>
              </div>
              <p className="text-[length:var(--text-small)] leading-[1.6] text-muted-foreground">
                I build websites and tools using modern frameworks, AI-assisted development, and custom automation. My focus is on creating fast, reliable web tools and clean user experiences that streamline operations for local and national businesses alike.
              </p>
            </motion.div>

            <motion.div {...lfSlide(2, reduce)} className="kit-card flex flex-col gap-4 p-[clamp(1.25rem,2vw,1.5rem)]">
              <div className="flex items-center gap-3">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-[inset_0_2px_4px_0_rgb(255_255_255_/_0.35)]">
                  <Rocket className="size-5" strokeWidth={2} />
                </div>
                <h3 className="text-[length:var(--text-body-lg)] font-semibold leading-[1.3]">Direct 1-on-1 Collaboration</h3>
              </div>
              <p className="text-[length:var(--text-small)] leading-[1.6] text-muted-foreground">
                When you partner with me, you work directly with the developer—ensuring direct communication, rapid iteration, and zero agency overhead. I provide free initial consultations and starting estimates for every project.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

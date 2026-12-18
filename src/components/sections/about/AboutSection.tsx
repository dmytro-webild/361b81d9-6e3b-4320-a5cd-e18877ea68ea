import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import LaunchfolioTwoTone from "@/components/kit/LaunchfolioTwoTone";
import { lfSlide } from "@/components/kit/launchfolioReveal";
import Media from "@/components/kit/Media";
import { Wrench, Cpu, Rocket, Phone, Mail, MapPin, Sparkles } from "lucide-react";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type AboutSectionProps = {
  ariaLabel?: string;
  className?: string;
};

export default function AboutSection({ ariaLabel, className }: AboutSectionProps) {
  const reduce = useReducedMotion();
  const portraitUrl = "https://storage.googleapis.com/webild/users/user_3NIHIJ4rRnY7IEdeBlDBgPR8Y95/uploaded-1797573332160-zgsr7sfa.jpg";

  return (
    <section
      id="about"
      aria-label={ariaLabel ?? "About Me"}
      className={cn("relative border-b border-border py-[var(--section-space)] text-foreground", className)}
    >
      <div className="mx-auto w-[var(--container)]">
        <div className="grid grid-cols-1 gap-[clamp(2.5rem,5vw,4rem)] lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-x-[clamp(2rem,5vw,5rem)]">
          {/* Left Column: Title, Portrait, & Contact */}
          <div className="flex min-w-0 flex-col gap-6 lg:sticky lg:top-[clamp(5rem,8vw,7rem)] lg:self-start">
            <LaunchfolioTwoTone
              quiet="About Me"
              strong="Firsthand Business Experience."
              className="text-[length:var(--text-h2)] leading-[1] tracking-[var(--heading-tracking)]"
            />

            {/* Professional Portrait */}
            <motion.div
              initial={reduce ? false : { opacity: 0.001, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
              className="group relative overflow-hidden rounded-[var(--radius-card)] border border-border bg-card shadow-[0_16px_32px_-12px_rgba(0,0,0,0.2)] max-w-[22rem]"
            >
              <div className="aspect-[3/4] w-full overflow-hidden">
                <Media
                  src={portraitUrl}
                  alt="Caedmon Beckwith portrait"
                  loading="eager"
                  decoding="async"
                  className="size-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <div className="border-t border-border bg-card/90 p-3.5 backdrop-blur-sm">
                <p className="text-[length:var(--text-small)] font-bold text-foreground">Caedmon Beckwith</p>
                <p className="text-[length:var(--text-label)] font-medium text-muted-foreground">Independent Web Designer & Developer • Denver, CO</p>
              </div>
            </motion.div>

            <p className="max-w-[24em] text-[length:var(--text-body-lg)] leading-[1.5] text-muted-foreground">
              I build custom websites and practical digital tools designed to help small businesses simplify operations, capture leads, and grow.
            </p>

            <div className="flex flex-col gap-3 pt-1">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="mailto:caedmonbeckwith@gmail.com"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-[length:var(--text-small)] font-semibold transition-colors hover:bg-secondary hover:text-accent"
                >
                  <Mail className="size-4 text-accent" strokeWidth={2} />
                  caedmonbeckwith@gmail.com
                </a>
                <a
                  href="tel:6072965438"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-[length:var(--text-small)] font-semibold transition-colors hover:bg-secondary hover:text-accent"
                >
                  <Phone className="size-4 text-accent" strokeWidth={2} />
                  607-296-5438
                </a>
              </div>
              <div className="flex items-center gap-2 text-[length:var(--text-label)] text-muted-foreground">
                <MapPin className="size-3.5 shrink-0" strokeWidth={2} />
                <span>Denver, Colorado • Remote Nationwide • In-person CO Consultations</span>
              </div>
            </div>
          </div>

          {/* Right Column: Bio Cards */}
          <div className="flex flex-col gap-4">
            <motion.div {...lfSlide(0, reduce)} className="kit-card flex flex-col gap-4 p-[clamp(1.5rem,2.2vw,1.8rem)]">
              <div className="flex items-center gap-3">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-[inset_0_2px_4px_0_rgb(255_255_255_/_0.35)]">
                  <Wrench className="size-5" strokeWidth={2} />
                </div>
                <h3 className="text-[length:var(--text-body-lg)] font-semibold leading-[1.3]">Doorstep Detailing Experience</h3>
              </div>
              <p className="text-[length:var(--text-small)] leading-[1.65] text-muted-foreground">
                Running my own mobile detailing business, <strong className="font-semibold text-foreground">Doorstep Detailing</strong>, provided me with firsthand experience in customer communication, scheduling bottlenecks, marketing strategy, and daily business operations. I design and code websites that solve practical operational challenges because I've managed them myself.
              </p>
            </motion.div>

            <motion.div {...lfSlide(1, reduce)} className="kit-card flex flex-col gap-4 p-[clamp(1.5rem,2.2vw,1.8rem)]">
              <div className="flex items-center gap-3">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-[inset_0_2px_4px_0_rgb(255_255_255_/_0.35)]">
                  <Cpu className="size-5" strokeWidth={2} />
                </div>
                <h3 className="text-[length:var(--text-body-lg)] font-semibold leading-[1.3]">Modern Frameworks & Automation</h3>
              </div>
              <p className="text-[length:var(--text-small)] leading-[1.65] text-muted-foreground">
                I build websites and digital tools using modern frameworks, AI-assisted development, and workflow automation. My focus is on making fast, reliable web tools accessible to businesses while creating practical solutions that simplify their day-to-day operations.
              </p>
            </motion.div>

            <motion.div {...lfSlide(2, reduce)} className="kit-card flex flex-col gap-4 p-[clamp(1.5rem,2.2vw,1.8rem)]">
              <div className="flex items-center gap-3">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-[inset_0_2px_4px_0_rgb(255_255_255_/_0.35)]">
                  <Sparkles className="size-5" strokeWidth={2} />
                </div>
                <h3 className="text-[length:var(--text-body-lg)] font-semibold leading-[1.3]">Entrepreneurial Drive & Growth Focus</h3>
              </div>
              <p className="text-[length:var(--text-small)] leading-[1.65] text-muted-foreground">
                I am deeply passionate about entrepreneurship, technology, automation, problem solving, and helping businesses grow. When you work with me, you collaborate directly with an independent developer who cares about your business outcomes.
              </p>
            </motion.div>

            <motion.div {...lfSlide(3, reduce)} className="kit-card flex flex-col gap-4 p-[clamp(1.5rem,2.2vw,1.8rem)] bg-secondary/20">
              <div className="flex items-center gap-3">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-[inset_0_2px_4px_0_rgb(255_255_255_/_0.35)]">
                  <Rocket className="size-5" strokeWidth={2} />
                </div>
                <h3 className="text-[length:var(--text-body-lg)] font-semibold leading-[1.3]">Direct 1-on-1 Partnership</h3>
              </div>
              <p className="text-[length:var(--text-small)] leading-[1.65] text-muted-foreground">
                Every project begins with a free initial consultation and scope-based estimate. You get direct communication, fast turnaround, zero middle agency layers, and transparent pricing.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

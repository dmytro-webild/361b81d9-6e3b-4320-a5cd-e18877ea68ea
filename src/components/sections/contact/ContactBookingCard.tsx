import { useId, useRef, useState, useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion, usePreloadImages } from "@/components/kit/kitMotion";
import LaunchfolioTwoTone from "@/components/kit/LaunchfolioTwoTone";
import { lfSlide } from "@/components/kit/launchfolioReveal";
import { useSiteForm } from "@/components/kit/submitForm";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type ContactData = { name: string; email: string; message: string };

type ContactBookingCardProps = {
  titleQuiet?: string;
  title?: string;
  fields?: Partial<{ name: string; email: string; message: string }>;
  submitText?: string;
  successText?: string;
  sendingText?: string;
  errorText?: string;
  onSubmit?: (data: ContactData) => void;
  cardQuiet?: string;
  cardTitle?: string;
  cardDescription?: string;
  ariaLabel?: string;
  className?: string;
};

const defaults = { name: "Name", email: "Email", message: "Tell me about your project" };

const ContactBookingCard = ({
  titleQuiet = "Inquiries",
  title = "Let's work together",
  fields = defaults,
  submitText = "Send message",
  successText = "Inquiry received. I will reply within 24 hours.",
  sendingText = "Sending...",
  errorText = "Submission failed. Please try again.",
  onSubmit,
  cardQuiet = "Direct Contact",
  cardTitle = "Caedmon Beckwith",
  cardDescription = "Independent Web Designer & Developer in Denver, Colorado. Available for remote projects nationwide.",
  ariaLabel,
  className,
}: ContactBookingCardProps) => {
  const uid = useId();
  const reduce = useReducedMotion();
  const { ease, slow } = useKitMotion();
  const sectionRef = useRef<HTMLElement>(null);
  usePreloadImages(sectionRef);

  const [messageVal, setMessageVal] = useState<string>("");

  useEffect(() => {
    const handleEngineEstimate = (e: Event) => {
      const detail = (e as CustomEvent).detail;
      if (detail && detail.preset) {
        setMessageVal((prev) =>
          prev
            ? prev
            : `Hi Caedmon, I customized a website setup for "${detail.businessName}" using the ${detail.preset.name} preset (${detail.preset.tagline}). I'd like to discuss building this out.`
        );
      }
    };
    window.addEventListener("apply-engine-estimate", handleEngineEstimate);
    return () => window.removeEventListener("apply-engine-estimate", handleEngineEstimate);
  }, []);

  const form = useSiteForm((fields) => onSubmit?.({ name: fields.name ?? "", email: fields.email ?? "", message: fields.message ?? "" }));
  const labels = { ...defaults, ...fields };

  const slide = (index: number) => (reduce ? {} : lfSlide(index, reduce));

  return (
    <section ref={sectionRef} aria-label={ariaLabel ?? [titleQuiet, title].filter(Boolean).join(" ")} className={cn("relative border-b border-border py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto w-[var(--container)]">
        <LaunchfolioTwoTone
          quiet={titleQuiet}
          strong={title}
          className="max-w-[16em] text-[length:var(--text-h2)] leading-[1] tracking-[var(--heading-tracking)] [font-weight:var(--heading-weight)]"
        />

        <div className="mt-[clamp(2.5rem,5vw,4rem)] grid grid-cols-1 gap-[clamp(2.5rem,4vw,3rem)] lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-[clamp(1.5rem,3vw,3rem)]">
          <form onSubmit={form.onSubmit} className="flex min-w-0 flex-col gap-[clamp(1.5rem,2.4vw,2rem)]">
            {form.honeypot}
            <div className="grid grid-cols-1 gap-[clamp(1.5rem,2.4vw,2rem)] sm:grid-cols-2 sm:gap-[var(--gap)]">
              <motion.div {...slide(0)} className="flex min-w-0 flex-col gap-2">
                <label htmlFor={`${uid}-name`} className="text-[length:var(--text-label)] font-semibold leading-[1.12] text-muted-foreground [overflow-wrap:anywhere]">
                  {labels.name}
                </label>
                <input
                  id={`${uid}-name`}
                  name="name"
                  required
                  autoComplete="name"
                  disabled={form.sent || form.sending}
                  placeholder="Your Name"
                  className="w-full min-w-0 border-0 border-b border-border bg-transparent py-3 text-[length:var(--text-body-lg)] text-foreground outline-none transition-all duration-300 focus:border-accent focus:ring-0 disabled:opacity-60"
                />
              </motion.div>
              <motion.div {...slide(1)} className="flex min-w-0 flex-col gap-2">
                <label htmlFor={`${uid}-email`} className="text-[length:var(--text-label)] font-semibold leading-[1.12] text-muted-foreground [overflow-wrap:anywhere]">
                  {labels.email}
                </label>
                <input
                  id={`${uid}-email`}
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  disabled={form.sent || form.sending}
                  placeholder=""
                  className="w-full min-w-0 border-0 border-b border-border bg-transparent py-3 text-[length:var(--text-body-lg)] text-foreground outline-none transition-all duration-300 focus:border-accent focus:ring-0 disabled:opacity-60"
                />
              </motion.div>
            </div>
            <motion.div {...slide(2)} className="flex min-w-0 flex-col gap-2">
              <label htmlFor={`${uid}-message`} className="text-[length:var(--text-label)] font-semibold leading-[1.12] text-muted-foreground [overflow-wrap:anywhere]">
                {labels.message}
              </label>
              <textarea
                id={`${uid}-message`}
                name="message"
                required
                rows={4}
                value={messageVal}
                onChange={(e) => setMessageVal(e.target.value)}
                disabled={form.sent || form.sending}
                placeholder="Describe your project, website goals, or current setup..."
                className="w-full min-w-0 resize-none border-0 border-b border-border bg-transparent py-3 text-[length:var(--text-body-lg)] leading-[1.4] text-foreground outline-none transition-all duration-300 focus:border-accent focus:ring-0 disabled:opacity-60"
              />
            </motion.div>
            <motion.div {...slide(3)} className="flex min-h-11 flex-wrap items-center gap-x-6 gap-y-3">
              <button
                type="submit"
                disabled={form.sent || form.sending}
                aria-live="polite"
                className={cn(
                  "btn-primary inline-flex items-center gap-2 disabled:cursor-default disabled:opacity-60 transition-all",
                  form.sent && "bg-emerald-600 hover:bg-emerald-600 text-white"
                )}
              >
                {form.sending ? (
                  <span className="size-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                ) : (
                  <Send className="size-4 shrink-0" strokeWidth={2} />
                )}
                <span>{form.sending ? sendingText : form.sent ? "Message Sent!" : form.failed ? errorText : submitText}</span>
              </button>
              <AnimatePresence>
                {form.sent && (
                  <motion.p
                    role="status"
                    initial={reduce ? false : { opacity: 0.001, filter: "blur(5px)", y: 10 }}
                    animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                    transition={{ duration: slow, ease }}
                    className="min-w-0 text-[length:var(--text-small)] font-semibold text-emerald-400 [overflow-wrap:anywhere]"
                  >
                    {successText}
                  </motion.p>
                )}
                {form.failed && (
                  <motion.p
                    role="alert"
                    initial={reduce ? false : { opacity: 0.001, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="min-w-0 text-[length:var(--text-small)] font-semibold text-destructive [overflow-wrap:anywhere]"
                  >
                    {errorText}
                  </motion.p>
                )}
              </AnimatePresence>
            </motion.div>
          </form>

          <motion.div
            initial={reduce ? false : { opacity: 0.001, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: slow, ease, delay: 0.15 }}
            className="kit-card flex min-w-0 flex-col justify-between p-[clamp(1.5rem,2.6vw,2rem)]"
          >
            <div>
              <LaunchfolioTwoTone
                as="h3"
                quiet={cardQuiet}
                strong={cardTitle}
                className="text-[length:var(--text-h3)] leading-[1.15] tracking-[var(--heading-tracking)] [font-weight:var(--heading-weight)]"
              />
              <p className="mt-4 text-[length:var(--text-small)] leading-[1.6] text-muted-foreground">{cardDescription}</p>

              <div className="mt-6 flex flex-col gap-4 border-t border-border pt-6">
                <a
                  href="mailto:caedmonbeckwith@gmail.com"
                  className="group flex items-center gap-3 text-[length:var(--text-body)] font-medium transition-colors hover:text-accent"
                >
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary group-hover:bg-accent/10">
                    <Mail className="size-4.5 text-foreground group-hover:text-accent" strokeWidth={2} />
                  </div>
                  <span className="truncate">caedmonbeckwith@gmail.com</span>
                </a>

                <a
                  href="tel:607-296-5438"
                  className="group flex items-center gap-3 text-[length:var(--text-body)] font-medium transition-colors hover:text-accent"
                >
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary group-hover:bg-accent/10">
                    <Phone className="size-4.5 text-foreground group-hover:text-accent" strokeWidth={2} />
                  </div>
                  <span>607-296-5438</span>
                </a>

                <div className="flex items-center gap-3 text-[length:var(--text-body)] font-medium text-muted-foreground">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary">
                    <MapPin className="size-4.5 text-foreground" strokeWidth={2} />
                  </div>
                  <span>Denver, Colorado • Remote Nationwide</span>
                </div>
              </div>
            </div>

            <div className="mt-8 rounded-lg bg-secondary/50 p-3 text-[length:var(--text-label)] text-muted-foreground">
              Free initial consultations and scope estimates for every inquiry.
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactBookingCard;

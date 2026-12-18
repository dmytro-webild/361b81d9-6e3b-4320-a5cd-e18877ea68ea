"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { Ellipsis, X } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type NavItem = { name: string; href: string };
type Button = { text: string; href: string };

type NavbarPillCollapseProps = {
  brand: string;
  logoSrc?: string;
  avatarSrc?: string;
  navItems: NavItem[];
  cta?: Button;
  menuText?: string;
  closeText?: string;
};

const NAV_SPRING = { type: "spring", duration: 0.6, bounce: 0 } as const;
const LINK_SPRING = { type: "spring", duration: 0.6, bounce: 0.2 } as const;

export default function NavbarPillCollapse({
  brand,
  logoSrc,
  avatarSrc,
  navItems,
  cta,
  menuText = "Open menu",
  closeText = "Close menu"
}: NavbarPillCollapseProps) {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const [collapsed, setCollapsed] = useState(false);
  const [open, setOpen] = useState(false);
  const [desktop, setDesktop] = useState(false);
  const [activeHref, setActiveHref] = useState<string>("#work");

  useEffect(() => {
    const media = window.matchMedia("(min-width: 880px)");
    const sync = () => setDesktop(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  // Active section tracking on scroll
  useEffect(() => {
    const sectionIds = navItems.map((item) => item.href.replace("#", "")).filter(Boolean);
    const handleScroll = () => {
      const scrollPos = window.scrollY + 200;
      for (const id of sectionIds.reverse()) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveHref(`#${id}`);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [navItems]);

  useMotionValueEvent(scrollY, "change", (value) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (value > previous && value > 80) {
      setCollapsed(true);
      setOpen(false);
    } else if (value < previous - 2) {
      setCollapsed(false);
    }
  });

  const expanded = desktop && (!collapsed || open);
  const glass = collapsed && !expanded;

  return (
    <>
      <nav aria-label="Main" className="pointer-events-none fixed inset-x-0 top-0 z-[60] flex justify-center pt-[clamp(0.75rem,1.6vw,1.5rem)]">
        <div className="relative flex w-[var(--container)] flex-col items-center">
          <motion.div
            layout={!reduce}
            transition={NAV_SPRING}
            style={{ borderRadius: 32 }}
            className={cn(
              "pointer-events-auto flex h-14 max-w-full items-center gap-[clamp(1rem,3vw,3rem)] border border-border py-2 pl-2 pr-2 transition-colors duration-300 shadow-md",
              glass ? "bg-[color-mix(in_srgb,var(--background)_70%,transparent)] backdrop-blur-md" : "bg-background/90 backdrop-blur-sm"
            )}
          >
            <motion.a layout={!reduce ? "position" : false} transition={NAV_SPRING} href="#" aria-label={brand} className="group flex min-w-0 items-center gap-2.5 pl-0.5 pr-1 text-foreground">
              {logoSrc ? (
                <div className="relative overflow-hidden rounded-lg p-0.5">
                  <motion.img
                    src={logoSrc}
                    alt="CB Logo"
                    decoding="async"
                    whileHover={{ scale: 1.08 }}
                    transition={{ type: "spring", stiffness: 400, damping: 17 }}
                    className="h-7 w-auto shrink-0 object-contain"
                  />
                </div>
              ) : avatarSrc ? (
                <img src={avatarSrc} alt="" decoding="async" className="size-8 shrink-0 rounded-full object-cover" />
              ) : null}
              <p className="truncate text-[length:var(--text-small)] font-semibold leading-[1.12] tracking-[-0.02em]">{brand}</p>
            </motion.a>

            {expanded ? (
              <motion.div layout={!reduce ? "position" : false} transition={NAV_SPRING} className="flex items-center gap-[clamp(0.75rem,1.4vw,1.25rem)]">
                {navItems.map((item, index) => {
                  const isActive = activeHref === item.href;
                  return (
                    <motion.a
                      key={`${index}-${item.href}`}
                      href={item.href}
                      onClick={() => setActiveHref(item.href)}
                      initial={reduce ? false : { opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ ...LINK_SPRING, delay: index * 0.08 }}
                      className={cn(
                        "relative py-1 whitespace-nowrap text-[length:var(--text-small)] font-semibold leading-[1.12] transition-colors duration-300",
                        isActive ? "text-accent font-bold" : "text-foreground hover:text-muted-foreground"
                      )}
                    >
                      {item.name}

                      {/* Animated Cobalt Underline that follows active nav section */}
                      {isActive && !reduce && (
                        <motion.div
                          layoutId="activeNavUnderline"
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                          className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full bg-accent shadow-[0_0_8px_var(--accent)]"
                        />
                      )}
                    </motion.a>
                  );
                })}

                {cta && (
                  <motion.a
                    href={cta.href}
                    initial={reduce ? false : { opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ ...LINK_SPRING, delay: navItems.length * 0.08 }}
                    className="btn-secondary min-h-10 px-4"
                  >
                    {cta.text}
                  </motion.a>
                )}
              </motion.div>
            ) : (
              <motion.button
                layout={!reduce ? "position" : false}
                transition={NAV_SPRING}
                type="button"
                onClick={() => setOpen((value) => !value)}
                aria-expanded={open}
                aria-label={open ? closeText : menuText}
                className="flex size-10 shrink-0 items-center justify-center rounded-full text-foreground transition-colors duration-300 hover:bg-secondary"
              >
                {open ? <X aria-hidden="true" className="size-5" strokeWidth={1.75} /> : <Ellipsis aria-hidden="true" className="size-6" strokeWidth={2.25} />}
              </motion.button>
            )}
          </motion.div>

          <AnimatePresence>
            {open && !desktop && (
              <motion.div
                initial={reduce ? false : { opacity: 0, y: -8, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.98 }}
                transition={NAV_SPRING}
                className="pointer-events-auto mt-2 flex w-full max-w-[24rem] origin-top flex-col gap-1 rounded-[var(--radius-card)] border border-border bg-background p-3 shadow-2xl"
              >
                {navItems.map((item, index) => (
                  <motion.a
                    key={`${index}-${item.href}`}
                    href={item.href}
                    onClick={() => {
                      setActiveHref(item.href);
                      setOpen(false);
                    }}
                    initial={reduce ? false : { opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ ...LINK_SPRING, delay: index * 0.05 }}
                    className={cn(
                      "rounded-[calc(var(--radius-card)-0.25rem)] px-3 py-2.5 text-[length:var(--text-h3)] font-medium leading-[1.15] tracking-[var(--heading-tracking)] transition-colors duration-300",
                      activeHref === item.href ? "bg-accent/15 text-accent font-semibold" : "text-foreground hover:bg-secondary"
                    )}
                  >
                    {item.name}
                  </motion.a>
                ))}
                {cta && (
                  <a href={cta.href} onClick={() => setOpen(false)} className="btn-primary mt-2 w-full">
                    {cta.text}
                  </a>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </nav>
    </>
  );
}

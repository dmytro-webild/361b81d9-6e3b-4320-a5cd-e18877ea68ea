import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import {
  Monitor,
  Smartphone,
  Calendar,
  Database,
  Sparkles,
  RotateCcw,
  CheckCircle2,
  Clock,
  ArrowRight,
  Wrench,
  Utensils,
  ShoppingBag,
  Briefcase,
  PartyPopper,
  Zap,
  Lock,
  Check,
} from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type BusinessPresetId = "services" | "restaurant" | "retail" | "professional" | "events";

export type PresetConfig = {
  id: BusinessPresetId;
  name: string;
  tagline: string;
  icon: typeof Wrench;
  defaultBusinessName: string;
  headline: string;
  description: string;
  actionText: string;
  serviceItems: { name: string; price: string; desc: string }[];
  calendarTitle: string;
  sampleSlots: string[];
  dbFields: { col1: string; col2: string; col3: string };
  sampleRecord: { id: string; c1: string; c2: string; c3: string; status: string };
  estimatorServiceIndex: number;
};

const PRESETS: Record<BusinessPresetId, PresetConfig> = {
  services: {
    id: "services",
    name: "Services & Repair",
    tagline: "Appointment Scheduling OS",
    icon: Wrench,
    defaultBusinessName: "Apex Auto Care",
    headline: "Mobile Detailing & Precision Care",
    description: "Book doorstep vehicle detailing and paint protection in 60 seconds.",
    actionText: "Book a Visit",
    serviceItems: [
      { name: "Full Exterior & Interior Detail", price: "$199", desc: "Hand wash, clay bar, interior deep steam" },
      { name: "Ceramic Shield Coating", price: "$399", desc: "2-year nano-ceramic paint protection" },
      { name: "Maintenance Express Clean", price: "$89", desc: "Bi-weekly upkeep wash & vacuum" },
    ],
    calendarTitle: "Live Service Availability Matrix",
    sampleSlots: ["Today 10:00 AM", "Today 2:30 PM", "Tomorrow 9:00 AM", "Tomorrow 1:00 PM"],
    dbFields: { col1: "Customer", col2: "Service", col3: "Technician" },
    sampleRecord: { id: "SRV-1042", c1: "Alex Vance", c2: "Full Exterior Detail ($199)", c3: "Caedmon B.", status: "Confirmed & SMS Dispatched" },
    estimatorServiceIndex: 4, // Booking Websites ($899)
  },
  restaurant: {
    id: "restaurant",
    name: "Dining & Hospitality",
    tagline: "Table Reservation System",
    icon: Utensils,
    defaultBusinessName: "Veloce Bistro",
    headline: "Wood-Fired Dining & Craft Cocktails",
    description: "Reserve your table and explore seasonal farm-to-table menus.",
    actionText: "Reserve Table",
    serviceItems: [
      { name: "Chef's 5-Course Tasting", price: "$85/person", desc: "Paired with sommelier wine selection" },
      { name: "Private Patio Table (4-6 Guests)", price: "Deposit $50", desc: "Heated outdoor dining booth" },
      { name: "Artisanal Wood-Fired Pizza", price: "$24", desc: "San Marzano tomatoes & fresh mozzarella" },
    ],
    calendarTitle: "Floor Plan & Table Schedule",
    sampleSlots: ["Tonight 6:30 PM (2 Guests)", "Tonight 7:45 PM (4 Guests)", "Fri 8:00 PM (Patio Booth)", "Sat 7:00 PM (Chef Table)"],
    dbFields: { col1: "Guest Name", col2: "Party Size", col3: "Table Assignment" },
    sampleRecord: { id: "RES-8821", c1: "Sarah Jenkins", c2: "Party of 4", c3: "Table 12 (Main Dining)", status: "Table Locked & Text Sent" },
    estimatorServiceIndex: 2, // Business Websites ($399)
  },
  retail: {
    id: "retail",
    name: "Retail & E-Commerce",
    tagline: "Product Catalog & Checkout",
    icon: ShoppingBag,
    defaultBusinessName: "Kroma Goods",
    headline: "Minimalist Goods & Crafted Accessories",
    description: "Explore handcrafted everyday carry items shipped directly to your door.",
    actionText: "Add to Cart",
    serviceItems: [
      { name: "Full-Grain Leather Tote", price: "$145", desc: "Vegetable-tanned Italian leather" },
      { name: "Precision Machined Pen", price: "$48", desc: "Solid titanium body with refills" },
      { name: "Desk Companion Tray", price: "$36", desc: "American walnut hardwood" },
    ],
    calendarTitle: "Fulfillment & Inventory Tracker",
    sampleSlots: ["In Stock (Same-Day Dispatch)", "Express Air (2-Day Guaranteed)", "Local Pickup (Denver Store)", "Pre-Order Batch B"],
    dbFields: { col1: "Customer", col2: "Cart Items", col3: "Payment / Shipping" },
    sampleRecord: { id: "ORD-9930", c1: "Marcus Reed", c2: "Leather Tote + Pen ($193)", c3: "Stripe Paid • FedEx Priority", status: "Fulfillment Queue Active" },
    estimatorServiceIndex: 5, // E-commerce ($1,199)
  },
  professional: {
    id: "professional",
    name: "Professional Services",
    tagline: "Consultation & Lead Capture",
    icon: Briefcase,
    defaultBusinessName: "Vanguard Partners",
    headline: "Strategic Growth & Financial Advisory",
    description: "Schedule a 30-minute discovery consultation with our senior advisors.",
    actionText: "Request Consultation",
    serviceItems: [
      { name: "30-Min Strategy Audit", price: "Free", desc: "Evaluation of growth bottlenecks & tech stack" },
      { name: "Full Operations Roadmap", price: "$1,200", desc: "Comprehensive 90-day implementation plan" },
      { name: "Fractional CTO Retainer", price: "$2,500/mo", desc: "Ongoing engineering lead oversight" },
    ],
    calendarTitle: "Advisor Calendar & Zoom Sync",
    sampleSlots: ["Mon 11:00 AM (Zoom)", "Tue 2:00 PM (In-Person Denver)", "Thu 10:00 AM (Zoom)", "Fri 3:30 PM (Zoom)"],
    dbFields: { col1: "Lead Name", col2: "Company / Role", col3: "Meeting Link" },
    sampleRecord: { id: "CON-4019", c1: "Elena Rostova", c2: "Apex Ventures • Founder", c3: "Zoom Auto-Generated", status: "Calendar Invite Sent" },
    estimatorServiceIndex: 3, // Professional Websites ($699)
  },
  events: {
    id: "events",
    name: "Events & Venue Rentals",
    tagline: "Space Booking & Equipment",
    icon: PartyPopper,
    defaultBusinessName: "Elysian Studio",
    headline: "Private Event Venue & Creative Space",
    description: "Book versatile venue spaces for photo shoots, corporate launches, and private gatherings.",
    actionText: "Reserve Venue Date",
    serviceItems: [
      { name: "Full Venue Evening Rental", price: "$1,400", desc: "Up to 150 guests, full bar setup included" },
      { name: "Daylight Photo Studio (4 Hours)", price: "$450", desc: "Natural light, props & backdrop rig" },
      { name: "A/V Sound & Lighting Rig", price: "$350", desc: "Professional sound system & operator" },
    ],
    calendarTitle: "Venue Dates & Space Availability",
    sampleSlots: ["Sat Oct 24 (Evening Hall)", "Sun Oct 25 (Studio Rental)", "Fri Nov 6 (Corporate Booking)", "Sat Nov 14 (Private Party)"],
    dbFields: { col1: "Client", col2: "Space Reserved", col3: "Deposit Paid" },
    sampleRecord: { id: "EVT-7710", c1: "Horizon Media Co.", c2: "Main Hall + A/V Rig", c3: "$500 Deposit Verified", status: "Contract Signed & Locked" },
    estimatorServiceIndex: 6, // Custom Web Applications ($1,499)
  },
};

const ACCENT_COLORS = [
  { id: "cobalt", name: "Cobalt Blue", hex: "#2e5bff", bgClass: "bg-[#2e5bff]" },
  { id: "emerald", name: "Emerald Green", hex: "#10b981", bgClass: "bg-[#10b981]" },
  { id: "amber", name: "Warm Amber", hex: "#f59e0b", bgClass: "bg-[#f59e0b]" },
  { id: "violet", name: "Electric Violet", hex: "#8b5cf6", bgClass: "bg-[#8b5cf6]" },
  { id: "crimson", name: "Crimson Red", hex: "#ef4444", bgClass: "bg-[#ef4444]" },
];

type WebsiteEngineProps = {
  className?: string;
};

export default function WebsiteEngine({ className }: WebsiteEngineProps) {
  const reduce = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const engineBoxRef = useRef<HTMLDivElement>(null);

  // Preset & Customization State
  const [activePresetId, setActivePresetId] = useState<BusinessPresetId>("services");
  const [businessName, setBusinessName] = useState("Apex Auto Care");
  const [accentColor, setAccentColor] = useState(ACCENT_COLORS[0]);
  const [themeMode, setThemeMode] = useState<"dark" | "light">("dark");
  const [viewDevice, setViewDevice] = useState<"desktop" | "mobile">("desktop");

  // 3D Layer Explosion & Tilt State
  const [explosion, setExplosion] = useState<number>(65); // 0 (assembled) to 100 (exploded)
  const [selectedLayer, setSelectedLayer] = useState<1 | 2 | 3 | null>(null);
  const [tilt, setTilt] = useState({ rx: 14, ry: -12 });
  const [isRevealed, setIsRevealed] = useState(false); // "See My Website" mode

  // Interactive Simulation State ("Book a Visit" flow)
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [simStep, setSimStep] = useState<"idle" | "pulse-l1" | "pulse-l2" | "pulse-l3" | "confirmed">("idle");
  const [simLog, setSimLog] = useState<{ id: string; time: string; msg: string } | null>(null);

  const currentPreset = PRESETS[activePresetId];

  // Update business name when preset changes
  const handlePresetSelect = (presetId: BusinessPresetId) => {
    setActivePresetId(presetId);
    setBusinessName(PRESETS[presetId].defaultBusinessName);
    setSelectedSlot(null);
    setSimStep("idle");
    setSimLog(null);
  };

  // Pointer movement 3D tilt response
  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduce || isRevealed) return;
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: 14 + py * -18,
      ry: -12 + px * 22,
    });
  };

  const handlePointerLeave = () => {
    if (!isRevealed) {
      setTilt({ rx: 14, ry: -12 });
    }
  };

  // Keyboard navigation & accessibility controls
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (isRevealed) return;
      if (e.key === "ArrowUp" || e.key === "ArrowRight") {
        e.preventDefault();
        setExplosion((prev) => Math.min(100, prev + 10));
      } else if (e.key === "ArrowDown" || e.key === "ArrowLeft") {
        e.preventDefault();
        setExplosion((prev) => Math.max(0, prev - 10));
      } else if (e.key === "1") {
        setSelectedLayer(1);
      } else if (e.key === "2") {
        setSelectedLayer(2);
      } else if (e.key === "3") {
        setSelectedLayer(3);
      } else if (e.key === "Escape") {
        setSelectedLayer(null);
      }
    },
    [isRevealed]
  );

  // Scroll tilt & dynamic layer separation response
  useEffect(() => {
    if (reduce || isRevealed) return;
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      if (rect.top < windowHeight && rect.bottom > 0) {
        const scrollRatio = 1 - Math.max(0, Math.min(1, (rect.top + rect.height / 2) / windowHeight));
        const computedExplosion = Math.round(40 + scrollRatio * 45);
        setExplosion((prev) => (Math.abs(prev - computedExplosion) > 3 ? computedExplosion : prev));
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [reduce, isRevealed]);

  // Trigger multi-layer cobalt pulse simulation
  const triggerSimulation = (slotOverride?: string) => {
    const slotToBook = slotOverride || selectedSlot || currentPreset.sampleSlots[0];
    setSelectedSlot(slotToBook);
    setSimStep("pulse-l1");

    setTimeout(() => setSimStep("pulse-l2"), 450);
    setTimeout(() => setSimStep("pulse-l3"), 950);
    setTimeout(() => {
      setSimStep("confirmed");
      setSimLog({
        id: `REC-${Math.floor(1000 + Math.random() * 9000)}`,
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        msg: `Simulated ${currentPreset.actionText} confirmed for ${slotToBook}`,
      });
    }, 1500);
  };

  // Transfer selections to existing estimator and scroll
  const handleTransferToEstimator = () => {
    const pricingEl = document.getElementById("pricing");
    if (pricingEl) {
      pricingEl.scrollIntoView({ behavior: "smooth" });
    }

    window.dispatchEvent(
      new CustomEvent("apply-engine-estimate", {
        detail: {
          preset: currentPreset,
          businessName,
          accentColor: accentColor.hex,
          serviceIndex: currentPreset.estimatorServiceIndex,
        },
      })
    );
  };

  // Compute 3D layer offsets based on explosion factor (0 to 100)
  const expFactor = isRevealed ? 0 : explosion / 100;
  const l1Z = expFactor * 75;
  const l1Y = expFactor * -42;
  const l2Z = 0;
  const l2Y = 0;
  const l3Z = expFactor * -75;
  const l3Y = expFactor * 42;

  return (
    <div
      ref={engineBoxRef}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      aria-label="The Website Engine interactive 3D website customizer"
      className={cn("flex flex-col gap-6 w-full max-w-full select-none focus:outline-none focus:ring-1 focus:ring-accent/50 rounded-[var(--radius-card)]", className)}
    >
      {/* HEADER CONTROLS: "What should your website do?" Preset Picker */}
      <div className="kit-card p-4 sm:p-5 shadow-lg backdrop-blur-md">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-border pb-3.5">
          <div className="flex items-center gap-3">
            <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-accent/20 text-accent shadow-sm">
              <Zap className="size-4 animate-pulse" />
            </div>
            <div>
              <h3 className="text-[length:var(--text-h3)] font-serif font-medium text-foreground leading-tight">
                The Website Engine
              </h3>
              <p className="text-[length:var(--text-label)] text-muted-foreground mt-0.5">
                What should your website do? Select a preset to pull apart & customize.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-[length:var(--text-label)] font-semibold text-accent">
              <Sparkles className="size-3.5" />
              Pull it apart
            </span>
          </div>
        </div>

        {/* 5 Presets Bar */}
        <div className="mt-4 grid grid-cols-2 sm:grid-cols-5 gap-2">
          {(Object.keys(PRESETS) as BusinessPresetId[]).map((key) => {
            const preset = PRESETS[key];
            const Icon = preset.icon;
            const isActive = activePresetId === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => handlePresetSelect(key)}
                className={cn(
                  "flex flex-col items-center justify-center rounded-[var(--radius-sm)] border p-2.5 text-center transition-all duration-200 cursor-pointer",
                  isActive
                    ? "border-accent bg-accent/15 text-foreground font-bold shadow-md ring-1 ring-accent"
                    : "border-border/60 bg-background/50 text-muted-foreground hover:border-border hover:text-foreground"
                )}
              >
                <Icon className={cn("size-4 mb-1", isActive ? "text-accent" : "text-muted-foreground")} />
                <span className="text-[length:var(--text-label)] leading-tight font-semibold truncate w-full">{preset.name}</span>
                <span className="text-[0.65rem] opacity-75 truncate w-full mt-0.5">{preset.tagline.split(" ")[0]}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* MAIN 3D DISPLAY STAGE */}
      <div
        ref={containerRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="relative flex min-h-[460px] sm:min-h-[520px] w-full items-center justify-center rounded-[var(--radius-card)] border border-border bg-deep/95 p-4 sm:p-8 overflow-hidden shadow-2xl"
      >
        {/* Cobalt Ambient Stage Glow */}
        <div
          className="pointer-events-none absolute inset-0 opacity-40 transition-opacity duration-500"
          style={{
            background: `radial-gradient(circle at 50% 40%, ${accentColor.hex}25 0%, transparent 70%)`,
          }}
        />

        {/* 3D Browser Container */}
        <motion.div
          animate={
            reduce
              ? undefined
              : {
                  rotateX: isRevealed ? 0 : tilt.rx,
                  rotateY: isRevealed ? 0 : tilt.ry,
                  scale: isRevealed ? 1.02 : 1,
                }
          }
          transition={{ type: "spring", stiffness: 180, damping: 22 }}
          style={{ perspective: 1200, transformStyle: "preserve-3d" }}
          className={cn(
            "relative w-full transition-all duration-300",
            viewDevice === "mobile" ? "max-w-[310px] aspect-[9/17.5]" : "max-w-[620px] aspect-[16/10.5]"
          )}
        >
          {/* SVG Connecting Lines & Traveling Light Pulses between exploded layers */}
          {!isRevealed && expFactor > 0.15 && (
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 size-full z-20 overflow-visible"
              style={{ transformStyle: "preserve-3d" }}
            >
              {/* Connecting lines */}
              <line x1="15%" y1="20%" x2="25%" y2="50%" stroke={accentColor.hex} strokeWidth="1.5" strokeDasharray="4 4" opacity="0.6" />
              <line x1="85%" y1="20%" x2="75%" y2="50%" stroke={accentColor.hex} strokeWidth="1.5" strokeDasharray="4 4" opacity="0.6" />
              <line x1="25%" y1="50%" x2="35%" y2="80%" stroke={accentColor.hex} strokeWidth="1.5" strokeDasharray="4 4" opacity="0.6" />
              <line x1="75%" y1="50%" x2="65%" y2="80%" stroke={accentColor.hex} strokeWidth="1.5" strokeDasharray="4 4" opacity="0.6" />

              {/* Light pulses */}
              {simStep === "pulse-l1" && (
                <circle cx="20%" cy="30%" r="5" fill={accentColor.hex} className="animate-ping" />
              )}
              {simStep === "pulse-l2" && (
                <circle cx="50%" cy="50%" r="6" fill={accentColor.hex} className="animate-pulse" />
              )}
              {simStep === "pulse-l3" && (
                <circle cx="50%" cy="75%" r="6" fill="#10b981" className="animate-pulse" />
              )}
            </svg>
          )}

          {/* LAYER 1: VISUAL WEBSITE INTERFACE (FRONT) */}
          <motion.div
            onClick={() => setSelectedLayer(1)}
            animate={{
              transform: `translate3d(0px, ${l1Y}px, ${l1Z}px)`,
              borderColor: selectedLayer === 1 ? accentColor.hex : "rgba(255, 255, 255, 0.15)",
              boxShadow:
                selectedLayer === 1
                  ? `0 20px 40px -10px ${accentColor.hex}50`
                  : "0 25px 50px -12px rgba(0, 0, 0, 0.6)",
            }}
            transition={{ type: "spring", stiffness: 220, damping: 24 }}
            className={cn(
              "absolute inset-0 z-30 flex flex-col overflow-hidden rounded-[var(--radius-card)] border backdrop-blur-xl cursor-pointer transition-all duration-300",
              themeMode === "dark" ? "bg-card/95 text-foreground" : "bg-white text-slate-900"
            )}
          >
            {/* Window Browser Header Bar */}
            <div
              className={cn(
                "flex items-center justify-between border-b px-3.5 py-2 text-[length:var(--text-label)]",
                themeMode === "dark" ? "border-border bg-secondary/80 text-muted-foreground" : "border-slate-200 bg-slate-100 text-slate-600"
              )}
            >
              <div className="flex items-center gap-1.5">
                <span className="size-2.5 rounded-full bg-red-500/80" />
                <span className="size-2.5 rounded-full bg-amber-500/80" />
                <span className="size-2.5 rounded-full bg-emerald-500/80" />
                <span className="ml-2 hidden sm:inline font-mono text-[0.65rem] opacity-75">Layer 1: Visual Interface</span>
              </div>

              {/* URL Bar */}
              <div className="flex items-center gap-1 rounded bg-background/60 px-2 py-0.5 font-mono text-[0.65rem] border border-border/40">
                <Lock className="size-2.5 text-emerald-400" />
                <span className="truncate max-w-[140px] sm:max-w-[200px]">https://{businessName.toLowerCase().replace(/\s+/g, "")}.com</span>
              </div>

              <div className="flex items-center gap-1">
                <span className="rounded bg-accent/20 px-1.5 py-0.5 text-[0.6rem] font-bold text-accent">UI</span>
              </div>
            </div>

            {/* Mini Website Body */}
            <div className="flex flex-1 flex-col p-3.5 sm:p-4 overflow-y-auto">
              {/* Mini Website Header */}
              <div className="flex items-center justify-between border-b border-border/40 pb-2.5">
                <div className="flex items-center gap-2">
                  <div className="size-5 rounded flex items-center justify-center font-bold text-[0.65rem] text-white shadow-sm" style={{ backgroundColor: accentColor.hex }}>
                    {businessName.charAt(0)}
                  </div>
                  <span className="font-bold text-[0.8rem] truncate max-w-[140px]">{businessName}</span>
                </div>
                <div className="flex items-center gap-2 text-[0.65rem] font-medium opacity-80">
                  <span className="hidden sm:inline">Services</span>
                  <span className="hidden sm:inline">About</span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      triggerSimulation();
                    }}
                    className="rounded-full px-2.5 py-1 text-[0.68rem] font-semibold text-white shadow-sm transition-transform hover:scale-105 active:scale-95"
                    style={{ backgroundColor: accentColor.hex }}
                  >
                    {currentPreset.actionText}
                  </button>
                </div>
              </div>

              {/* Mini Website Hero Banner */}
              <div className="mt-3 rounded-lg bg-secondary/40 p-3 border border-border/30">
                <span className="inline-block rounded-full bg-accent/15 px-2 py-0.5 text-[0.6rem] font-bold text-accent mb-1">
                  Live Custom Preview
                </span>
                <h4 className="text-[0.95rem] font-serif font-bold leading-tight truncate">{currentPreset.headline}</h4>
                <p className="mt-1 text-[0.72rem] opacity-75 line-clamp-2">{currentPreset.description}</p>
              </div>

              {/* Mini Website Service Cards */}
              <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
                {currentPreset.serviceItems.map((item, idx) => (
                  <div
                    key={idx}
                    onClick={(e) => {
                      e.stopPropagation();
                      triggerSimulation(item.name);
                    }}
                    className={cn(
                      "rounded-lg border p-2 text-left transition-all duration-200 cursor-pointer hover:border-accent group",
                      selectedSlot === item.name ? "border-accent bg-accent/10" : "border-border/50 bg-background/40"
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-[0.72rem] truncate">{item.name}</span>
                      <span className="text-[0.68rem] font-bold" style={{ color: accentColor.hex }}>
                        {item.price}
                      </span>
                    </div>
                    <p className="text-[0.62rem] opacity-70 mt-0.5 truncate">{item.desc}</p>
                  </div>
                ))}
              </div>

              {/* Interactive Booking Confirmation Toast on Layer 1 */}
              <AnimatePresence>
                {simStep === "confirmed" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="mt-3 flex items-center justify-between rounded-lg border border-emerald-500/50 bg-emerald-950/90 p-2.5 text-white text-[0.72rem] shadow-lg"
                  >
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="size-4 shrink-0 text-emerald-400" />
                      <div>
                        <p className="font-bold">{currentPreset.actionText} Confirmed!</p>
                        <p className="text-[0.65rem] opacity-90">{simLog?.msg}</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        triggerSimulation();
                      }}
                      className="rounded bg-emerald-600 px-2 py-1 text-[0.62rem] font-bold hover:bg-emerald-500"
                    >
                      Replay
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* LAYER 2: BOOKING CALENDAR & SCHEDULING ENGINE (MIDDLE) */}
          {!isRevealed && (
            <motion.div
              onClick={() => setSelectedLayer(2)}
              animate={{
                transform: `translate3d(0px, ${l2Y}px, ${l2Z}px)`,
                borderColor: selectedLayer === 2 ? accentColor.hex : "rgba(46, 91, 255, 0.4)",
                boxShadow:
                  selectedLayer === 2
                    ? `0 20px 40px -10px ${accentColor.hex}50`
                    : "0 20px 40px -15px rgba(0, 0, 0, 0.5)",
              }}
              transition={{ type: "spring", stiffness: 220, damping: 24 }}
              className="absolute inset-0 z-20 flex flex-col overflow-hidden rounded-[var(--radius-card)] border border-accent/40 bg-card/90 text-foreground backdrop-blur-xl cursor-pointer p-3.5 sm:p-4"
            >
              <div className="flex items-center justify-between border-b border-border pb-2">
                <div className="flex items-center gap-2">
                  <Calendar className="size-4 text-accent" />
                  <span className="font-bold text-[0.78rem]">Layer 2: {currentPreset.calendarTitle}</span>
                </div>
                <span className="rounded bg-accent/20 px-2 py-0.5 text-[0.62rem] font-bold text-accent">
                  Real-Time Sync
                </span>
              </div>

              {/* Sample Availability Slots */}
              <div className="mt-3 flex-1 flex flex-col justify-between">
                <p className="text-[0.68rem] text-muted-foreground">
                  Select a sample slot to send a cobalt pulse through to the database:
                </p>

                <div className="grid grid-cols-2 gap-2 my-2">
                  {currentPreset.sampleSlots.map((slot, idx) => {
                    const isSelected = selectedSlot === slot || (idx === 0 && !selectedSlot);
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          triggerSimulation(slot);
                        }}
                        className={cn(
                          "flex items-center justify-between rounded-lg border p-2 text-left text-[0.7rem] transition-all duration-200 cursor-pointer",
                          isSelected || (simStep === "pulse-l2" && idx === 0)
                            ? "border-accent bg-accent/20 text-foreground font-bold shadow-sm ring-1 ring-accent"
                            : "border-border/60 bg-secondary/40 text-muted-foreground hover:border-accent hover:text-foreground"
                        )}
                      >
                        <span className="truncate">{slot}</span>
                        <Clock className="size-3 shrink-0 text-accent" />
                      </button>
                    );
                  })}
                </div>

                <div className="rounded-lg bg-secondary/50 p-2 text-[0.65rem] text-muted-foreground flex items-center justify-between">
                  <span>Conflict Detection: Active</span>
                  <span className="font-bold text-emerald-400">0 Overlaps</span>
                </div>
              </div>
            </motion.div>
          )}

          {/* LAYER 3: CUSTOMER DATABASE & AUTOMATION (BACK) */}
          {!isRevealed && (
            <motion.div
              onClick={() => setSelectedLayer(3)}
              animate={{
                transform: `translate3d(0px, ${l3Y}px, ${l3Z}px)`,
                borderColor: selectedLayer === 3 ? accentColor.hex : "rgba(255, 255, 255, 0.1)",
                boxShadow:
                  selectedLayer === 3
                    ? `0 20px 40px -10px ${accentColor.hex}50`
                    : "0 15px 30px -15px rgba(0, 0, 0, 0.7)",
              }}
              transition={{ type: "spring", stiffness: 220, damping: 24 }}
              className="absolute inset-0 z-10 flex flex-col overflow-hidden rounded-[var(--radius-card)] border border-border/50 bg-deep/95 text-deep-foreground backdrop-blur-xl cursor-pointer p-3.5 sm:p-4"
            >
              <div className="flex items-center justify-between border-b border-border pb-2">
                <div className="flex items-center gap-2">
                  <Database className="size-4 text-emerald-400" />
                  <span className="font-bold text-[0.78rem]">Layer 3: Customer Database & Automation</span>
                </div>
                <span className="rounded bg-emerald-500/20 px-2 py-0.5 text-[0.62rem] font-bold text-emerald-400">
                  CRM Dispatch
                </span>
              </div>

              {/* Database Records Table */}
              <div className="mt-3 flex-1 flex flex-col justify-between overflow-hidden">
                <div className="w-full text-[0.65rem] text-left">
                  <div className="grid grid-cols-4 font-bold opacity-60 border-b border-border/40 pb-1.5">
                    <span>RECORD ID</span>
                    <span>{currentPreset.dbFields.col1.toUpperCase()}</span>
                    <span>{currentPreset.dbFields.col2.toUpperCase()}</span>
                    <span>STATUS</span>
                  </div>

                  {/* Sample Row 1 */}
                  <div className="grid grid-cols-4 py-1.5 border-b border-border/20 opacity-80">
                    <span className="font-mono text-accent">#REC-1001</span>
                    <span className="truncate">Dave Miller</span>
                    <span className="truncate">{currentPreset.serviceItems[0].name.split(" ")[0]}</span>
                    <span className="text-emerald-400 font-semibold">Active</span>
                  </div>

                  {/* Sample Row 2 (Live Simulated Record) */}
                  <div
                    className={cn(
                      "grid grid-cols-4 py-1.5 transition-colors duration-300 rounded",
                      simStep === "pulse-l3" || simStep === "confirmed" ? "bg-emerald-500/20 text-white font-bold" : "opacity-80"
                    )}
                  >
                    <span className="font-mono text-emerald-400">
                      {simLog?.id ?? currentPreset.sampleRecord.id}
                    </span>
                    <span className="truncate">{currentPreset.sampleRecord.c1}</span>
                    <span className="truncate">{currentPreset.sampleRecord.c2}</span>
                    <span className="text-emerald-400 font-semibold truncate">
                      {simStep === "pulse-l3" ? "Saving..." : currentPreset.sampleRecord.status}
                    </span>
                  </div>
                </div>

                {/* Workflow Status Bar */}
                <div className="rounded-lg bg-secondary/30 p-2 text-[0.62rem] flex items-center justify-between text-muted-foreground border border-border/20">
                  <span className="flex items-center gap-1.5">
                    <span className="size-2 rounded-full bg-emerald-400 animate-ping" />
                    Automated Workflow Dispatch Active
                  </span>
                  <span className="font-mono text-accent">[SIMULATED ACTION]</span>
                </div>
              </div>
            </motion.div>
          )}
        </motion.div>

        {/* Selected Layer Info Drawer Overlay */}
        <AnimatePresence>
          {selectedLayer && !isRevealed && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="absolute bottom-4 inset-x-4 sm:inset-x-8 z-40 rounded-[var(--radius-card)] border border-accent/40 bg-card/95 p-3.5 sm:p-4 text-foreground shadow-2xl backdrop-blur-md flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-accent/20 text-accent font-bold text-[0.9rem]">
                  L{selectedLayer}
                </div>
                <div>
                  <h4 className="font-serif font-bold text-[0.88rem] text-foreground">
                    {selectedLayer === 1 && "Layer 1: Visual Website Interface"}
                    {selectedLayer === 2 && "Layer 2: Interactive Booking Calendar"}
                    {selectedLayer === 3 && "Layer 3: Customer Database & Automation"}
                  </h4>
                  <p className="text-[length:var(--text-small)] text-muted-foreground mt-0.5">
                    {selectedLayer === 1 && "High-conversion front-end UI engineered for desktop & mobile visitors."}
                    {selectedLayer === 2 && "Real-time calendar scheduling engine handling conflict detection and availability."}
                    {selectedLayer === 3 && "Automated CRM database capturing leads, sending SMS text alerts, and triggering workflows."}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedLayer(null)}
                aria-label="Close layer details"
                className="rounded-full bg-secondary p-1.5 text-muted-foreground hover:text-foreground"
              >
                <Check className="size-4" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* FOOTER CONTROLS & CUSTOMIZATION PANEL */}
      <div className="kit-card p-4 sm:p-5 shadow-lg backdrop-blur-md flex flex-col gap-4">
        {/* Layer Explosion Slider & View Toggles */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border pb-4">
          {/* Assembled / Exploded Slider */}
          <div className="flex flex-1 items-center gap-3">
            <span className="text-[length:var(--text-label)] font-bold text-muted-foreground shrink-0 uppercase tracking-wider">
              Layer Separation
            </span>
            <input
              type="range"
              min="0"
              max="100"
              value={isRevealed ? 0 : explosion}
              disabled={isRevealed}
              onChange={(e) => setExplosion(Number(e.target.value))}
              aria-label="Layer separation exploded slider"
              className="h-2 flex-1 accent-accent cursor-pointer rounded-lg bg-secondary"
            />
            <span className="font-mono text-[length:var(--text-label)] font-bold text-accent shrink-0 w-12 text-right">
              {isRevealed ? "0%" : `${explosion}%`}
            </span>
          </div>

          {/* Quick Buttons: Reset & Viewport Toggles */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setExplosion(65);
                setIsRevealed(false);
                setSelectedLayer(null);
                setTilt({ rx: 14, ry: -12 });
              }}
              className="btn-secondary text-[length:var(--text-label)] py-1.5 px-3 inline-flex items-center gap-1.5"
            >
              <RotateCcw className="size-3.5" />
              Reset Layers
            </button>

            {/* Desktop / Mobile Switch */}
            <div className="flex rounded-full border border-border bg-secondary/50 p-0.5">
              <button
                type="button"
                onClick={() => setViewDevice("desktop")}
                className={cn(
                  "flex items-center gap-1 rounded-full px-2.5 py-1 text-[length:var(--text-label)] font-semibold transition-all",
                  viewDevice === "desktop" ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:text-foreground"
                )}
              >
                <Monitor className="size-3.5" />
                Desktop
              </button>
              <button
                type="button"
                onClick={() => setViewDevice("mobile")}
                className={cn(
                  "flex items-center gap-1 rounded-full px-2.5 py-1 text-[length:var(--text-label)] font-semibold transition-all",
                  viewDevice === "mobile" ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:text-foreground"
                )}
              >
                <Smartphone className="size-3.5" />
                Mobile
              </button>
            </div>
          </div>
        </div>

        {/* Live Customization Parameters */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {/* Business Name Input */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="engine-biz-name" className="text-[length:var(--text-label)] font-bold text-muted-foreground uppercase tracking-wider">
              Business Name
            </label>
            <input
              id="engine-biz-name"
              type="text"
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
              placeholder="Your Business Name"
              className="rounded-full border border-border bg-background px-3.5 py-1.5 text-[length:var(--text-small)] font-medium text-foreground outline-none focus:border-accent"
            />
          </div>

          {/* Accent Color Palette */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[length:var(--text-label)] font-bold text-muted-foreground uppercase tracking-wider">Accent Lighting</label>
            <div className="flex items-center gap-2 pt-0.5">
              {ACCENT_COLORS.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setAccentColor(c)}
                  aria-label={`Select accent color ${c.name}`}
                  className={cn(
                    "size-6 rounded-full transition-transform hover:scale-110 focus:outline-none",
                    c.bgClass,
                    accentColor.id === c.id && "ring-2 ring-white ring-offset-2 ring-offset-background scale-110"
                  )}
                />
              ))}
            </div>
          </div>

          {/* Light / Dark Mode Toggle */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[length:var(--text-label)] font-bold text-muted-foreground uppercase tracking-wider">Mini Site Theme</label>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setThemeMode("dark")}
                className={cn(
                  "flex-1 rounded-full border py-1.5 text-center text-[length:var(--text-label)] font-semibold transition-all",
                  themeMode === "dark"
                    ? "border-accent bg-accent/20 text-foreground"
                    : "border-border bg-background text-muted-foreground"
                )}
              >
                Dark Obsidian
              </button>
              <button
                type="button"
                onClick={() => setThemeMode("light")}
                className={cn(
                  "flex-1 rounded-full border py-1.5 text-center text-[length:var(--text-label)] font-semibold transition-all",
                  themeMode === "light"
                    ? "border-accent bg-accent/20 text-foreground"
                    : "border-border bg-background text-muted-foreground"
                )}
              >
                Warm White
              </button>
            </div>
          </div>
        </div>

        {/* FINAL REVEAL ACTION BUTTONS */}
        <div className="mt-2 border-t border-border pt-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            {!isRevealed ? (
              <button
                type="button"
                onClick={() => setIsRevealed(true)}
                className="btn-primary text-[length:var(--text-small)] py-2 px-5 inline-flex items-center gap-2 shadow-lg"
              >
                <Sparkles className="size-4" />
                <span>See My Website</span>
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <span className="text-[length:var(--text-small)] font-serif font-bold text-accent">Your business. Your website.</span>
                <button
                  type="button"
                  onClick={() => setIsRevealed(false)}
                  className="btn-secondary text-[length:var(--text-label)] py-1.5 px-3"
                >
                  Edit Layers
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={() => handlePresetSelect("services")}
              className="btn-secondary text-[length:var(--text-label)] py-1.5 px-3"
            >
              Reset
            </button>
          </div>

          <button
            type="button"
            onClick={handleTransferToEstimator}
            className="btn-primary text-[length:var(--text-small)] py-2 px-5 inline-flex items-center justify-center gap-2"
          >
            <span>Get an Estimate With This Setup</span>
            <ArrowRight className="size-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

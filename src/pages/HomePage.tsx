import HeroCardHand from "@/components/sections/hero/HeroCardHand";
import FeaturesToolStackList from "@/components/sections/features/FeaturesToolStackList";
import GalleryCardHandGrid from "@/components/sections/gallery/GalleryCardHandGrid";
import ProcessPillSteps from "@/components/sections/features/ProcessPillSteps";
import PricingTiltedCard from "@/components/sections/pricing/PricingTiltedCard";
import TestimonialQuoteGrid from "@/components/sections/testimonial/TestimonialQuoteGrid";
import FaqStickyBooking from "@/components/sections/faq/FaqStickyBooking";
import ContactBookingCard from "@/components/sections/contact/ContactBookingCard";
import LaunchfolioLoader from "@/components/kit/LaunchfolioLoader";

export default function HomePage() {
  return (
    <>
      <LaunchfolioLoader
        name="Caedmon Beckwith"
        role="Web Designer & Developer"
      />

      <div id="home" data-webild-section="HeroCardHand" data-webild-section-id="HeroCardHand-1" data-section="home" data-scene>
        <HeroCardHand
          introDelay={0.25}
          availability="Open for New Projects"
          titleQuiet="I build websites"
          title="that build businesses."
          descriptionLead="Independent web designer in Denver."
          description="Crafting high-performance digital environments that qualify leads and drive growth."
          primaryButton={{
            text: "Explore My Work",
            href: "#work",
            avatarSrc: "https://img.b2bpic.net/free-photo/close-up-portrait-attractive-male-model-color-flash-light_158595-5113.jpg",
            youText: "Caedmon Beckwith"
          }}
          images={[
            {
              src: "https://img.b2bpic.net/free-photo/close-up-accounting-sales-statistics-computer-display_482257-122982.jpg",
              alt: "computer monitor displaying business dashboard"
            },
            {
              src: "https://img.b2bpic.net/free-photo/modern-home-office-with-desktop-pc-monitor-displaying-business-analytics_482257-130255.jpg",
              alt: "computer monitor displaying business dashboard"
            },
            {
              src: "https://img.b2bpic.net/free-photo/ellipsis-three-dots-icon-left-side-with-white-background_187299-40040.jpg",
              alt: "computer monitor displaying data charts"
            },
            {
              src: "https://img.b2bpic.net/free-photo/modern-laptop-with-blank-white-screen-isolated-black-background-close-up_169016-62684.jpg",
              alt: "modern laptop with blank white screen"
            }
          ]}
        />
      </div>

      <div id="services" data-webild-section="FeaturesToolStackList" data-webild-section-id="FeaturesToolStackList-1" data-section="services">
        <FeaturesToolStackList
          titleQuiet="Featured Work"
          title="Problem-Oriented Design"
          toolsLabel="Technical Stack"
          tools={[
            {
              name: "Figma",
              icon: "figma"
            },
            {
              name: "Next.js",
              icon: "code-2"
            },
            {
              name: "TypeScript",
              icon: "terminal"
            },
            {
              name: "Tailwind",
              icon: "layout"
            },
            {
              name: "Analytics",
              icon: "bar-chart-2"
            },
            {
              name: "SEO",
              icon: "search"
            }
          ]}
          items={[
            {
              title: "Revora AI Booking",
              description: "Automated appointment booking and customer management designed to eliminate churn during client onboarding.",
              icon: "calendar-check",
              href: "#work"
            },
            {
              title: "Hustle Field Guide",
              description: "Searchable resource hub and structured checklists that organize complex content for quick user discovery.",
              icon: "search",
              href: "#work"
            },
            {
              title: "Signal Quarry",
              description: "Automated lead discovery and qualification dashboard built to streamline sales pipeline evaluation.",
              icon: "filter",
              href: "#work"
            },
            {
              title: "Handsfree Control",
              description: "Focused command architecture built with a zero-leak data philosophy and clean user experience.",
              icon: "shield-check",
              href: "#work"
            }
          ]}
        />
      </div>

      <div id="work" data-webild-section="GalleryCardHandGrid" data-webild-section-id="GalleryCardHandGrid-1" data-section="work" data-scene data-gallery>
        <GalleryCardHandGrid
          titleQuiet="Selected Works"
          title="Featured Projects"
          items={[
            {
              title: "Revora AI",
              category: "Booking & Management",
              imageSrc: "https://img.b2bpic.net/free-photo/modern-workspace-with-analytical-data-dashboards-displayed-devices_482257-126633.jpg",
              imageAlt: "laptop displaying data charts",
              href: "#work"
            },
            {
              title: "Hustle Field Guide",
              category: "Resource Platform",
              imageSrc: "https://img.b2bpic.net/free-photo/closeup-computer-keyboard_53876-32212.jpg",
              imageAlt: "close up of computer keyboard",
              href: "#work"
            },
            {
              title: "Signal Quarry",
              category: "Lead Discovery",
              imageSrc: "https://img.b2bpic.net/free-photo/notebook-office-desk-used-by-hr-expert-vetting-applicants_482257-106882.jpg",
              imageAlt: "Notebook on office desk used by HR expert vetting applicants",
              href: "#work"
            },
            {
              title: "Handsfree",
              category: "AI Command Center",
              imageSrc: "https://img.b2bpic.net/free-vector/fui-gui-3d-vector-landscape-scan-grid-abstract-futuristic-background-scifi-hitech-design_1217-5841.jpg",
              imageAlt: "FUI GUI 3D Vector Landscape Scan Grid Abstract futuristic background SciFi HiTech design",
              href: "#work"
            }
          ]}
          viewAll={{
            text: "Explore All Work",
            href: "#work"
          }}
        />
      </div>

      <div id="process-pill-steps" data-webild-section="ProcessPillSteps" data-webild-section-id="ProcessPillSteps-1" data-section="process-pill-steps">
        <ProcessPillSteps
          titleQuiet="Methodology"
          title="Execution Framework"
          descriptionLead="Built for measurable performance."
          description="A disciplined design process engineered to convert visitors into qualified business leads with clarity."
          ariaLabel="Development process steps"
          items={[
            {
              title: "Discovery & Alignment",
              description: "We analyze business targets, audience intent, and conversion priorities before drawing a single grid line.",
              icon: "Target"
            },
            {
              title: "Editorial Architecture",
              description: "Establishing custom typography, deliberate whitespace, and structured content models tailored to your brand.",
              icon: "Layout"
            },
            {
              title: "High Speed Build",
              description: "Developing clean, lightweight code that loads instantly and ranks reliably across search engines.",
              icon: "Code2"
            },
            {
              title: "Launch & Growth",
              description: "Deploying with complete tracking, seamless form integrations, and ongoing conversion optimizations.",
              icon: "Rocket"
            }
          ]}
        />
      </div>

      <div id="pricing" data-webild-section="PricingTiltedCard" data-webild-section-id="PricingTiltedCard-1" data-section="pricing">
        <PricingTiltedCard
          titleQuiet="Transparent investment."
          title="High-impact web design."
          noteLead="Direct senior designer access."
          note="Every site is custom crafted in Denver to turn qualified visitors into loyal clients."
          pitch={{
            badge: "Availability",
            quiet: "Direct engagement with",
            text: "one dedicated designer and lead engineer.",
            status: "1 client slot open",
            title: "Reserve your build",
            description: "Fixed-timeline website design and development with focus on speed, structure, and direct business results."
          }}
          plan={{
            name: "Full Website Sprint",
            descriptionLead: "Complete custom website build.",
            description: "End-to-end design, editorial typography, mobile optimization, and conversion engineering tailored for your business.",
            price: "$6,800",
            period: "flat rate",
            features: [
              "Custom editorial design",
              "Responsive mobile layout",
              "Performance optimization",
              "Technical SEO foundation",
              "Content management setup",
              "Two-week turnaround"
            ],
            cta: {
              text: "Start a Project",
              href: "#contact-booking-card"
            }
          }}
          altPlan={{
            name: "Design Audit",
            descriptionLead: "Strategy & performance review.",
            description: "Thorough breakdown of your current site with recommendations to improve conversions and typography.",
            features: [
              "Full website UX teardown",
              "Conversion bottleneck review",
              "Actionable wireframe ideas",
              "60-minute strategy session"
            ],
            cta: {
              text: "Request Audit",
              href: "#contact-booking-card"
            }
          }}
        />
      </div>

      <div id="testimonial-quote-grid-1" data-webild-section="TestimonialQuoteGrid" data-webild-section-id="TestimonialQuoteGrid-1" data-section="testimonial-quote-grid-1">
        <TestimonialQuoteGrid
          titleQuiet="Client feedback"
          title="Built for impact."
          proofLabel="2x Conversion Rate"
          items={[
            {
              quote: "The most professional, conversion-focused interface we've ever launched. Absolute precision.",
              highlight: "Absolute precision.",
              name: "Callum Henderson",
              role: "Client Success Lead, Revora AI",
              imageSrc: "https://img.b2bpic.net/free-photo/young-joyful-businessman-classic-black-jacket-white-shirt-with-wireless-earphones-happily-looking-camera-with-laptop-hands-outdoor_574295-5820.jpg",
              imageAlt: "Young joyful businessman in classic black jacket and white shirt with wireless earphones happily looking in camera with laptop in hands outdoor"
            },
            {
              quote: "Caedmon turned our complex directory into a clean editorial experience. Our search traffic doubled in weeks.",
              highlight: "clean editorial experience.",
              name: "Leah Brooks",
              role: "Founder, Hustle Field Guide",
              imageSrc: "https://img.b2bpic.net/free-photo/medium-shot-smiley-woman-with-coffee-cup_23-2149412558.jpg",
              imageAlt: "Medium shot smiley woman with coffee cup"
            },
            {
              quote: "The asymmetric layout and high contrast design immediately set us apart from standard sales platforms.",
              highlight: "immediately set us apart",
              name: "Connor Shaw",
              role: "Product Lead, Signal Quarry",
              imageSrc: "https://img.b2bpic.net/free-photo/handsome-businesman-summer-city_1157-25619.jpg",
              imageAlt: "Handsome businesman in a summer city"
            },
            {
              quote: "Working directly with an independent developer in Denver delivered better speed and quality than any agency.",
              highlight: "delivered better speed and quality",
              name: "Katie Sullivan",
              role: "Operations Lead, Handsfree",
              imageSrc: "https://img.b2bpic.net/free-photo/business-woman-with-headsets-working-with-computer-office-customer-service-assistant-working-officewoman-operator-working-with-headsets-laptop-telemarketing-customer-service-callcenter_657921-1735.jpg",
              imageAlt: "Business woman with headsets working with computer at office Customer service assistant working in officewoman operator working with headsets and laptop at telemarketing customer service callcenter"
            },
            {
              quote: "Every detail was calculated to drive booked consultations. The mobile typography is remarkably crisp.",
              highlight: "drive booked consultations.",
              name: "Andre Barnes",
              role: "Principal, Denver Design Co",
              imageSrc: "https://img.b2bpic.net/free-photo/medium-shot-man-posing-near-window_23-2148718061.jpg",
              imageAlt: "Medium shot man posing near window"
            },
            {
              quote: "Our new site communicates our value instantly. High performance design that actually builds the business.",
              highlight: "communicates our value instantly.",
              name: "Imogen Hughes",
              role: "Founder, Highline Studio",
              imageSrc: "https://img.b2bpic.net/free-photo/front-view-businesswoman-posing-with-notepad-outdoors_23-2148692468.jpg",
              imageAlt: "Front view of businesswoman posing with notepad outdoors"
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="FaqStickyBooking" data-webild-section-id="FaqStickyBooking-1" data-section="contact">
        <FaqStickyBooking
          titleQuiet="Inquiry"
          title="Common Questions"
          items={[
            {
              title: "What is the typical timeline for a custom site?",
              description: "Most custom projects take 4 to 8 weeks from strategic kickoff to launch, depending on scope and business goals."
            },
            {
              title: "Can we meet in person in Denver?",
              description: "Yes, I am based in Denver, Colorado and always open to local client meetings for strategy sessions."
            },
            {
              title: "Do you offer ongoing maintenance and support?",
              description: "Yes, I provide dedicated support and maintenance packages for all launched websites to ensure continuous high performance."
            },
            {
              title: "How do concept demos transition into a final build?",
              description: "You select your business goal, explore the tailored layout concept, and we build your site around proven conversion patterns."
            }
          ]}
          booking={{
            titleQuiet: "Direct access",
            title: "Start your project today.",
            description: "Schedule a conversation to review your goals and build a conversion-driven website.",
            imageSrc: "https://img.b2bpic.net/free-photo/portrait-asmr-artist-uses-quality-mic-studio-anti-stress-video_482257-124195.jpg",
            imageAlt: "Portrait of ASMR artist uses quality mic in studio to do anti stress video",
            cta: {
              text: "Start a Project",
              href: "#contact-booking-card"
            }
          }}
        />
      </div>

      <div id="contact-booking-card" data-webild-section="ContactBookingCard" data-webild-section-id="ContactBookingCard-1" data-section="contact-booking-card">
        <ContactBookingCard
          title="Build Something Like This"
          fields={{
            name: "Full Name",
            email: "Email Address",
            message: "Tell me about your business and goals"
          }}
          submitText="Submit Inquiry"
          successText="Inquiry received. I will reply within 24 hours."
          sendingText="Sending inquiry..."
          errorText="Submission failed. Please try again."
          cardTitle="Schedule Discovery Call"
          cta={{
            text: "Schedule Discovery",
            href: "#contact"
          }}
        />
      </div>
    </>
  );
}

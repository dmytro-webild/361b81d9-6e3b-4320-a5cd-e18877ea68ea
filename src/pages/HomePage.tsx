import HeroCardHand from "@/components/sections/hero/HeroCardHand";
import AboutSection from "@/components/sections/about/AboutSection";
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
        role="Independent Web Designer & Developer"
      />

      <div id="home" data-webild-section="HeroCardHand" data-webild-section-id="HeroCardHand-1" data-section="home" data-scene>
        <HeroCardHand
          introDelay={0.25}
          availability="Accepting New Projects • Denver & Remote Nationwide"
          titleQuiet="I build websites"
          title="that build businesses."
          descriptionLead="Independent web designer & developer in Denver, Colorado."
          description="Combining modern development frameworks, AI-assisted development, and automation to build practical digital tools and websites for businesses nationwide."
          primaryButton={{
            text: "Explore My Work",
            href: "#work"
          }}
          secondaryButton={{
            text: "Free Consultation",
            href: "#contact-booking-card"
          }}
          images={[
            {
              src: "https://img.b2bpic.net/free-photo/close-up-accounting-sales-statistics-computer-display_482257-122982.jpg",
              alt: "computer monitor displaying business dashboard"
            },
            {
              src: "https://img.b2bpic.net/free-photo/modern-home-office-with-desktop-pc-monitor-displaying-business-analytics_482257-130255.jpg",
              alt: "computer monitor displaying business analytics"
            },
            {
              src: "https://img.b2bpic.net/free-photo/ellipsis-three-dots-icon-left-side-with-white-background_187299-40040.jpg",
              alt: "clean interface layout"
            },
            {
              src: "https://img.b2bpic.net/free-photo/modern-laptop-with-blank-white-screen-isolated-black-background-close-up_169016-62684.jpg",
              alt: "modern laptop showcasing responsive web design"
            }
          ]}
        />
      </div>

      <div id="about" data-webild-section="AboutSection" data-webild-section-id="AboutSection-1" data-section="about">
        <AboutSection />
      </div>

      <div id="services" data-webild-section="FeaturesToolStackList" data-webild-section-id="FeaturesToolStackList-1" data-section="services">
        <FeaturesToolStackList
          titleQuiet="Capabilities"
          title="Practical Digital Solutions"
          toolsLabel="Development & Tooling"
          tools={[
            {
              name: "TypeScript",
              icon: "terminal"
            },
            {
              name: "React",
              icon: "code-2"
            },
            {
              name: "Tailwind CSS",
              icon: "layout"
            },
            {
              name: "AI & Automation",
              icon: "cpu"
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
              description: "Automated appointment booking and customer management designed to simplify scheduling and client onboarding.",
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
              description: "Private command architecture built with a zero-leak data philosophy and clean user experience.",
              icon: "shield-check",
              href: "#work"
            }
          ]}
        />
      </div>

      <div id="work" data-webild-section="GalleryCardHandGrid" data-webild-section-id="GalleryCardHandGrid-1" data-section="work" data-scene data-gallery>
        <GalleryCardHandGrid
          titleQuiet="Portfolio"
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
            href: "#contact-booking-card"
          }}
        />
      </div>

      <div id="process-pill-steps" data-webild-section="ProcessPillSteps" data-webild-section-id="ProcessPillSteps-1" data-section="process-pill-steps">
        <ProcessPillSteps
          titleQuiet="Methodology"
          title="Execution Framework"
          descriptionLead="Built for speed, clarity, and performance."
          description="A disciplined design process engineered to transform visitors into qualified business leads with approachable design."
          ariaLabel="Development process steps"
          items={[
            {
              title: "Discovery & Free Estimate",
              description: "We analyze your business targets, audience needs, and operational workflow to provide a clear starting estimate.",
              icon: "Target"
            },
            {
              title: "Content & Editorial Design",
              description: "Structuring custom typography, clean spacing, and modern UI components tailored to your brand goals.",
              icon: "Layout"
            },
            {
              title: "Modern Build & Automation",
              description: "Writing lightweight, responsive code with automated form handling, fast page loads, and solid SEO fundamentals.",
              icon: "Code2"
            },
            {
              title: "Launch & Optional Support",
              description: "Deploying your site with full mobile responsiveness, verified forms, and optional ongoing monthly maintenance.",
              icon: "Rocket"
            }
          ]}
        />
      </div>

      <div id="pricing" data-webild-section="PricingTiltedCard" data-webild-section-id="PricingTiltedCard-1" data-section="pricing">
        <PricingTiltedCard
          titleQuiet="Transparent Investment"
          title="Services & Starting Estimates"
          noteLead="All prices are starting estimates."
          note="Final project cost is subject to scope. Free initial consultations and estimates for all projects."
          services={[
            {
              name: "Landing Pages",
              price: "$199",
              description: "High-conversion single page designed to present your offer clearly and generate business inquiries."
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
              description: "Full online storefront with product catalog, shopping cart experience, and secure checkout."
            },
            {
              name: "Custom Web Applications",
              price: "$1,499",
              description: "Tailored web tools, dashboards, and automated workflows engineered for your business operations."
            }
          ]}
          maintenancePlans={[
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
          ]}
        />
      </div>

      <div id="principles" data-webild-section="TestimonialQuoteGrid" data-webild-section-id="TestimonialQuoteGrid-1" data-section="principles">
        <TestimonialQuoteGrid
          titleQuiet="Core Principles"
          title="Why Work With an Independent Developer"
          proofLabel="Direct Collaboration"
        />
      </div>

      <div id="contact" data-webild-section="FaqStickyBooking" data-webild-section-id="FaqStickyBooking-1" data-section="contact">
        <FaqStickyBooking
          titleQuiet="Inquiries & FAQ"
          title="Frequently Asked Questions"
          items={[
            {
              title: "What services do you offer and what are your starting prices?",
              description: "I offer custom web design and development starting at $199 for Landing Pages, $299 for Redesigns, $399 for Business Websites, $699 for Professional Websites, $899 for Booking Websites, $1,199 for E-commerce, and $1,499 for Custom Web Applications. All prices are starting estimates subject to project scope."
            },
            {
              title: "Do you offer ongoing monthly website maintenance?",
              description: "Yes, I offer two optional monthly plans: Essential ($29/month) for basic checks and minor fixes, and Professional ($59/month) for regular software updates, performance checks, and proactive maintenance."
            },
            {
              title: "Are you available for remote projects outside Colorado?",
              description: "Yes! I am based in Denver, Colorado and work with small businesses and clients remotely nationwide. Local clients in Denver can also meet in person for strategic kickoff sessions."
            },
            {
              title: "How do free consultations and estimates work?",
              description: "Every project starts with a free, no-obligation consultation. We discuss your business goals, required functionality, and timeline, and I provide a clear, scope-based starting estimate."
            },
            {
              title: "How does your background with Doorstep Detailing help my website?",
              description: "Having founded and operated my own mobile detailing business, Doorstep Detailing, I understand client communication, scheduling bottlenecks, and marketing realities firsthand. I build websites that solve practical operational challenges."
            }
          ]}
          booking={{
            titleQuiet: "Direct access",
            title: "Get a Free Estimate",
            description: "Contact me today via call, email, or form. I reply within 24 hours with a scope-based estimate.",
            imageSrc: "https://img.b2bpic.net/free-photo/unwell-leader-taking-painkiller-ease-pain-due-overload-burnout_482257-116824.jpg",
            imageAlt: "Unwell leader taking a painkiller to ease the pain due to overload and burnout",
            cta: {
              text: "Let's work together",
              href: "#contact-booking-card"
            }
          }}
        />
      </div>

      <div id="contact-booking-card" data-webild-section="ContactBookingCard" data-webild-section-id="ContactBookingCard-1" data-section="contact-booking-card">
        <ContactBookingCard
          titleQuiet="Get in Touch"
          title="Let's work together"
          fields={{
            name: "Name",
            email: "Email",
            message: "Tell me about your project"
          }}
          submitText="Send message"
          successText="Inquiry received. I will reply within 24 hours."
          sendingText="Sending inquiry..."
          errorText="Submission failed. Please try again."
          cardQuiet="Direct Contact"
          cardTitle="Caedmon Beckwith"
          cardDescription="Independent Web Designer & Developer in Denver, Colorado. Available for remote projects nationwide."
        />
      </div>
    </>
  );
}

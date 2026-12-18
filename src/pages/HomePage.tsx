import HeroCardHand from "@/components/sections/hero/HeroCardHand";
import GalleryCardHandGrid from "@/components/sections/gallery/GalleryCardHandGrid";
import FeaturesToolStackList from "@/components/sections/features/FeaturesToolStackList";
import AboutSection from "@/components/sections/about/AboutSection";
import PricingTiltedCard from "@/components/sections/pricing/PricingTiltedCard";
import ProcessPillSteps from "@/components/sections/features/ProcessPillSteps";
import FaqStickyBooking from "@/components/sections/faq/FaqStickyBooking";
import ContactBookingCard from "@/components/sections/contact/ContactBookingCard";
import LaunchfolioLoader from "@/components/kit/LaunchfolioLoader";

export default function HomePage() {
  const revoraImg = "https://storage.googleapis.com/webild/users/user_3NIHIJ4rRnY7IEdeBlDBgPR8Y95/uploaded-1797575025880-fdoypwmc.png";
  const hustleImg = "https://storage.googleapis.com/webild/users/user_3NIHIJ4rRnY7IEdeBlDBgPR8Y95/uploaded-1797581208893-g57gndm0.png";
  const retailImg = "https://storage.googleapis.com/webild/users/user_3NIHIJ4rRnY7IEdeBlDBgPR8Y95/uploaded-1797575055632-linf96zs.png";
  const eventsImg = "https://storage.googleapis.com/webild/users/user_3NIHIJ4rRnY7IEdeBlDBgPR8Y95/uploaded-1797575066565-bwpt7e1c.png";
  const foodImg = "https://storage.googleapis.com/webild/users/user_3NIHIJ4rRnY7IEdeBlDBgPR8Y95/uploaded-1797575077308-sg5efxw1.png";
  const portraitImg = "https://storage.googleapis.com/webild/users/user_3NIHIJ4rRnY7IEdeBlDBgPR8Y95/uploaded-1797573332160-zgsr7sfa.jpg";

  return (
    <>
      <LaunchfolioLoader
        name="Caedmon Beckwith"
        role="Independent Web Designer & Developer"
      />

      {/* 1. HERO */}
      <div id="home" data-webild-section="HeroCardHand" data-webild-section-id="HeroCardHand-1" data-section="home" data-scene>
        <HeroCardHand
          introDelay={0.25}
          availability="Websites from $199 • Denver & Remote Nationwide"
          titleQuiet="I build websites"
          title="that build businesses."
          descriptionLead="I'm Caedmon, an independent web designer based in Denver, Colorado."
          description="I build websites, booking systems and digital tools that help small businesses attract customers and simplify everyday work."
          primaryButton={{
            text: "Explore My Work",
            href: "#work"
          }}
          secondaryButton={{
            text: "Get a Free Estimate",
            href: "#contact-booking-card"
          }}
          images={[
            {
              src: revoraImg,
              alt: "Revora AI Booking OS interface showing automated scheduling"
            },
            {
              src: hustleImg,
              alt: "Hustle Field Guide Atlas Edition cream interface"
            },
            {
              src: retailImg,
              alt: "Retail and E-Commerce demonstration template interface"
            },
            {
              src: eventsImg,
              alt: "Events and Rentals demonstration template interface"
            }
          ]}
        />
      </div>

      {/* 2. FEATURED PROJECTS */}
      <div id="work" data-webild-section="GalleryCardHandGrid" data-webild-section-id="GalleryCardHandGrid-1" data-section="work" data-scene data-gallery>
        <GalleryCardHandGrid
          titleQuiet="Portfolio"
          title="Featured Projects & Demos"
          items={[
            {
              id: "revora-ai",
              title: "Revora AI",
              category: "Booking & Customer Management OS",
              description: "Automated booking and customer intake platform engineered specifically for local service providers.",
              imageSrc: revoraImg,
              imageAlt: "Revora AI Booking OS interface showing automated scheduling and customer management",
              href: "https://www.revoraautomations.com",
              isDemo: false,
              caseStudy: {
                problem: "Service businesses lose revenue and client trust when appointment booking requires manual back-and-forth phone calls or delayed email responses.",
                designChoices: "Dark-mode high-contrast interface built with focused typography, instant time-slot selection, clear service pricing, and zero-friction client onboarding.",
                visitorCapabilities: "Visitors can select service packages, check real-time availability, schedule appointments, submit intake forms, and receive automated SMS/email confirmations.",
                keyFeature: "Automated booking engine synchronizes schedule availability, manages customer intake forms, and eliminates scheduling friction completely."
              }
            },
            {
              id: "hustle-field-guide",
              title: "Hustle Field Guide",
              category: "Searchable Business Resource & Catalog",
              description: "Comprehensive digital catalog featuring 1,000+ cataloged business ideas with cost and time breakdown tools.",
              imageSrc: hustleImg,
              imageAlt: "Hustle Field Guide Atlas Edition cream interface showing catalog of side hustle ideas",
              href: "https://www.hustlefieldguide.com",
              isDemo: false,
              caseStudy: {
                problem: "Aspiring business owners get overwhelmed searching for vetted business ideas without realistic startup cost estimates or execution steps.",
                designChoices: "Warm cream editorial layout inspired by classic field guides, optimized for fast filtering, clear metric callouts, and step-by-step checklists.",
                visitorCapabilities: "Visitors can filter 1,000+ business ideas by startup budget, weekly time commitment, and difficulty level, and download actionable launch checklists.",
                keyFeature: "Side-by-side comparison engine enables users to instantly filter and evaluate business ideas by initial budget and required weekly hours."
              }
            },
            {
              id: "retail-ecommerce",
              title: "Retail & E-Commerce",
              category: "Storefront & Catalog Template",
              description: "Modern online storefront layout featuring product collections, shopping cart experience, and structured checkout workflow.",
              imageSrc: retailImg,
              imageAlt: "Retail and E-Commerce demonstration template storefront interface",
              href: "https://client-demo-03-retail-and-e-commerce-wi8t0z.freebuff.site",
              isDemo: true
            },
            {
              id: "events-rentals",
              title: "Events & Rentals",
              category: "Venue & Equipment Rental Template",
              description: "Event venue showcase and rental presentation template designed for space providers and equipment coordinators.",
              imageSrc: eventsImg,
              imageAlt: "Events and Rentals demonstration template venue booking interface",
              href: "https://client-demo-06-events-and-rentals-5diddc.freebuff.site",
              isDemo: true
            },
            {
              id: "food-hospitality",
              title: "Food & Hospitality",
              category: "Restaurant & Dining Web Template",
              description: "Hospitality web layout featuring interactive digital menus, location details, and online reservation inquiries.",
              imageSrc: foodImg,
              imageAlt: "Food and Hospitality demonstration template digital menu interface",
              href: "https://client-demo-04-food-and-hospitality-r4gkyk.freebuff.site",
              isDemo: true
            }
          ]}
          viewAll={{
            text: "Get a Free Estimate",
            href: "#contact-booking-card"
          }}
        />
      </div>

      {/* 3. SERVICES */}
      <div id="services" data-webild-section="FeaturesToolStackList" data-webild-section-id="FeaturesToolStackList-1" data-section="services">
        <FeaturesToolStackList
          titleQuiet="Client Solutions"
          title="What You Can Hire Me to Build"
          toolsLabel="Development Stack & Tooling"
          tools={[
            { name: "React", icon: "code-2" },
            { name: "TypeScript", icon: "terminal" },
            { name: "Tailwind CSS", icon: "layout" },
            { name: "Vite", icon: "zap" },
            { name: "Convex", icon: "database" },
            { name: "GitHub", icon: "github" },
            { name: "Freebuff", icon: "layers" },
            { name: "n8n", icon: "git-merge" },
            { name: "AI & Automation", icon: "cpu" }
          ]}
          items={[
            {
              title: "Landing Pages (From $199)",
              description: "High-conversion single-page websites designed to present your offer clearly and generate business inquiries.",
              icon: "panel-top"
            },
            {
              title: "Business & Professional Websites (From $399–$699)",
              description: "Custom multi-page sites with clean editorial typography, service breakdowns, and lead capture forms.",
              icon: "globe"
            },
            {
              title: "Booking & Scheduling Systems (From $899)",
              description: "Integrated online scheduling, calendar sync, and automated customer booking workflows for service providers.",
              icon: "calendar-check"
            },
            {
              title: "E-Commerce Storefronts (From $1,199)",
              description: "Full online storefront with product catalog management, shopping cart experience, and secure payment checkout.",
              icon: "shopping-bag"
            },
            {
              title: "Custom Web Applications (From $1,499)",
              description: "Tailored web tools, dashboards, client portals, and automated workflows engineered for business operations.",
              icon: "code-2"
            },
            {
              title: "Website Redesigns (From $299)",
              description: "Modern overhaul of your current site to improve performance, mobile layout, and visual identity.",
              icon: "refresh-cw"
            }
          ]}
        />
      </div>

      {/* 4. ABOUT */}
      <div id="about" data-webild-section="AboutSection" data-webild-section-id="AboutSection-1" data-section="about">
        <AboutSection />
      </div>

      {/* 5. PRICING AND ESTIMATOR */}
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

      {/* 6. PROCESS */}
      <div id="process" data-webild-section="ProcessPillSteps" data-webild-section-id="ProcessPillSteps-1" data-section="process">
        <ProcessPillSteps
          titleQuiet="Methodology & Turnaround"
          title="Project Timelines & Process"
          descriptionLead="Clear expectations from estimate to launch."
          description="A disciplined development workflow engineered to deliver high-performance websites within transparent timeframes."
          ariaLabel="Development process steps"
          items={[
            {
              title: "Discovery & Free Consultation (1–2 Days)",
              description: "Free initial consultation to review your business goals, required functionality, and scope for a clear starting estimate.",
              icon: "Target"
            },
            {
              title: "Landing Pages (3–5 Business Days)",
              description: "High-conversion single-page websites structured for quick turnaround, responsive layout, and lead generation.",
              icon: "Layout"
            },
            {
              title: "Standard Websites (1–3 Weeks)",
              description: "Multi-page business websites with service breakdowns, editorial typography, automated forms, and SEO fundamentals.",
              icon: "Code2"
            },
            {
              title: "Advanced Websites & Apps (3–6 Weeks)",
              description: "Custom web applications, e-commerce storefronts, or booking platforms tailored to your operational requirements.",
              icon: "Rocket"
            }
          ]}
        />
      </div>

      {/* 7. FAQ */}
      <div id="faq" data-webild-section="FaqStickyBooking" data-webild-section-id="FaqStickyBooking-1" data-section="faq">
        <FaqStickyBooking
          titleQuiet="Inquiries & Terms"
          title="Business Policies & FAQ"
          items={[
            {
              title: "What are your payment terms and deposit requirements?",
              description: "Projects require a 30% upfront deposit before work begins, with the remaining 70% due prior to final launch. Three revision rounds are included with every project. Additional revisions beyond three rounds are billed at $35/hour."
            },
            {
              title: "What is your refund policy?",
              description: "Full refunds are provided if requested before work officially begins. Once work has commenced, proportional refunds are calculated based on completed milestones for any unfinished work."
            },
            {
              title: "What are your estimated project turnaround times?",
              description: "Landing pages: 3–5 business days. Standard websites: 1–3 weeks. Advanced websites: 3–6 weeks. Custom web applications: individually estimated based on scope and requirements. All timelines depend on project complexity and prompt client feedback."
            },
            {
              title: "Do you offer consultations and serve clients outside Colorado?",
              description: "Yes, initial consultations and estimates are always free. I serve clients remotely nationwide across the United States. For clients in Colorado, in-person consultations are available within a reasonable driving distance."
            },
            {
              title: "How does your background with Doorstep Detailing help my website?",
              description: "Having founded and operated my own mobile detailing business, Doorstep Detailing, I understand customer communication, scheduling bottlenecks, marketing, and daily business operations firsthand. I build websites that solve real practical challenges."
            }
          ]}
          booking={{
            titleQuiet: "Direct access",
            title: "Get a Free Estimate",
            description: "Contact me today via call, email, or form. I reply within 24 hours with a scope-based estimate.",
            imageSrc: portraitImg,
            imageAlt: "Caedmon Beckwith",
            cta: {
              text: "Let's work together",
              href: "#contact-booking-card"
            }
          }}
        />
      </div>

      {/* 8. CONTACT */}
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

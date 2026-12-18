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
  const revoraImg = "https://storage.googleapis.com/webild/users/user_3NIHIJ4rRnY7IEdeBlDBgPR8Y95/uploaded-1797575025880-fdoypwmc.png";
  const hustleImg = "https://storage.googleapis.com/webild/users/user_3NIHIJ4rRnY7IEdeBlDBgPR8Y95/uploaded-1797575036524-qa4ud5rg.png";
  const portraitImg = "https://storage.googleapis.com/webild/users/user_3NIHIJ4rRnY7IEdeBlDBgPR8Y95/uploaded-1797573332160-zgsr7sfa.jpg";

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
              src: revoraImg,
              alt: "Revora AI Booking OS dark green interface"
            },
            {
              src: hustleImg,
              alt: "Hustle Field Guide Atlas Edition cream interface"
            },
            {
              src: "https://img.b2bpic.net/free-psd/pop-up-shop-template-design_23-2150955485.jpg",
              alt: "Pop up shop template design"
            },
            {
              src: "https://img.b2bpic.net/free-psd/flat-design-new-year-landing-page_23-2149932350.jpg",
              alt: "Flat design new year landing page"
            }
          ]}
        />
      </div>

      <div id="about" data-webild-section="AboutSection" data-webild-section-id="AboutSection-1" data-section="about">
        <AboutSection />
      </div>

      <div id="services" data-webild-section="FeaturesToolStackList" data-webild-section-id="FeaturesToolStackList-1" data-section="services">
        <FeaturesToolStackList
          titleQuiet="Capabilities & Tooling"
          title="Development & Technology Stack"
          toolsLabel="Technologies & Tools Used"
          tools={[
            {
              name: "React",
              icon: "code-2"
            },
            {
              name: "TypeScript",
              icon: "terminal"
            },
            {
              name: "Tailwind CSS",
              icon: "layout"
            },
            {
              name: "Vite",
              icon: "zap"
            },
            {
              name: "Convex",
              icon: "database"
            },
            {
              name: "GitHub",
              icon: "github"
            },
            {
              name: "Freebuff",
              icon: "layers"
            },
            {
              name: "n8n",
              icon: "git-merge"
            },
            {
              name: "AI & Automation",
              icon: "workflow"
            }
          ]}
          items={[
            {
              title: "Revora AI",
              description: "Automated appointment booking and customer management system engineered for service businesses.",
              icon: "calendar-check",
              href: "https://www.revoraautomations.com"
            },
            {
              title: "Hustle Field Guide",
              description: "Searchable side hustle resource platform with 1,000 catalogued ideas, real starting costs, and step-by-step plans.",
              icon: "search",
              href: "https://www.hustlefieldguide.com"
            },
            {
              title: "Retail & E-Commerce (Demonstration Template)",
              description: "Modern online storefront layout featuring product collections, shopping cart experience, and structured checkout.",
              icon: "shopping-bag",
              href: "https://client-demo-03-retail-and-e-commerce-wi8t0z.freebuff.site"
            },
            {
              title: "Events & Rentals (Demonstration Template)",
              description: "Event venue showcase and rental booking template designed for space providers and event coordinators.",
              icon: "building-2",
              href: "https://client-demo-06-events-and-rentals-5diddc.freebuff.site"
            },
            {
              title: "Food & Hospitality (Demonstration Template)",
              description: "Restaurant and hospitality web template featuring digital menus, location details, and reservation inquiries.",
              icon: "coffee",
              href: "https://client-demo-04-food-and-hospitality-r4gkyk.freebuff.site"
            }
          ]}
        />
      </div>

      <div id="work" data-webild-section="GalleryCardHandGrid" data-webild-section-id="GalleryCardHandGrid-1" data-section="work" data-scene data-gallery>
        <GalleryCardHandGrid
          titleQuiet="Portfolio"
          title="Featured Projects & Demos"
          items={[
            {
              title: "Revora AI",
              category: "Booking & Customer Management",
              description: "Automated booking OS for service businesses.",
              imageSrc: revoraImg,
              imageAlt: "Revora AI Booking interface",
              href: "https://www.revoraautomations.com",
              isDemo: false
            },
            {
              title: "Hustle Field Guide",
              category: "Resource Platform & Checklists",
              description: "Searchable catalog of side hustle ideas, time estimates, and plans.",
              imageSrc: hustleImg,
              imageAlt: "Hustle Field Guide interface",
              href: "https://www.hustlefieldguide.com",
              isDemo: false
            },
            {
              title: "Retail & E-Commerce",
              category: "Demonstration Template",
              description: "Storefront template with catalog and cart workflow.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NIHIJ4rRnY7IEdeBlDBgPR8Y95/uploaded-1797575055632-linf96zs.png",
              imageAlt: "Female customer reviewing clothes",
              href: "https://client-demo-03-retail-and-e-commerce-wi8t0z.freebuff.site",
              isDemo: true
            },
            {
              title: "Events & Rentals",
              category: "Demonstration Template",
              description: "Space rental and venue booking presentation template.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NIHIJ4rRnY7IEdeBlDBgPR8Y95/uploaded-1797575066565-bwpt7e1c.png",
              imageAlt: "Traditional spanish food on world tourism day",
              href: "https://client-demo-06-events-and-rentals-5diddc.freebuff.site",
              isDemo: true
            },
            {
              title: "Food & Hospitality",
              category: "Demonstration Template",
              description: "Restaurant web template with online menus and booking.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NIHIJ4rRnY7IEdeBlDBgPR8Y95/uploaded-1797575077308-sg5efxw1.png",
              imageAlt: "Person eating seaweed snacks",
              href: "https://client-demo-04-food-and-hospitality-r4gkyk.freebuff.site",
              isDemo: true
            }
          ]}
          viewAll={{
            text: "Request a Similar Website",
            href: "#contact-booking-card"
          }}
        />
      </div>

      <div id="process-pill-steps" data-webild-section="ProcessPillSteps" data-webild-section-id="ProcessPillSteps-1" data-section="process-pill-steps">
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

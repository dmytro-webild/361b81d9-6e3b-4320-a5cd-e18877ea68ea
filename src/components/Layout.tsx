import { Outlet } from "react-router-dom";
import NavbarPillCollapse from "@/components/navbars/NavbarPillCollapse";
import FooterCycleWordmark from "@/components/sections/footer/FooterCycleWordmark";

export default function Layout() {
  const cbLogo = "https://storage.googleapis.com/webild/users/user_3NIHIJ4rRnY7IEdeBlDBgPR8Y95/uploaded-1797573332161-o7pckeej.png";

  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="square" data-card="outline" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarPillCollapse
          brand="Caedmon Beckwith"
          logoSrc={cbLogo}
          navItems={[
            {
              name: "Projects",
              href: "#work"
            },
            {
              name: "Services",
              href: "#services"
            },
            {
              name: "About",
              href: "#about"
            },
            {
              name: "Pricing",
              href: "#pricing"
            },
            {
              name: "Process",
              href: "#process"
            },
            {
              name: "FAQ",
              href: "#faq"
            }
          ]}
          cta={{
            text: "Get an Estimate",
            href: "#contact-booking-card"
          }}
        />
      </header>
      <main className="flex-grow" data-button="square" data-card="outline" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterCycleWordmark
          brand="Caedmon Beckwith"
          logoSrc={cbLogo}
          titleLead="Let's build"
          cycleWords={[
            "websites",
            "tools",
            "solutions"
          ]}
          titleQuiet="that build your business."
          contacts={[
            {
              label: "Email",
              text: "caedmonbeckwith@gmail.com",
              href: "mailto:caedmonbeckwith@gmail.com"
            },
            {
              label: "Phone",
              text: "607-296-5438",
              href: "tel:607-296-5438"
            },
            {
              label: "Location & Service Area",
              text: "Denver, CO • Remote Nationwide",
              href: "#contact-booking-card"
            }
          ]}
          socials={[]}
          links={[
            {
              text: "Featured Projects",
              href: "#work"
            },
            {
              text: "Services",
              href: "#services"
            },
            {
              text: "About Me",
              href: "#about"
            },
            {
              text: "Pricing & Estimator",
              href: "#pricing"
            },
            {
              text: "Process",
              href: "#process"
            },
            {
              text: "FAQ & Policies",
              href: "#faq"
            }
          ]}
          copyright="© 2026 Caedmon Beckwith. Independent Web Designer & Developer in Denver, CO."
          menuTitle="Navigation"
        />
      </footer>
    </div>
  );
}

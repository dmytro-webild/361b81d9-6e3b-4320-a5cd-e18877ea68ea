import { Outlet } from "react-router-dom";
import NavbarPillCollapse from "@/components/navbars/NavbarPillCollapse";
import FooterCycleWordmark from "@/components/sections/footer/FooterCycleWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="square" data-card="outline" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarPillCollapse
          brand="Caedmon Beckwith"
          avatarSrc="https://images.pexels.com/photos/8727530/pexels-photo-8727530.jpeg?auto=compress&w=400"
          navItems={[
            {
              name: "Work",
              href: "#work"
            },
            {
              name: "Services",
              href: "#services"
            },
            {
              name: "Process",
              href: "#process-pill-steps"
            },
            {
              name: "Pricing",
              href: "#pricing"
            }
          ]}
          cta={{
            text: "Start a Project",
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
          titleLead="Let's"
          cycleWords={[
            "build",
            "scale",
            "launch"
          ]}
          titleQuiet="a high-performing site together."
          contacts={[
            {
              label: "Email",
              text: "caedmon@beckwith.design",
              href: "mailto:caedmon@beckwith.design"
            },
            {
              label: "Call",
              text: "+1 (303) 825-4100",
              href: "tel:+13038254100"
            }
          ]}
          socials={[
            {
              text: "LinkedIn",
              href: "#"
            },
            {
              text: "GitHub",
              href: "#"
            },
            {
              text: "Twitter",
              href: "#"
            }
          ]}
          links={[
            {
              text: "Work",
              href: "#work"
            },
            {
              text: "Services",
              href: "#services"
            },
            {
              text: "Process",
              href: "#process-pill-steps"
            },
            {
              text: "Pricing",
              href: "#pricing"
            },
            {
              text: "Inquire",
              href: "#contact-booking-card"
            }
          ]}
          copyright="© 2026 Caedmon Beckwith. Denver, CO."
          socialsLabel="Connect"
          menuTitle="Site"
        />
      </footer>
    </div>
  );
}

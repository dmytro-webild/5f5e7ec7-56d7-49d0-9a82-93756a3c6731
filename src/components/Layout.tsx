import { Outlet } from "react-router-dom";
import NavbarMonogramSilver from "@/components/navbars/NavbarMonogramSilver";
import FooterTabPanel from "@/components/sections/footer/FooterTabPanel";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="silver" data-card="filled" data-pattern="grain">
      <header data-webild-section="Header">
        <NavbarMonogramSilver
          brand="DaanVisuals"
          navItems={[
            {
              name: "Showreel",
              href: "#hero"
            },
            {
              name: "Diensten",
              href: "#services"
            },
            {
              name: "Portfolio",
              href: "#portfolio"
            },
            {
              name: "Werkwijze",
              href: "#process-two-voice-steps"
            },
            {
              name: "Over Daan",
              href: "#about"
            },
            {
              name: "Contact",
              href: "#contact-form-portrait"
            }
          ]}
          primaryButton={{
            text: "Plan een kennismaking",
            href: "#contact-form-portrait"
          }}
          contact={[
            {
              label: "Email us",
              href: "#contact-form-portrait"
            },
            {
              label: "Call us",
              href: "#contact-form-portrait"
            },
            {
              label: "Purmerend, Nederland",
              href: "#contact-form-portrait"
            }
          ]}
        />
      </header>
      <main className="flex-grow" data-button="silver" data-card="filled" data-pattern="grain">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer">
        <FooterTabPanel
          titleHeavy="Beeld dat"
          titleSerif="blijft hangen."
          imageSrc="https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797882254504-ewgjkxgp.jpg"
          imageAlt="Portret van Daan, videograaf en fotograaf bij DaanVisuals in Purmerend"
          videoSrc="https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1798222395388-z69gwric.mp4"
          posterSrc="https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797882254504-ewgjkxgp.jpg"
          pagesTitle="Navigatie"
          pages={[
            {
              label: "Home",
              href: "#hero"
            },
            {
              label: "Diensten",
              href: "#services"
            },
            {
              label: "Portfolio",
              href: "#portfolio"
            },
            {
              label: "Over Daan",
              href: "#about"
            },
            {
              label: "Contact",
              href: "#contact-form-portrait"
            }
          ]}
          socialsTitle="Volg DaanVisuals"
          socials={[
            {
              label: "Instagram",
              href: "https://www.instagram.com/anamorphia.nl/"
            },
            {
              label: "LinkedIn",
              href: "#"
            },
            {
              label: "YouTube",
              href: "#"
            },
            {
              label: "Vimeo",
              href: "#"
            }
          ]}
          buttonText="Plan een kennismaking"
          buttonHref="#contact-form-portrait"
          legal={[
            {
              label: "© 2026 DaanVisuals Purmerend",
              href: "#"
            },
            {
              label: "Alle rechten voorbehouden",
              href: "#"
            }
          ]}
        />
      </footer>
    </div>
  );
}

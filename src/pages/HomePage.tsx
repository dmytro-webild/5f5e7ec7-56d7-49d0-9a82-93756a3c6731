import ScreenWellHero from "@/components/showcase/ScreenWellHero";
import ServicesSplitCoverSlide from "@/components/sections/features/ServicesSplitCoverSlide";
import LiquidGlassCarouselSection from "@/components/sections/portfolio/LiquidGlassCarouselSection";
import FullWidthMediaSliderSection from "@/components/sections/portfolio/FullWidthMediaSliderSection";
import ProcessTwoVoiceSteps from "@/components/sections/features/ProcessTwoVoiceSteps";
import PricingSilverTiers from "@/components/sections/pricing/PricingSilverTiers";
import AboutTwoVoiceStatement from "@/components/sections/about/AboutTwoVoiceStatement";
import TestimonialFanStack from "@/components/sections/testimonial/TestimonialFanStack";
import ContactFormPortrait from "@/components/sections/contact/ContactFormPortrait";
import ContourLinesBackground from "@/components/backgrounds/ContourLinesBackground";
import LoaderMonogramDraw from "@/components/loaders/LoaderMonogramDraw";

export default function HomePage() {
  return (
    <>
      <ContourLinesBackground
        className="text-foreground/8"
      />

      <LoaderMonogramDraw
        label="DaanVisuals"
        onComplete={() => {}}
      />

      <div id="hero" data-webild-section="ScreenWellHero" data-webild-section-id="ScreenWellHero-1" data-section="hero" data-scene>
        <ScreenWellHero
          eyebrow="Beeld dat blijft hangen."
          title="DaanVisuals"
          serifTitle="Videograaf "
          primaryButton={{
            text: "Plan een kennismaking",
            href: "#contact-form-portrait"
          }}
          secondaryButton={{
            text: "Bekijk portfolio",
            href: "#portfolio"
          }}
          marquee={[
            "Voor anderen een beeld",
            "Voor ons een cinematisch verhaal"
          ]}
          screens={[
            "https://visualsofdaan.nl/media/artiest/yellowclaw.jpg",
            "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797964414356-kq0i1zup.mp4",
            "https://visualsofdaan.nl/media/artiest/lies.jpg",
            "https://videos.pexels.com/video-files/3917517/3917517-sd_960_506_25fps.mp4",
            "https://visualsofdaan.nl/media/artiest/russo-hello.jpg",
            "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797964414356-kq0i1zup.mp4",
            "https://visualsofdaan.nl/media/artiest/marcfloor-tivoli.jpg",
            "https://videos.pexels.com/video-files/3917517/3917517-sd_960_506_25fps.mp4",
            "https://visualsofdaan.nl/media/artiest/nordin-dior.jpg",
            "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797964414356-kq0i1zup.mp4",
            "https://visualsofdaan.nl/media/artiest/smeltkroes-hoogeveen.jpg",
            "https://img.b2bpic.net/free-photo/selective-camera-hand-photographer_181624-60344.jpg"
          ]}
          ariaLabel="Introductie videografie tunnel"
        />
      </div>

      <div id="services" data-webild-section="ServicesSplitCoverSlide" data-webild-section-id="ServicesSplitCoverSlide-1" data-section="services" data-scene>
        <ServicesSplitCoverSlide
          items={[
            {
              serif: "Mijn",
              title: "VIDEO",
              description: "Cinematografische beelden met de juiste emotie.",
              imageSrc: "https://img.b2bpic.net/free-photo/view-photographer-taking-portraits-woman-with-overweight-sports-field-park_1268-24527.jpg",
              imageAlt: "View of a photographer taking portraits of a woman with overweight on a sports field in a park",
              href: "#contact-form-portrait",
              linkText: "Plan shoot"
            },
            {
              serif: "Mijn",
              title: "FOTO",
              description: "Sprekend beeldmateriaal voor jouw merk.",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-happy-young-man-tourists-with-camera-mountain_1150-1973.jpg",
              imageAlt: "Portrait of happy young man, tourists with camera in mountain.",
              href: "#contact-form-portrait",
              linkText: "Plan shoot"
            }
          ]}
          coverImageSrc="https://img.b2bpic.net/free-photo/selective-camera-hand-photographer_181624-60344.jpg"
          coverImageAlt="Selective of a camera in the hand of a photographer"
          caption="Daanvisuals, 2026"
          linkText="Plan shoot"
        />
      </div>

      <div id="portfolio" data-webild-section="LiquidGlassCarouselSection" data-webild-section-id="LiquidGlassCarouselSection-1" data-section="portfolio" data-scene>
        <LiquidGlassCarouselSection
          eyebrow="Cinematisch Portfolio"
          title="Recente"
          serifTitle="Projecten"
          description="Beelden buigen en breken in kleur terwijl ze door het glazen element glijden."
          lensColor="#ff1e27"
          items={[
            {
              image: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797972770104-cq40ak4l.jpg",
              fallbackImage: "https://visualsofdaan.nl/media/artiest/yellowclaw.jpg",
              title: "On Location Shoot",
              subtitle: "Behind The Scenes & Productie",
              alt: "On Location shoot van Daan bij werkbus",
              href: "#contact-form-portrait",
              videoSrc: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797964414356-kq0i1zup.mp4#_wi=1",
              posterSrc: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797972770104-cq40ak4l.jpg",
            },
            {
              image: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797972770105-35kaur29.png",
              fallbackImage: "https://visualsofdaan.nl/media/artiest/lies.jpg",
              title: "Monochrome Studio",
              subtitle: "Portret & Creative Directie",
              alt: "Zwart-wit studio portret",
              href: "#contact-form-portrait",
              videoSrc: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797969453846-2pgklgvm.mp4#_wi=1",
              posterSrc: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797972770105-35kaur29.png",
            },
            {
              image: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797972770105-eog39vn1.jpg",
              fallbackImage: "https://visualsofdaan.nl/media/artiest/russo-hello.jpg",
              title: "Neon Lighting",
              subtitle: "Festival & Sfeerimpressie",
              alt: "Neon belicht portret",
              href: "#contact-form-portrait",
              videoSrc: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797964414356-kq0i1zup.mp4#_wi=2",
              posterSrc: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797972770105-eog39vn1.jpg",
            },
            {
              image: "https://visualsofdaan.nl/media/artiest/yellowclaw.jpg",
              fallbackImage: "https://img.b2bpic.net/free-photo/man-holding-red-smoke-grenade_410324-47.jpg",
              title: "Yellow Claw",
              subtitle: "Solar Weekend & Mainstage Tour",
              alt: "Man holding red smoke grenade",
              href: "#contact-form-portrait",
              videoSrc: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797964414356-kq0i1zup.mp4#_wi=3",
              posterSrc: "https://visualsofdaan.nl/media/artiest/yellowclaw.jpg",
            },
            {
              image: "https://visualsofdaan.nl/media/artiest/lies.jpg",
              fallbackImage: "https://img.b2bpic.net/free-photo/close-up-lights-purple-flash_23-2147798903.jpg",
              title: "Lies Zhara",
              subtitle: "Freshtival 2026 Aftermovie",
              alt: "Close-up lights on purple flash",
              href: "#contact-form-portrait",
              videoSrc: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797969453846-2pgklgvm.mp4#_wi=2",
              posterSrc: "https://visualsofdaan.nl/media/artiest/lies.jpg",
            },
            {
              image: "https://visualsofdaan.nl/media/artiest/marcfloor-tivoli.jpg",
              fallbackImage: "https://img.b2bpic.net/free-photo/blue-holi-color-crowd_23-2148129375.jpg",
              title: "Marc Floor",
              subtitle: "TivoliVredenburg Concert Coverage",
              alt: "Blue holi color over the crowd",
              href: "#contact-form-portrait",
              videoSrc: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797964414356-kq0i1zup.mp4#_wi=4",
              posterSrc: "https://visualsofdaan.nl/media/artiest/marcfloor-tivoli.jpg",
            },
          ]}
        />
      </div>

      <div id="full-width-media-slider" data-webild-section="FullWidthMediaSliderSection" data-webild-section-id="FullWidthMediaSliderSection-1" data-section="full-width-media-slider" data-scene>
        <FullWidthMediaSliderSection
          eyebrow="Media Showcase"
          title="Full Width"
          serifTitle="Media Slider"
          description="Gecombineerde video- en fotocarousel over de volle breedte met automatische weergave in 16:9 verhouding."
          items={[
            {
              type: "video",
              link: "https://jouwserver.nl/video1.mp4",
              poster: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797972770104-cq40ak4l.jpg",
              titel: "Cinematic Highlights 2026",
            },
            {
              type: "afbeelding",
              link: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797972770104-cq40ak4l.jpg",
              titel: "On Location Shoot & Production",
            },
            {
              type: "video",
              link: "https://jouwserver.nl/video2.mp4",
              poster: "https://visualsofdaan.nl/media/artiest/lies.jpg",
              titel: "Aftermovie & Live Footage",
            },
            {
              type: "afbeelding",
              link: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797972770105-35kaur29.png",
              titel: "Monochrome Studio Portrait",
            },
            {
              type: "video",
              link: "https://jouwserver.nl/video3.mp4",
              poster: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797972770105-35kaur29.png",
              titel: "Studio Performance & Recaps",
            },
            {
              type: "video",
              link: "https://jouwserver.nl/video4.mp4",
              poster: "https://visualsofdaan.nl/media/artiest/yellowclaw.jpg",
              titel: "Festival Mainstage Visuals",
            },
            {
              type: "afbeelding",
              link: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797972770105-eog39vn1.jpg",
              titel: "Cinematic Neon Visuals",
            },
            {
              type: "video",
              link: "https://jouwserver.nl/video5.mp4",
              poster: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797972770105-eog39vn1.jpg",
              titel: "Neon Lights & FPV Flight",
            },
            {
              type: "video",
              link: "https://jouwserver.nl/video6.mp4",
              poster: "https://visualsofdaan.nl/media/artiest/marcfloor-tivoli.jpg",
              titel: "Concert Tour & Stage Video",
            },
            {
              type: "video",
              link: "https://jouwserver.nl/video7.mp4",
              poster: "https://visualsofdaan.nl/media/artiest/russo-hello.jpg",
              titel: "Artist Portrait & Shoot",
            },
            {
              type: "video",
              link: "https://jouwserver.nl/video8.mp4",
              poster: "https://visualsofdaan.nl/media/artiest/nordin-dior.jpg",
              titel: "Fashion & Commercial Clip",
            },
            {
              type: "video",
              link: "https://jouwserver.nl/video9.mp4",
              poster: "https://visualsofdaan.nl/media/artiest/smeltkroes-hoogeveen.jpg",
              titel: "Live Event Atmosphere",
            },
            {
              type: "video",
              link: "https://jouwserver.nl/video10.mp4",
              poster: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797882254504-ewgjkxgp.jpg",
              titel: "Backstage & Special Effects",
            },
          ]}
        />
      </div>

      <div id="process-two-voice-steps" data-webild-section="ProcessTwoVoiceSteps" data-webild-section-id="ProcessTwoVoiceSteps-1" data-section="process-two-voice-steps">
        <ProcessTwoVoiceSteps
          title="Mijn"
          serifTitle="Werkwijze"
          items={[
            {
              title: "Afstemmen",
              description: "We bespreken het doel, de gewenste sfeer en de planning van de productie."
            },
            {
              title: "Voorbereiden",
              description: "Het script, de apparatuur en locatie-inspectie worden tot in detail geregeld."
            },
            {
              title: "Filmen",
              description: "Met professionele camera's en FPV-drones vangen we beelden die bijblijven."
            },
            {
              title: "Monteren",
              description: "Kleurcorrectie, geluidsontwerp en de finale oplevering in het gewenste formaat."
            }
          ]}
        />
      </div>

      <div id="pricing-silver-tiers" data-webild-section="PricingSilverTiers" data-webild-section-id="PricingSilverTiers-1" data-section="pricing-silver-tiers">
        <PricingSilverTiers
          heavyTitle="Pakketten"
          serifTitle="en tarieven"
          items={[
            {
              name: "Vastgoed",
              price: "Op maat",
              period: "per project",
              description: "Voor makelaars en vastgoedontwikkelaars.",
              features: [
                "Architectuur- en interieurfotografie",
                "Hoogte- en FPV dronebeelden",
                "360° virtuele rondleiding",
                "Social media formats"
              ],
              cta: {
                text: "Offerte aanvragen",
                href: "#contact-form-portrait"
              }
            },
            {
              name: "Events & Festivals",
              price: "Op maat",
              period: "per event",
              description: "Aftermovies en sfeerimpressies.",
              featured: true,
              badge: "Meest gekozen",
              features: [
                "Full-HD en 4K videografie",
                "Dynamische FPV drone shots",
                "Snelle oplevering van highlights",
                "Reels en TikTok edities"
              ],
              cta: {
                text: "Plan kennismaking",
                href: "#contact-form-portrait"
              }
            },
            {
              name: "Commercieel",
              price: "Op maat",
              period: "per traject",
              description: "Bedrijfsvideo's en merkcontent.",
              features: [
                "Concept en storyboarding",
                "Volledige shoot en regie",
                "Montage en color grading",
                "Gelicentieerde muziek en audio"
              ],
              cta: {
                text: "Offerte aanvragen",
                href: "#contact-form-portrait"
              }
            }
          ]}
        />
      </div>

      <div id="about" data-webild-section="AboutTwoVoiceStatement" data-webild-section-id="AboutTwoVoiceStatement-1" data-section="about">
        <AboutTwoVoiceStatement
          monogram="DV"
          label="Over Daan"
          text="Ik help bedrijven hun verhaal te vertellen met krachtige beelden."
          serifWords={[
            "verhaal",
            "beelden"
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialFanStack" data-webild-section-id="TestimonialFanStack-1" data-section="testimonial">
        <TestimonialFanStack
          monogram="DaanVisuals"
          heavyTitle="Ervaringen"
          serifTitle="van partners"
          items={[
            {
              quote: "De video's van de woningen zorgen direct voor meer kijkers. Strak en sfeervol gefilmd.",
              name: "Iris Visser",
              role: "Makelaar, Purmerend",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-view-black-woman-smile-camera_197531-33139.jpg",
              imageAlt: "Close up view of black woman smile at camera"
            },
            {
              quote: "Onze festival aftermovie legde de sfeer perfect vast. Fijne communicatie en snel geleverd.",
              name: "Eva Meijer",
              role: "Eventorganisator",
              imageSrc: "https://img.b2bpic.net/free-photo/business-caucasian-young-brunette-girl-looks-screen-tablet-holding-her-hands-sitting-outdoors-concept-selfdevelopment_197531-32606.jpg",
              imageAlt: "Business caucasian young brunette girl looks at screen of tablet holding in her hands sitting outdoors Concept of selfdevelopment"
            },
            {
              quote: "Daan denkt echt mee over de visuele stijl van ons merk. De beelden zijn van topkwaliteit.",
              name: "Stijn Mulder",
              role: "Marketing Manager",
              imageSrc: "https://img.b2bpic.net/free-photo/man-portrait-posing-loft-modern-space_158595-5362.jpg",
              imageAlt: "Man portrait posing in a loft modern space"
            },
            {
              quote: "Prachtige dronebeelden voor ons project. Daan werkt erg professioneel en flexibel.",
              name: "Noor Smit",
              role: "Gemeente Purmerend",
              imageSrc: "https://img.b2bpic.net/free-photo/concerned-girl-glasses-look-camera-confused-working-laptop-having-trouble-with-computer-sta_1258-152565.jpg",
              imageAlt: "Concerned girl in glasses look at camera confused working on laptop having trouble with computer sta"
            },
            {
              quote: "De 360 graden beelden gaven onze locatie precies de uitstraling die we zochten.",
              name: "Thijs Peters",
              role: "Festivalproducent",
              imageSrc: "https://img.b2bpic.net/free-photo/medium-shot-smiley-man-holding-camera_23-2148999107.jpg",
              imageAlt: "Medium shot smiley man holding camera"
            }
          ]}
        />
      </div>

      <div id="contact-form-portrait" data-webild-section="ContactFormPortrait" data-webild-section-id="ContactFormPortrait-1" data-section="contact-form-portrait">
        <ContactFormPortrait
          heavyTitle="Neem contact"
          serifTitle="op met Daan"
          fields={[
            {
              name: "name",
              label: "Naam",
              type: "text",
              required: true
            },
            {
              name: "email",
              label: "E-mailadres",
              type: "email",
              required: true
            },
            {
              name: "project_type",
              label: "Type project",
              type: "text",
              required: false
            },
            {
              name: "date",
              label: "Gewenste datum",
              type: "text",
              required: false
            },
            {
              name: "message",
              label: "Bericht",
              type: "textarea",
              required: true
            }
          ]}
          submitText="Verstuur bericht"
          successText="Bedankt! Ik neem binnen één werkdag contact met je op."
          sendingText="Versturen..."
          errorText="Er is iets misgegaan. Probeer het opnieuw."
        />
      </div>
    </>
  );
}

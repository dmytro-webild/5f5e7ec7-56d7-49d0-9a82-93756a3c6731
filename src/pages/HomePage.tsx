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

export default function HomePage() {
  return (
    <>
      <ContourLinesBackground
        className="text-foreground/8"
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
            "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1798040389409-98o8r9cs.jpg",
            "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797980174829-ozi3rc61.mp4",
            "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1798040389410-nops230m.jpg",
            "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797980800337-6z5cch1z.mp4",
            "https://visualsofdaan.nl/media/artiest/russo-hello.jpg",
            "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797980174829-ozi3rc61.mp4",
            "https://visualsofdaan.nl/media/artiest/marcfloor-tivoli.jpg",
            "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797980800337-6z5cch1z.mp4",
            "https://visualsofdaan.nl/media/artiest/nordin-dior.jpg",
            "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797980174829-ozi3rc61.mp4",
            "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1798040389409-98o8r9cs.jpg",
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
          description=""
          lensColor="#ff1e27"
          items={[
            {
              image: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797972770104-cq40ak4l.jpg",
              fallbackImage: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797972770104-cq40ak4l.jpg",
              title: "On Location Shoot",
              subtitle: "Behind The Scenes & Productie",
              alt: "On Location shoot van Daan bij werkbus",
              href: "#contact-form-portrait",
              videoSrc: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797980315182-wpndhos9.mp4#_wi=3",
              posterSrc: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797972770104-cq40ak4l.jpg",
              gallery: [
                {
                  image: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1798221576432-64eqfpzl.jpg",
                  alt: "Twee cameramannen met professionele camera's op statieven tijdens een evenement",
                  focalX: 0.5,
                  focalY: 0.35,
                },
                {
                  image: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1798221576434-5dlp2zcd.jpg",
                  alt: "Twee mannen buiten met een drone-afstandsbediening",
                  focalX: 0.5,
                  focalY: 0.25,
                },
                {
                  image: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1798221576435-xsmcrn0w.png",
                  alt: "DJ achter een Pioneer-mengpaneel onder rode podiumverlichting",
                  focalX: 0.58,
                  focalY: 0.35,
                },
                {
                  image: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1798221576436-6b1xoq3w.png",
                  alt: "Camerakraan en cameraman tijdens een grootschalig stadionevenement",
                  focalX: 0.6,
                  focalY: 0.5,
                  trimBars: true,
                },
                {
                  image: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1798221576437-k2lnpm5p.jpg",
                  alt: "On location productie van DaanVisuals",
                  focalX: 0.5,
                  focalY: 0.3,
                },
              ],
            },
            {
              image: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797972770105-35kaur29.png",
              fallbackImage: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797972770105-35kaur29.png",
              title: "Monochrome Studio",
              subtitle: "Portret & Creative Directie",
              alt: "Zwart-wit studio portret",
              href: "#contact-form-portrait",
              videoSrc: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797980733626-f2vsc3z2.mp4#_wi=2",
              posterSrc: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797972770105-35kaur29.png",
              gallery: [
                {
                  image: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797972770105-35kaur29.png",
                  alt: "Zwart-wit studioportret van Daan met hoed",
                  focalX: 0.56,
                  focalY: 0.38,
                },
              ],
            },
            {
              image: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797972770105-eog39vn1.jpg",
              fallbackImage: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797972770105-eog39vn1.jpg",
              title: "Neon Lighting",
              subtitle: "Sfeerimpressie & Belichting",
              alt: "Neon belicht portret",
              href: "#contact-form-portrait",
              videoSrc: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797980315182-wpndhos9.mp4#_wi=4",
              posterSrc: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797972770105-eog39vn1.jpg",
              gallery: [
                {
                  image: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797972770105-eog39vn1.jpg",
                  alt: "Portret van een vrouw in rood en blauw neonlicht",
                  focalX: 0.5,
                  focalY: 0.3,
                },
                {
                  image: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797882254504-ewgjkxgp.jpg",
                  alt: "Portret van Daan in rood en blauw neonlicht",
                  focalX: 0.55,
                  focalY: 0.32,
                },
              ],
            },
            {
              image: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797980427369-lkdipjf6.png",
              fallbackImage: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797980427369-lkdipjf6.png",
              title: "Event Registratie",
              subtitle: "Multi-Camera & Presentatie",
              alt: "Productiebeeld Kinder Garden door DaanVisuals",
              href: "#contact-form-portrait",
              videoSrc: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1798040389411-kdkqdsus.mp4#_wi=4",
              posterSrc: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797980427369-lkdipjf6.png",
              gallery: [
                {
                  image: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797980427369-lkdipjf6.png",
                  alt: "Productiebeeld Kinder Garden door DaanVisuals",
                  focalX: 0.5,
                  focalY: 0.35,
                },
              ],
            },
            {
              image: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797972770104-cq40ak4l.jpg",
              fallbackImage: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797972770104-cq40ak4l.jpg",
              title: "Drone Operations",
              subtitle: "Luchtopnames & Buitenlocatie",
              alt: "Opname op buitenlocatie naast open werkbus",
              href: "#contact-form-portrait",
              videoSrc: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1798040389411-kdkqdsus.mp4#_wi=5",
              posterSrc: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797972770104-cq40ak4l.jpg",
              gallery: [
                {
                  image: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797972770104-cq40ak4l.jpg",
                  alt: "Opname op buitenlocatie naast open werkbus",
                  focalX: 0.58,
                  focalY: 0.28,
                },
              ],
            },
            {
              image: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797882196801-v2d2mscr.png",
              fallbackImage: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797882196801-v2d2mscr.png",
              title: "Cinematic Showcase",
              subtitle: "Video & Visual Productie Showcase",
              alt: "Cinematic showcase beeld van DaanVisuals",
              href: "#contact-form-portrait",
              videoSrc: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1798040389411-kdkqdsus.mp4#_wi=6",
              posterSrc: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797882196801-v2d2mscr.png",
              gallery: [
                {
                  image: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797882196801-v2d2mscr.png",
                  alt: "Cinematic showcase beeld van DaanVisuals",
                  focalX: 0.5,
                  focalY: 0.35,
                },
              ],
            },
          ]}
        />
      </div>

      <div id="full-width-media-slider" data-webild-section="FullWidthMediaSliderSection" data-webild-section-id="FullWidthMediaSliderSection-1" data-section="full-width-media-slider" data-scene>
        <FullWidthMediaSliderSection
          eyebrow="Media Showcase"
          title="Media"
          serifTitle="Slider"
          description=""
          items={[
            {
              type: "video",
              link: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1798041145985-s886iwwt.mp4",
              poster: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797980427369-lkdipjf6.png",
              titel: "Promo - Pick It up",
            },
            {
              type: "afbeelding",
              link: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797980427369-lkdipjf6.png",
              titel: "On Location Shoot & Production - Kinder Garden",
            },
            {
              type: "video",
              link: "https://jouwserver.nl/video2.mp4",
              poster: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1798040389410-nops230m.jpg",
              titel: "Promo - Aqua Lekdetectie",
            },
            {
              type: "afbeelding",
              link: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797972770105-35kaur29.png",
              titel: "Monochrome Studio Portrait",
            },
            {
              type: "video",
              link: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1798041252471-gj743u2i.mp4",
              poster: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797972770105-35kaur29.png",
              titel: "FPV - overbeek makelaars ",
            },
            {
              type: "video",
              link: "https://jouwserver.nl/video4.mp4",
              poster: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1798040389409-98o8r9cs.jpg",
              titel: "Same day edit ",
            },
            {
              type: "afbeelding",
              link: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797972770105-eog39vn1.jpg",
              titel: "Cinematic Neon Visuals",
            },
            {
              type: "video",
              link: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1798041756113-yk7djfz9.mp4",
              poster: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797972770105-eog39vn1.jpg",
              titel: "Audities Grease - Clipjesfabriek",
            },
            {
              type: "video",
              link: "https://jouwserver.nl/video6.mp4",
              poster: "https://visualsofdaan.nl/media/artiest/marcfloor-tivoli.jpg",
              titel: "Same day edit",
            },
            {
              type: "video",
              link: "https://jouwserver.nl/video7.mp4",
              poster: "https://visualsofdaan.nl/media/artiest/russo-hello.jpg",
              titel: "Promo - Pick It Up",
            },
            {
              type: "video",
              link: "https://jouwserver.nl/video8.mp4",
              poster: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1798040389410-nops230m.jpg",
              titel: "Fashion & Commercial Clip",
            },
            {
              type: "video",
              link: "https://jouwserver.nl/video9.mp4",
              poster: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1798040389409-98o8r9cs.jpg",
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
        <ProcessTwoVoiceSteps />
      </div>

      <div id="pricing-silver-tiers" data-webild-section="PricingSilverTiers" data-webild-section-id="PricingSilverTiers-1" data-section="pricing-silver-tiers">
        <PricingSilverTiers />
      </div>

      <div id="about" data-webild-section="AboutTwoVoiceStatement" data-webild-section-id="AboutTwoVoiceStatement-1" data-section="about">
        <AboutTwoVoiceStatement
          monogram="DV"
          label="Over Daan"
          text="IK VERTAAL JOUW VERHAAL NAAR BEELDEN DIE BLIJVEN HANGEN."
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
              quote: "Ik vond het vooral heel gezellig en leuk met iedereen, en dat maakte de sfeer echt top. De planning was duidelijk en Daan weet wat hij doet. Uit de beelden is echt het beste eindresultaat gehaald.",
              name: "Kenneth",
              role: "Rapper",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1798369061590-3n20ot76.jpg",
              imageAlt: "Portret van Kenneth",
              imagePosition: "52% 20%"
            },
            {
              quote: "Daan functioneert al als een zelfstandige professional. Hij denkt vooruit, gaat goed om met opdrachtgevers en werkt door als het nodig is. Door zijn energieke, positieve en vriendelijke houding is hij een fijne collega. Hij leert snel en wil graag.",
              name: "Aike",
              role: "Grip",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1798369061592-yy4hp4v5.jpg",
              imageAlt: "Aike met headset tijdens een liveproductie",
              imagePosition: "25% 25%"
            },
            {
              quote: "Ik word altijd vrolijk van Daans positieve instelling. Hij pakt snel dingen op, schakelt snel en ziet wat er moet gebeuren. Sociaal is hij echt een professional: hij praat met iedereen. Hij is scherp en werkt hard, met ook tijd voor een grapje.",
              name: "Tom",
              role: "Egripment",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1798369061592-vcv2qohz.png",
              imageAlt: "Portret van Tom in een boot op de gracht",
              imagePosition: "12% 50%"
            },
            {
              quote: "Daan doet het erg goed, zowel persoonlijk als technisch. Hij heeft het camerawerk goed onder de knie en werkt in de montage aan sound design, kleurcorrectie en creatieve edits. Hij denkt goed mee, toont veel initiatief en is in het team echt de verbinder en sfeermaker.",
              name: "Jelle",
              role: "Clipjesfabriek",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1798369061594-07w5d9tq.png",
              imageAlt: "Portret van Jelle in de bergen",
              imagePosition: "70% 35%"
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

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Check } from "lucide-react";
import HighlightMarkerReveal from "@/components/library/osmo/text/HighlightMarkerReveal";

type PricingCard = {
  name: string;
  idealFor: string;
  tagline: string;
  features: string[];
  featured?: boolean;
  badge?: string;
  ctaText: string;
  ctaHref: string;
  isRedButton?: boolean;
};

type PricingCategory = {
  id: string;
  label: string;
  unit: string;
  priceNote: string;
  cards: PricingCard[];
};

const categories: PricingCategory[] = [
  {
    id: "vastgoed",
    label: "Vastgoed",
    unit: "PER OBJECT · COMBINATIES MOGELIJK",
    priceNote: "Prijs op maat per object",
    cards: [
      {
        name: "Essential",
        idealFor: "Helder.",
        tagline: '"De woning helder en compleet in beeld."',
        features: [
          "Interieur en exterieur",
          "25 bewerkte foto's",
          "Kleurcorrectie en rechte lijnen",
          "Hoogtefoto's met drone",
          "Klaar voor Funda",
          "Levering binnen 2 dagen",
        ],
        ctaText: "Vraag prijs op maat aan",
        ctaHref: "#contact-form-portrait",
      },
      {
        name: "Cinematic",
        idealFor: "Opvallen.",
        tagline: '"Een woningfilm die blijft hangen."',
        featured: true,
        badge: "Meest gekozen",
        isRedButton: true,
        features: [
          "Alles uit Essential, met 35 foto's",
          "Woningfilm van 60–90 sec.",
          "Dronevideo",
          "Color grading en sound design",
          "Gelicentieerde muziek",
          "360° rondleiding",
          "1 verticale reel",
        ],
        ctaText: "Plan kennismaking",
        ctaHref: "#contact-form-portrait",
      },
      {
        name: "Signature",
        idealFor: "Topklasse.",
        tagline: '"De volledige presentatie van een topobject."',
        features: [
          "Alles uit Cinematic, met 50 foto's",
          "Woningfilm tot 2 minuten",
          "FPV fly-through binnen en buiten",
          "Makelaar in beeld",
          "Avondfotografie (twilight)",
          "Plattegrondanimatie",
          "3 verticale reels",
        ],
        ctaText: "Vraag prijs op maat aan",
        ctaHref: "#contact-form-portrait",
      },
    ],
  },
  {
    id: "events",
    label: "Events & Festivals",
    unit: "PER EVENT · COMBINATIES MOGELIJK",
    priceNote: "Prijs op maat per event",
    cards: [
      {
        name: "Essential",
        idealFor: "Sfeer.",
        tagline: '"De sfeer van je event, strak samengevat."',
        features: [
          "1 videograaf, tot 4 uur",
          "Aftermovie van 60 sec.",
          "4K-opnames",
          "Kleurcorrectie en basis grading",
          "Gelicentieerde muziek",
          "1 verticale reel",
          "Levering binnen 7 dagen",
        ],
        ctaText: "Vraag prijs op maat aan",
        ctaHref: "#contact-form-portrait",
      },
      {
        name: "Cinematic",
        idealFor: "Beleving.",
        tagline: '"Een aftermovie die je terug wilt voelen."',
        featured: true,
        badge: "Meest gekozen",
        isRedButton: true,
        features: [
          "Alles uit Essential, tot 8 uur",
          "Aftermovie van 90–120 sec.",
          "Drone- en FPV-shots",
          "Cinematic color grading",
          "Sound design en sound effects",
          "50 bewerkte eventfoto's",
          "3 reels en TikTok-edits",
        ],
        ctaText: "Plan kennismaking",
        ctaHref: "#contact-form-portrait",
      },
      {
        name: "Signature",
        idealFor: "Alles.",
        tagline: '"Complete dekking, van opbouw tot slotact."',
        features: [
          "Alles uit Cinematic, met 2 makers",
          "Aftermovie tot 3 minuten",
          "Same-day highlight",
          "Interviews",
          "Eigen kleurlook voor je merk",
          "150 bewerkte eventfoto's",
          "6 reels en TikTok-edits",
        ],
        ctaText: "Vraag prijs op maat aan",
        ctaHref: "#contact-form-portrait",
      },
    ],
  },
  {
    id: "commercieel",
    label: "Commercieel",
    unit: "PER PROJECT · COMBINATIES MOGELIJK",
    priceNote: "Prijs op maat per project",
    cards: [
      {
        name: "Essential",
        idealFor: "Zichtbaar.",
        tagline: '"Eén sterke video voor je website en socials."',
        features: [
          "Intake en shotlist",
          "Halve draaidag",
          "Video van 60 sec.",
          "Licht en heldere audio",
          "Kleurcorrectie en color grading",
          "Gelicentieerde muziek",
          "Titels en logo-animatie",
        ],
        ctaText: "Vraag prijs op maat aan",
        ctaHref: "#contact-form-portrait",
      },
      {
        name: "Cinematic",
        idealFor: "Verhaal.",
        tagline: '"Een merkfilm met een duidelijk verhaal."',
        featured: true,
        badge: "Meest gekozen",
        isRedButton: true,
        features: [
          "Alles uit Essential, met hele draaidag",
          "Concept, script en storyboard",
          "Merkfilm van 90–120 sec.",
          "Interview en regie",
          "Drone- en FPV-shots",
          "Sound design en ondertiteling",
          "25 merkfoto's en 3 social cuts",
        ],
        ctaText: "Plan kennismaking",
        ctaHref: "#contact-form-portrait",
      },
      {
        name: "Signature",
        idealFor: "Campagne.",
        tagline: '"Een complete campagne uit één productie."',
        features: [
          "Alles uit Cinematic, met 2 draaidagen",
          "Creative direction en locatiescout",
          "Hoofdfilm tot 3 minuten",
          "Crew van 2 en multicam",
          "Motion graphics en VFX clean-up",
          "Voice-over (NL of EN)",
          "75 merkfoto's en 8 social cuts",
        ],
        ctaText: "Vraag prijs op maat aan",
        ctaHref: "#contact-form-portrait",
      },
    ],
  },
];

const pricingFactors = [
  "Omvang van de opdracht",
  "Locatie en reisafstand",
  "Gewenste extra's",
  "Levertijd",
];

const extrasList = [
  "Draaiuur",
  "Reel",
  "Spoed",
  "Ruw materiaal",
  "Feedbackronde",
  "Voice-over",
  "Ondertiteling",
  "Taalversie",
  "360°",
];

function prefillContactForm(categoryLabel: string, packageName: string) {
  const form = document.querySelector<HTMLFormElement>("#contact-form-portrait form");
  if (!form) return;

  const projectTypeInput = form.querySelector<HTMLInputElement>('input[name="project_type"]');
  if (!projectTypeInput) return;

  const value = `${categoryLabel} – ${packageName}`;
  const nativeSetter = Object.getOwnPropertyDescriptor(
    window.HTMLInputElement.prototype,
    "value",
  )?.set;
  if (nativeSetter) {
    nativeSetter.call(projectTypeInput, value);
  } else {
    projectTypeInput.value = value;
  }
  projectTypeInput.dispatchEvent(new Event("input", { bubbles: true }));
  projectTypeInput.dispatchEvent(new Event("change", { bubbles: true }));
}

export default function PricingSilverTiers() {
  const [activeTab, setActiveTab] = useState<string>("vastgoed");
  const currentCategory = categories.find((c) => c.id === activeTab) || categories[0];

  return (
    <section className="relative py-[var(--section-space)] text-foreground bg-[#090809]">
      <div className="mx-auto w-[var(--container)]">
        {/* Title and Subtitle */}
        <div className="text-center max-w-2xl mx-auto mb-10 flex flex-col items-center">
          <HighlightMarkerReveal
            as="h2"
            title="Kies je formule."
            align="center"
            color="var(--primary)"
            drawIn
            start="top 92%"
            className="text-[length:var(--text-h1)] font-extrabold uppercase tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] text-white"
          />
          <HighlightMarkerReveal
            as="p"
            title="Van concept tot oplevering."
            align="center"
            color="var(--primary)"
            drawIn
            delay={0.14}
            start="top 92%"
            className="mt-3 text-[length:var(--text-body-lg)] text-muted-foreground font-sans"
          />
        </div>

        {/* Tabs */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex p-1.5 rounded-full bg-white/5 border border-white/10 gap-1 sm:gap-2">
            {categories.map((cat) => {
              const isActive = activeTab === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveTab(cat.id)}
                  className={`relative px-4 py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer ${
                    isActive
                      ? "text-white bg-[#ff1e27] shadow-lg shadow-red-950/50"
                      : "text-neutral-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Category Unit Indicator */}
        <div className="text-center mb-8 -mt-6">
          <span className="text-xs font-mono uppercase tracking-widest text-neutral-400">
            {currentCategory.unit}
          </span>
        </div>

        {/* Cards Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch"
          >
            {currentCategory.cards.map((card) => (
              <div
                key={`${currentCategory.id}-${card.name}`}
                className={`relative flex flex-col justify-between rounded-[var(--radius-card)] p-6 sm:p-8 transition-all duration-300 ${
                  card.featured
                    ? "bg-[#161213] border-2 border-[#ff1e27] shadow-[0_0_30px_rgba(255,30,39,0.18)] lg:-translate-y-2"
                    : "bg-[#120e0f] border border-white/10 hover:border-white/20"
                }`}
              >
                {/* Badge for Cinematic */}
                {card.badge && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="bg-[#ff1e27] text-white font-mono text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full shadow-md">
                      {card.badge}
                    </span>
                  </div>
                )}

                <div>
                  {/* Card Header */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <h3 className="text-xl font-bold uppercase text-white tracking-wide font-sans">
                      {card.name}
                    </h3>
                  </div>

                  {/* Ideal For Highlight */}
                  <div className="mb-4">
                    <span className="text-[10px] font-mono tracking-widest uppercase text-neutral-400 block mb-1">
                      IDEAAL VOOR
                    </span>
                    <span className="font-serif text-4xl sm:text-5xl lg:text-[clamp(2.25rem,3.6vw,3.35rem)] tracking-tight text-white leading-none whitespace-nowrap block">
                      {card.idealFor}
                    </span>
                    <span className="mt-2 block text-xs text-neutral-400 font-sans">
                      {currentCategory.priceNote}
                    </span>
                  </div>

                  {/* Tagline */}
                  <p className="text-sm font-serif italic text-neutral-300 mb-6 leading-relaxed">
                    {card.tagline}
                  </p>

                  <div className="h-px w-full bg-white/10 mb-6" />

                  {/* Features List */}
                  <ul className="flex flex-col gap-3 mb-8">
                    {card.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-300 leading-snug">
                        <Check className="w-4 h-4 text-[#ff1e27] shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA Button */}
                <div className="mt-auto pt-4">
                  <a
                    href={card.ctaHref}
                    onClick={() => prefillContactForm(currentCategory.label, card.name)}
                    className={`block w-full py-3 px-4 rounded-[var(--radius-button)] text-center text-sm font-medium transition-all duration-200 ${
                      card.isRedButton
                        ? "bg-[#ff1e27] hover:bg-[#d6141c] text-white shadow-lg shadow-red-950/40"
                        : "bg-white/10 hover:bg-white/20 text-white border border-white/15"
                    }`}
                  >
                    {card.ctaText}
                  </a>
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Price Factors Block */}
        <div className="mt-12 rounded-[var(--radius-card)] bg-[#120e0f] border border-white/10 p-6 sm:p-8">
          <h3 className="text-center font-serif font-normal normal-case tracking-tight text-2xl sm:text-3xl text-white">
            Waar hangt de prijs van af?
          </h3>
          <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {pricingFactors.map((factor) => (
              <li
                key={factor}
                className="flex items-center gap-2.5 rounded-[var(--radius-card)] bg-white/[0.03] border border-white/10 px-4 py-3 text-xs sm:text-sm text-neutral-300 font-sans"
              >
                <span aria-hidden="true" className="size-1.5 rounded-full bg-[#ff1e27] shrink-0" />
                <span>{factor}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-center text-xs sm:text-sm text-neutral-400 font-sans">
            Na een korte kennismaking ontvang je een heldere offerte, vrijblijvend.
          </p>
        </div>

        {/* Extra's */}
        <div className="mt-14 pt-8 border-t border-white/10 flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-center">
          <span className="text-xs font-mono font-bold tracking-widest text-neutral-400 uppercase mr-1">
            EXTRA'S:
          </span>
          {extrasList.map((extra, i) => (
            <span
              key={i}
              className="inline-flex items-center rounded-full bg-white/5 border border-white/10 px-3 py-1 text-xs text-neutral-300 font-sans"
            >
              {extra}
            </span>
          ))}
        </div>

        {/* Voetnoot */}
        <p className="mt-6 text-center text-xs text-neutral-400 max-w-2xl mx-auto leading-relaxed">
          Excl. btw en reiskosten. Drone onder voorbehoud van weer en luchtruim. Levertijden in werkdagen.
        </p>
      </div>
    </section>
  );
}

export interface VideoAsset {
  /** Definitieve MP4 (H.264, 1080p) URL. Laat leeg als de video nog aangeleverd moet worden. */
  url: string;
  /** Verhoog dit nummer (bijv. 1 -> 2) zodra een video wordt vervangen op dezelfde URL, zodat de browser de nieuwe versie laadt. */
  version: number;
  /** Posterafbeelding die wordt getoond tijdens het laden en bijwerken. */
  poster?: string;
  /** Korte omschrijving van waar de video wordt gebruikt. */
  label: string;
}

/**
 * Voegt automatisch ?v=<version> toe aan een videolink (cache-busting).
 * Lege links blijven leeg zodat ontbrekende video's niet als gebroken speler verschijnen.
 */
export function videoUrl(asset: VideoAsset): string {
  const raw = asset.url.trim();
  if (!raw) return "";
  const base = raw.split("#")[0];
  const sep = base.includes("?") ? "&" : "?";
  return `${base}${sep}v=${asset.version}`;
}

/**
 * Centrale lijst met alle video's op de website.
 * Vervang een video (en bijbehorende poster) altijd alleen op deze plek en verhoog `version` met +1.
 */
export const VIDEOS = {
  // Hero videotunnel (bovenaan de homepage)
  heroTunnelA: {
    url: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797980174829-ozi3rc61.mp4",
    version: 1,
    label: "Hero videotunnel — clip A",
  },
  heroTunnelB: {
    url: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797980800337-6z5cch1z.mp4",
    version: 1,
    label: "Hero videotunnel — clip B",
  },

  // Full Width Media Slider — actieve geüploade video's
  sliderPickItUp: {
    url: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1798041145985-s886iwwt.mp4",
    version: 1,
    poster: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797980427369-lkdipjf6.png",
    label: "Media Slider — Promo - Pick It up",
  },
  sliderFpvOverbeek: {
    url: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1798492754351-cpnhlyzg.mp4",
    version: 1,
    poster: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797972770105-35kaur29.png",
    label: "Media Slider — FPV - overbeek makelaars",
  },
  sliderAuditiesGrease: {
    url: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1798041756113-yk7djfz9.mp4",
    version: 1,
    poster: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797972770105-eog39vn1.jpg",
    label: "Media Slider — Audities Grease - Clipjesfabriek",
  },

  // Full Width Media Slider — gereserveerde plekken (oude jouwserver.nl tijdelijke links verwijderd)
  sliderAquaLekdetectie: {
    url: "",
    version: 1,
    poster: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1798040389410-nops230m.jpg",
    label: "Media Slider — Promo - Aqua Lekdetectie (video nog toevoegen)",
  },
  sliderSameDayEdit1: {
    url: "",
    version: 1,
    poster: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1798040389409-98o8r9cs.jpg",
    label: "Media Slider — Same day edit (video nog toevoegen)",
  },
  sliderSameDayEdit2: {
    url: "",
    version: 1,
    poster: "https://visualsofdaan.nl/media/artiest/marcfloor-tivoli.jpg",
    label: "Media Slider — Same day edit 2 (video nog toevoegen)",
  },
  sliderPickItUp2: {
    url: "",
    version: 1,
    poster: "https://visualsofdaan.nl/media/artiest/russo-hello.jpg",
    label: "Media Slider — Promo - Pick It Up 2 (video nog toevoegen)",
  },
  sliderFashionCommercial: {
    url: "",
    version: 1,
    poster: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1798040389410-nops230m.jpg",
    label: "Media Slider — Fashion & Commercial Clip (video nog toevoegen)",
  },
  sliderLiveEvent: {
    url: "",
    version: 1,
    poster: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1798040389409-98o8r9cs.jpg",
    label: "Media Slider — Live Event Atmosphere (video nog toevoegen)",
  },
  sliderBackstageSfx: {
    url: "",
    version: 1,
    poster: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797882254504-ewgjkxgp.jpg",
    label: "Media Slider — Backstage & Special Effects (video nog toevoegen)",
  },

  // Footer portretvideo
  footerPortrait: {
    url: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1798369659949-j2gwj1kb.mp4",
    version: 1,
    poster: "https://storage.googleapis.com/webild/users/user_3NnLv1yic5Iv8clLAxrqcmNCjEb/uploaded-1797882254504-ewgjkxgp.jpg",
    label: "Footer — portretvideo Daan",
  },
} as const satisfies Record<string, VideoAsset>;

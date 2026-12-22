export interface MomPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  objectPosition?: string;
}

export const HARI_IBU_DATE = "22/12/26";

export const HARI_IBU_BG_MUSIC = "/hari-ibu/mama-liked-the-roses.mp3";

/** Resolve public asset paths for both Next.js root ("") and GitHub Pages subpath ("./") */
export function resolveHariIbuAsset(path: string, assetBase = ""): string {
  if (!assetBase) return path;
  const cleanBase = assetBase.endsWith("/") ? assetBase : `${assetBase}/`;
  return `${cleanBase}${path.replace(/^\/+/, "")}`;
}

/**
 * Isolated painterly watercolor flower sprites sourced from Pinterest
 * for the radial bloom reveal after the envelope opens.
 */
export const BLOOM_FLOWER_SPRITES = [
  "/hari-ibu/flowers/flower-1.webp", // Blush pink watercolor peony
  "/hari-ibu/flowers/flower-7.webp", // Cream ivory peony
  "/hari-ibu/flowers/flower-4.webp", // Pastel blush lily
  "/hari-ibu/flowers/flower-5.webp", // Soft pink hydrangea cluster
  "/hari-ibu/flowers/flower-6.webp", // Ivory magnolia with gold center
  "/hari-ibu/flowers/flower-3.webp", // Deep crimson watercolor rose
  "/hari-ibu/flowers/flower-8.webp", // Speckled blush Oriental lily
] as const;

export const HARI_IBU_QUOTES = [
  {
    id: "q1",
    position: "top-left" as const,
    text: "Seperti bunga, kehadiran Ibu selalu bikin rumah terasa hangat dan tenang.",
  },
  {
    id: "q2",
    position: "bottom-left" as const,
    text: "Terima kasih ya, Bu, sudah selalu sabar mengingatkan Rafi dengan penuh kasih.",
  },
  {
    id: "q3",
    position: "top-right" as const,
    text: "Doa dan sayang Ibu selalu tinggal di hati Rafi setiap hari.",
  },
  {
    id: "q4",
    position: "bottom-right" as const,
    text: "Semoga Ibu selalu sehat dan bahagia, sebagaimana Ibu selalu menjaga kami.",
  },
];

export const HERO_POLAROIDS: MomPhoto[] = [
  {
    id: "hero-1",
    src: "/hari-ibu/mom-portrait-1.jpg",
    alt: "Ibu tersenyum bahagia di atas perahu",
    caption: "Senyum terbaik",
    objectPosition: "62% 26%",
  },
  {
    id: "hero-2",
    src: "/hari-ibu/mom-closeup-2.jpg",
    alt: "Potret dekat Ibu saat berwisata di perahu",
    caption: "Ibu tersayang",
    objectPosition: "52% 20%",
  },
  {
    id: "hero-3",
    src: "/hari-ibu/mom-picnic-portrait.jpg",
    alt: "Ibu dan Bapak duduk santai saat makan bersama",
    caption: "Momen hangat",
    objectPosition: "48% 30%",
  },
];

export const MEMORY_GRID_PHOTOS: {
  featured: MomPhoto;
  bottomLeft: MomPhoto;
  bottomRight: MomPhoto;
  polaroids: MomPhoto[];
} = {
  featured: {
    id: "mem-featured",
    src: "/hari-ibu/mom-wide-1.jpg",
    alt: "Ibu tersenyum ceria sambil melambaikan tangan di atas perahu",
    caption: "Tawa dan senyum Ibu yang selalu menghangatkan suasana",
    objectPosition: "68% 26%",
  },
  bottomLeft: {
    id: "mem-bl",
    src: "/hari-ibu/mom-picnic-wide.jpg",
    alt: "Ibu dan Bapak menikmati bekal makan siang bersama saat jalan-jalan",
    caption: "Makan bersama penuh kehangatan",
    objectPosition: "50% 34%",
  },
  bottomRight: {
    id: "mem-br",
    src: "/hari-ibu/mom-boat-2.jpg",
    alt: "Ibu berfoto santai di atas perahu bersama Bapak",
    caption: "Momen jalan-jalan yang manis",
    objectPosition: "52% 24%",
  },
  polaroids: [
    {
      id: "mem-pol-1",
      src: "/hari-ibu/mom-picnic-solo.jpg",
      alt: "Potret candid Ibu dengan ekspresi lucu saat piknik",
      caption: "Ibu terbaik",
      objectPosition: "52% 24%",
    },
    {
      id: "mem-pol-2",
      src: "/hari-ibu/mom-portrait-1.jpg",
      alt: "Potret Ibu berhijab krem tersenyum hangat di perahu",
      caption: "Selalu bahagia",
      objectPosition: "62% 24%",
    },
    {
      id: "mem-pol-3",
      src: "/hari-ibu/mom-closeup-2.jpg",
      alt: "Potret close-up Ibu tersenyum manis di atas perahu",
      caption: "Kenangan indah",
      objectPosition: "52% 20%",
    },
  ],
};

export const HARI_IBU_LETTER = {
  salutation: "Untuk Ibu Tersayang,",
  paragraphs: [
    "Selamat Hari Ibu, Bu. Terima kasih sudah selalu sabar menghadapi Rafi sampai hari ini. Rafi minta maaf ya, Bu, kalau kadang masih seneng ngeyel atau nunda nunda kalo disuruh, apalagi pas Ibu lagi bangunin sholat subuh. Padahal Rafi tahu, Ibu mengingatkan terus itu karena Ibu sayang dan mau yang terbaik buat Rafi.",
    "Terima kasih juga buat semua doa Ibu yang tidak pernah putus, walaupun Rafi jarang bilang langsung. Pelan-pelan Rafi mau terus belajar biar lebih rajin sholatnya tanpa harus di ingetin ibu. Semoga Ibu selalu sehat, panjang umur, dan bahagia.",
  ],
  closing: "Dari anakmu,",
  signature: "Rafi",
};

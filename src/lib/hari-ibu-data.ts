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
  "/hari-ibu/flowers/flower-1.png", // Blush pink watercolor peony
  "/hari-ibu/flowers/flower-7.png", // Cream ivory peony
  "/hari-ibu/flowers/flower-4.png", // Pastel blush lily
  "/hari-ibu/flowers/flower-5.png", // Soft pink hydrangea cluster
  "/hari-ibu/flowers/flower-6.png", // Ivory magnolia with gold center
  "/hari-ibu/flowers/flower-3.png", // Deep crimson watercolor rose
  "/hari-ibu/flowers/flower-8.png", // Speckled blush Oriental lily
] as const;

export const HARI_IBU_QUOTES = [
  {
    id: "q1",
    position: "top-left" as const,
    text: "Seperti bunga, kehadiran Ibu selalu membawa ketenangan dan kebahagiaan.",
  },
  {
    id: "q2",
    position: "bottom-left" as const,
    text: "Seperti kelopak yang lembut, kasih sayang Ibu selalu memeluk dengan hangat dan aman.",
  },
  {
    id: "q3",
    position: "top-right" as const,
    text: "Bu, cinta Ibu terus mekar di hati kami setiap hari tanpa pernah layu.",
  },
  {
    id: "q4",
    position: "bottom-right" as const,
    text: "Kasih sayang Ibu selalu tumbuh dan menguatkan, apa pun musim kehidupan.",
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
    src: "/hari-ibu/mom-boat-blurred.jpg",
    alt: "Ibu di perahu dengan latar pepohonan hijau",
    caption: "Momen ceria",
    objectPosition: "68% 32%",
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
    src: "/hari-ibu/mom-boat-2.jpg",
    alt: "Ibu berfoto santai di atas perahu bersama keluarga",
    caption: "Momen jalan-jalan yang manis",
    objectPosition: "52% 24%",
  },
  bottomRight: {
    id: "mem-br",
    src: "/hari-ibu/mom-portrait-1.jpg",
    alt: "Potret Ibu berhijab krem tersenyum hangat di perahu",
    caption: "Gaya paling ceria dari Ibu",
    objectPosition: "60% 24%",
  },
  polaroids: [
    {
      id: "mem-pol-1",
      src: "/hari-ibu/mom-closeup-2.jpg",
      alt: "Potret close-up Ibu tersenyum manis",
      caption: "Ibu terbaik",
      objectPosition: "52% 20%",
    },
    {
      id: "mem-pol-2",
      src: "/hari-ibu/mom-boat-blurred.jpg",
      alt: "Ibu duduk santai di perahu dengan pemandangan air hijau",
      caption: "Selalu bahagia",
      objectPosition: "68% 28%",
    },
    {
      id: "mem-pol-3",
      src: "/hari-ibu/mom-wide-2.jpg",
      alt: "Ibu berpose ceria di perahu di tengah alam hijau",
      caption: "Kenangan indah",
      objectPosition: "50% 26%",
    },
  ],
};

export const HARI_IBU_LETTER = {
  salutation: "Untuk Ibu Tersayang,",
  paragraphs: [
    "Selamat Hari Ibu, Bu. Terima kasih atas kasih sayang, kesabaran, dan perhatian Ibu yang tidak pernah putus untuk kami. Selelah atau sesibuk apa pun hari Ibu, Ibu selalu hadir untuk mendengarkan, mendoakan, dan menguatkan langkah kami. Cinta Ibu bagaikan bunga yang selalu mekar di hidup kami—memberi kehangatan, keteduhan, dan kebahagiaan setiap hari. Mungkin tidak selalu terucap, tapi sungguh kami sangat bersyukur atas setiap pengorbanan Ibu.",
    "Bu, Ibu adalah sosok terindah sekaligus terkuat yang pernah kami miliki. Terima kasih atas semua nasihat, bimbingan, dan cinta tulus yang tak pernah meminta balasan. Semoga Ibu selalu diberi kesehatan, ketenangan, dan selalu merasakan betapa berharga serta dicintainya Ibu—bukan hanya hari ini, melainkan setiap hari. Ibu pantas mendapatkan segala kebahagiaan di dunia. Sayang Ibu selalu.",
  ],
  closing: "Dengan sepenuh hati,",
  signature: "Anakmu",
};

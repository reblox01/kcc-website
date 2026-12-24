/**
 * KCC site configuration.
 * Google Form: "Devenir membre | Korean Culture Club EMSI"
 * The rejoindre wizard posts natively to formResponse via a hidden iframe,
 * exactly like the Enactus EMSI Casa site. Entry IDs plug in here only.
 */
export const KCC = {
  instagram: "https://www.instagram.com/kcc.emsi/",
  email: "kcc.emsi@gmail.com",
  logo: "/images/insta/logo.webp",
  mark: "/images/kcc-mark.webp",
  emsiLogoWhite: "/images/emsi-logo-white.png",
  emsiLogoColor: "/images/emsi-logo-color.png",
};

/**
 * Latest Instagram posts, newest first. Embeds are served live by
 * Instagram for each permalink; update this list when the club posts.
 * Picnic post dated 22 Dec 2026 is the latest known post.
 */
export const INSTAGRAM_POSTS = [
  {
    permalink: "https://www.instagram.com/p/DhQKRP2gCXZ/",
    caption: "Korean Picnic, Parc de la Ligue Arabe",
    date: "22 décembre 2026",
  },
  {
    permalink: "https://www.instagram.com/p/Dfe5Dj8gMUX/",
    caption: "Atelier cuisine coréenne, Let's Make Kimbap",
    date: "Novembre 2026",
  },
  {
    permalink: "https://www.instagram.com/p/Deokon8g1hn/",
    caption: "Cérémonie d'ouverture du club",
    date: "24 octobre 2026",
  },
];

export const JOIN_FORM = {
  publicUrl:
    "https://docs.google.com/forms/d/e/1FAIpQLSfKSHBEYGYC8P_UkRX7MDOdb0NeIOQX5sxIaM9Pl7h1lD2Ynw/viewform",
  action:
    "https://docs.google.com/forms/d/e/1FAIpQLSfKSHBEYGYC8P_UkRX7MDOdb0NeIOQX5sxIaM9Pl7h1lD2Ynw/formResponse",
  entries: {
    nom: "entry.1324514920",
    email: "entry.755127881",
    telephone: "entry.844022277",
    site: "entry.1686247439",
    anneeFiliere: "entry.530950384",
    interets: "entry.265626407",
    niveau: "entry.21430066",
    motivation: "entry.1765234216",
  },
  sites: ["Roudani", "Moulay Youssef", "Les Orangers", "Casa Anfa", "Centre", "Autre"],
  interets: [
    "K-pop",
    "K-drama",
    "Gastronomie coréenne",
    "Langue coréenne",
    "Jeux traditionnels",
    "Culture et histoire",
  ],
  niveaux: ["Débutant", "Je connais quelques mots", "Intermédiaire", "Avancé"],
};

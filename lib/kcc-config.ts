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
};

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

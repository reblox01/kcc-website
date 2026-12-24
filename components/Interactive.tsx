"use client";

import { useState } from "react";
import {
  Music,
  UtensilsCrossed,
  Languages,
  Clapperboard,
  Dices,
  Landmark,
  Instagram,
  Mail,
  Check,
  ArrowUpRight,
} from "lucide-react";

const ACTIVITIES = [
  {
    id: "kpop",
    icon: Music,
    title: "K-pop",
    kr: "케이팝",
    color: "bg-red text-paper",
    text: "Écoutes, chorégraphies, soirées clip et discussions sur les groupes qui font vibrer Séoul et Casa.",
    detail: "Le son qui a fait découvrir la Corée à toute une génération, vécu ensemble, pas chacun dans son casque.",
  },
  {
    id: "food",
    icon: UtensilsCrossed,
    title: "Gastronomie",
    kr: "음식",
    color: "bg-gold text-ink",
    text: "Kimchi, kimbap, tteokbokki, barbecue coréen. On goûte, on compare, on apprend ce qu'il y a derrière chaque plat.",
    detail: "La table coréenne est un rituel de partage. Nos sorties food sont le coeur du club.",
  },
  {
    id: "langue",
    icon: Languages,
    title: "Langue coréenne",
    kr: "한국어",
    color: "bg-blue text-paper",
    text: "Hangul, premières phrases, prononciation. 안녕하세요 devient vite un réflexe, pas une leçon.",
    detail: "Apprendre une langue, c'est ouvrir une porte. On la pousse ensemble, à notre rythme.",
  },
  {
    id: "drama",
    icon: Clapperboard,
    title: "K-drama",
    kr: "드라마",
    color: "bg-ink text-paper",
    text: "Projections, recommandations et débats sur les séries qui ont conquis le monde entier.",
    detail: "Un épisode, puis deux heures de discussion. C'est aussi ça, la culture.",
  },
  {
    id: "jeux",
    icon: Dices,
    title: "Jeux traditionnels",
    kr: "전통놀이",
    color: "bg-jade text-paper",
    text: "Ddakji, yutnori et jeux de cour coréens. Simple, physique, et redoutablement addictif.",
    detail: "Les jeux que les Coréens se transmettent depuis des siècles, testés sur la pelouse de Casa.",
  },
  {
    id: "culture",
    icon: Landmark,
    title: "Culture et histoire",
    kr: "문화",
    color: "bg-paper-2 text-ink",
    text: "Hanbok, hanok, fêtes traditionnelles et histoire. Comprendre la Corée au-delà des tendances.",
    detail: "Derrière chaque tendance, il y a mille ans d'histoire. On prend le temps de la raconter.",
  },
];

export function Activities() {
  const [active, setActive] = useState(ACTIVITIES[0]);
  const Icon = active.icon;

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Univers du club">
        {ACTIVITIES.map((a) => (
          <button
            key={a.id}
            role="tab"
            aria-selected={active.id === a.id}
            onClick={() => setActive(a)}
            className={`btn-primary rounded-full px-5 py-2.5 text-sm font-bold ${
              active.id === a.id
                ? "bg-ink text-paper"
                : "bg-paper-2 text-ink hover:bg-ink hover:text-paper"
            }`}
          >
            {a.title}
          </button>
        ))}
      </div>

      <div
        key={active.id}
        className={`spotlight mt-6 grid gap-8 rounded-[2rem] p-8 sm:p-12 lg:grid-cols-[1.2fr_1fr] ${active.color}`}
      >
        <div>
          <Icon className="h-10 w-10" strokeWidth={1.8} aria-hidden="true" />
          <h3 className="display mt-6 text-5xl font-black sm:text-7xl">{active.title}</h3>
          <p className="mt-5 max-w-xl text-lg leading-relaxed font-medium">{active.text}</p>
          <p className="mt-4 max-w-xl leading-relaxed opacity-80">{active.detail}</p>
        </div>
        <div className="flex items-end justify-start lg:justify-end" aria-hidden="true">
          <span className="kr text-[clamp(4.5rem,14vw,10rem)] leading-none font-black opacity-90">
            {active.kr}
          </span>
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" data-reveal-group>
        {ACTIVITIES.map((a) => {
          const CardIcon = a.icon;
          return (
            <button
              key={a.id}
              onClick={() => setActive(a)}
              data-reveal
              className="spotlight card-lift group rounded-[1.5rem] bg-paper-2 p-6 text-left text-ink"
            >
              <div className="flex items-start justify-between">
                <CardIcon className="h-7 w-7" strokeWidth={1.8} aria-hidden="true" />
                <span className="kr text-2xl font-black text-red" aria-hidden="true">
                  {a.kr}
                </span>
              </div>
              <span className="display mt-8 block text-2xl font-black">{a.title}</span>
              <span className="mt-2 block text-sm leading-relaxed opacity-75">{a.text}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

const TIERS = [
  {
    id: "evenement",
    name: "Partenaire événement",
    kr: "행사",
    pitch: "Votre marque au coeur d'un événement KCC, comme notre Korean Picnic.",
    perks: [
      "Présence de votre logo sur l'affiche et les stories de l'événement",
      "Dégustation ou stand devant nos étudiants",
      "Reel et post de remerciement sur @kcc.emsi",
    ],
  },
  {
    id: "officiel",
    name: "Partenaire officiel",
    kr: "공식",
    pitch: "Une collaboration sur la saison, pas un coup unique.",
    perks: [
      "Visibilité sur tous nos événements du semestre",
      "Contenus dédiés sur Instagram, stories et reels",
      "Offres étudiants négociées pour nos membres",
      "Présence sur ce site, dans la section partenaires",
    ],
  },
  {
    id: "majeur",
    name: "Partenaire majeur",
    kr: "주요",
    pitch: "Le nom associé à la naissance du club, dès la première année.",
    perks: [
      "Naming d'un événement phare du club",
      "Logo en première place sur nos supports",
      "Accès direct à une audience étudiante passionnée par la Corée",
      "Bilan de visibilité après chaque événement",
    ],
  },
];

export function SponsorPicker() {
  const [tier, setTier] = useState(TIERS[0]);
  const mailto = `mailto:kcc.emsi@gmail.com?subject=${encodeURIComponent(
    `Partenariat KCC · ${tier.name}`
  )}&body=${encodeURIComponent(
    `Bonjour KCC,\n\nNous sommes intéressés par la formule "${tier.name}" pour soutenir le Korean Culture Club de l'EMSI.\n\nPouvez-vous nous envoyer les détails ?\n\nMerci.`
  )}`;

  return (
    <div>
      <div className="grid gap-4 lg:grid-cols-3" data-reveal-group>
        {TIERS.map((t) => (
          <button
            key={t.id}
            onClick={() => setTier(t)}
            data-reveal
            aria-pressed={tier.id === t.id}
            className={`spotlight card-lift rounded-[1.5rem] p-7 text-left transition-colors ${
              tier.id === t.id ? "bg-red text-paper" : "bg-ink-2 text-paper"
            }`}
          >
            <div className="flex items-start justify-between">
              <span className="display text-2xl font-black">{t.name}</span>
              <span className="kr text-xl font-black opacity-70" aria-hidden="true">
                {t.kr}
              </span>
            </div>
            <span className="mt-3 block leading-relaxed opacity-85">{t.pitch}</span>
            <span className="mt-6 block text-sm font-bold opacity-70">
              Formule sur mesure, discutons-en
            </span>
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-8 rounded-[2rem] bg-paper p-8 text-ink sm:p-12 lg:grid-cols-[1fr_auto] lg:items-center">
        <div>
          <h3 className="display text-3xl font-black sm:text-4xl">
            {tier.name}, concrètement
          </h3>
          <ul className="mt-5 space-y-3">
            {tier.perks.map((perk) => (
              <li key={perk} className="flex gap-3 leading-relaxed font-medium">
                <Check className="mt-1 h-5 w-5 shrink-0 text-red" aria-hidden="true" />
                {perk}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-3">
          <a
            href={mailto}
            className="btn-primary inline-flex items-center justify-center gap-2 rounded-full bg-ink px-7 py-4 font-bold text-paper"
          >
            <Mail className="h-5 w-5" aria-hidden="true" />
            Écrire au club
          </a>
          <a
            href="https://www.instagram.com/kcc.emsi/"
            target="_blank"
            rel="noreferrer"
            className="btn-primary inline-flex items-center justify-center gap-2 rounded-full bg-paper-2 px-7 py-4 font-bold text-ink"
          >
            <Instagram className="h-5 w-5" aria-hidden="true" />
            @kcc.emsi
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}

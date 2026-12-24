"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Music,
  UtensilsCrossed,
  Languages,
  Clapperboard,
  Dices,
  Landmark,
} from "lucide-react";

const CARDS = [
  {
    icon: Music,
    title: "K-pop",
    kr: "케이팝",
    cls: "bg-red text-paper",
    text: "Écoutes, chorégraphies, soirées clip. Le son qui a fait découvrir la Corée à toute une génération, vécu ensemble, pas chacun dans son casque.",
    img: "/images/insta/club-stands.jpg",
    alt: "Affiche KCC des stands de clubs à l'EMSI",
  },
  {
    icon: UtensilsCrossed,
    title: "Gastronomie",
    kr: "음식",
    cls: "bg-pink text-ink",
    text: "Kimchi, kimbap, tteokbokki. Notre atelier kimbap a réuni les étudiants autour de la table coréenne, le coeur du club.",
    img: "/images/insta/kimbap-workshop.webp",
    alt: "Affiche de l'atelier cuisine coréenne KCC, Let's Make Kimbap",
  },
  {
    icon: Languages,
    title: "Langue coréenne",
    kr: "한국어",
    cls: "bg-blue text-paper",
    text: "Hangul, premières phrases, prononciation. 안녕하세요 devient vite un réflexe, pas une leçon.",
    img: "/images/insta/opening.jpg",
    alt: "Affiche de la cérémonie d'ouverture KCC du 24 octobre 2026",
  },
  {
    icon: Clapperboard,
    title: "K-drama",
    kr: "드라마",
    cls: "bg-ink text-paper",
    text: "Projections, recommandations et débats. Un épisode, puis deux heures de discussion. C'est aussi ça, la culture.",
    img: "/images/insta/launch.jpg",
    alt: "Visuel de lancement du Korean Culture Club EMSI",
  },
  {
    icon: Dices,
    title: "Jeux traditionnels",
    kr: "전통놀이",
    cls: "bg-pink-deep text-paper",
    text: "Ddakji, yutnori et jeux de cour coréens, testés sur la pelouse du Parc de la Ligue Arabe lors de notre Korean Picnic.",
    img: "/images/insta/picnic.webp",
    alt: "Affiche du Korean Picnic KCC au Parc de la Ligue Arabe",
  },
  {
    icon: Landmark,
    title: "Culture et histoire",
    kr: "문화",
    cls: "bg-paper text-ink",
    text: "Hanbok, hanok, fêtes traditionnelles. Derrière chaque tendance, il y a mille ans d'histoire. On prend le temps de la raconter.",
    img: "/images/insta/recruitment.jpg",
    alt: "Affiche de recrutement KCC EMSI",
  },
];

/**
 * Stacked cards: each card sticks, the next slides over it while the
 * previous scales down and dims. GSAP ScrollTrigger scrub, with a
 * plain stacked layout when reduced motion is preferred.
 */
export function StackedUnivers() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-stack-card]");
      cards.forEach((card, i) => {
        if (i === cards.length - 1) return;
        gsap.to(card, {
          scale: 0.92,
          opacity: 0.55,
          filter: "blur(2px)",
          transformOrigin: "center top",
          ease: "none",
          scrollTrigger: {
            trigger: cards[i + 1],
            start: "top bottom",
            end: "top top+=120",
            scrub: true,
          },
        });
      });
      gsap.utils.toArray<HTMLElement>("[data-stack-img]").forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: -6 },
          {
            yPercent: 6,
            ease: "none",
            scrollTrigger: {
              trigger: img.closest("[data-stack-card]"),
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} className="relative">
      {CARDS.map((card, i) => {
        const Icon = card.icon;
        return (
          <article
            key={card.title}
            data-stack-card
            className={`sticky overflow-hidden rounded-[2rem] shadow-2xl ${card.cls}`}
            style={{ top: `${88 + i * 14}px`, marginBottom: i === CARDS.length - 1 ? 0 : "2.5rem" }}
          >
            <div className="grid lg:grid-cols-[1.15fr_1fr]">
              <div className="p-8 sm:p-12">
                <div className="flex items-center justify-between">
                  <Icon className="h-10 w-10" strokeWidth={1.8} aria-hidden="true" />
                  <span className="display text-lg font-black opacity-60">
                    {String(i + 1).padStart(2, "0")} / 06
                  </span>
                </div>
                <h3 className="display mt-8 text-5xl font-black sm:text-7xl">{card.title}</h3>
                <p className="kr mt-3 text-3xl font-black opacity-80" aria-hidden="true">
                  {card.kr}
                </p>
                <p className="mt-5 max-w-xl text-lg leading-relaxed font-medium">{card.text}</p>
              </div>
              <div className="relative min-h-64 overflow-hidden lg:min-h-[26rem]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  data-stack-img
                  src={card.img}
                  alt={card.alt}
                  loading="lazy"
                  className="absolute inset-0 h-[112%] w-full object-cover object-top"
                />
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}

import {
  Instagram,
  Mail,
  MapPin,
  CalendarDays,
  Coffee,
  Music,
  Camera,
  Dices,
  ArrowDown,
  ArrowUpRight,
  Sparkles,
  Users,
  HeartHandshake,
} from "lucide-react";
import ShaderHero from "@/components/ShaderHero";
import Motion from "@/components/Motion";
import { SponsorPicker } from "@/components/Interactive";
import { StackedUnivers } from "@/components/Stacked";
import { JoinWizard, ContactForm } from "@/components/Forms";
import { FormGate } from "@/components/Gates";
import { InstagramFeed } from "@/components/InstagramFeed";
import {
  Taegeuk,
  HanokRoof,
  DancheongPattern,
  SeoulSkyline,
  PicnicSun,
  HangulPoster,
  FanArt,
} from "@/components/Art";

const INSTAGRAM = "https://www.instagram.com/kcc.emsi/";

function SplitWord({ word, className = "", charClass = "" }: { word: string; className?: string; charClass?: string }) {
  return (
    <span className={`inline-block overflow-hidden pb-[0.08em] -mb-[0.08em] align-bottom ${className}`}>
      {word.split("").map((ch, i) => (
        <span key={i} data-hero-char className={`inline-block will-change-transform ${charClass}`} style={charClass ? { animationDelay: `${i * -0.45}s` } : undefined}>
          {ch === " " ? "\u00A0" : ch}
        </span>
      ))}
    </span>
  );
}

const MANIFESTO =
  "Un club né à l'EMSI en septembre 2026, par des étudiants qui regardaient Séoul de loin et qui ont décidé de la vivre ici, à Casablanca, ensemble.";

export default function Home() {
  return (
    <main className="bg-ink text-paper">
      <Motion />

      {/* Nav: transparent with cream mark in hero, cream bar with navy
          mark after hero. State toggled by GSAP ScrollTrigger in Motion. */}
      <header data-nav className="nav-shell fixed inset-x-0 top-0 z-50">
        <div data-scroll-progress className="dancheong absolute inset-x-0 top-0 h-1 origin-left scale-x-0" aria-hidden="true" />
        <nav
          className="mx-auto flex max-w-[1400px] items-center justify-between px-5 py-3.5 sm:px-8"
          aria-label="Navigation principale"
        >
          <a href="#top" aria-label="KCC, retour en haut" className="relative flex items-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/kcc-mark-cream.webp" alt="KCC, Korean Culture Club EMSI" className="nav-mark-cream h-9 w-auto transition-opacity duration-500 sm:h-10" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/kcc-mark.webp" alt="" aria-hidden="true" className="nav-mark-navy absolute top-0 left-0 h-9 w-auto opacity-0 transition-opacity duration-500 sm:h-10" />
          </a>
          <div className="hidden items-center gap-8 font-semibold md:flex">
            <a href="#club" className="hover:opacity-70">Le club</a>
            <a href="#univers" className="hover:opacity-70">Univers</a>
            <a href="#evenements" className="hover:opacity-70">Événements</a>
            <a href="#sponsor" className="hover:opacity-70">Sponsor</a>
            <a href="#rejoindre" className="hover:opacity-70">Rejoindre</a>
            <a href="#contact" className="hover:opacity-70">Contact</a>
          </div>
          <div className="flex items-center gap-2.5">
            <a
              href="#rejoindre"
              className="btn-primary inline-flex items-center gap-2 rounded-full bg-red px-5 py-2.5 text-sm font-bold text-paper"
            >
              Rejoindre
            </a>
            <a
              href={INSTAGRAM}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram du club, @kcc.emsi"
              className="btn-primary nav-ig inline-flex h-10 w-10 items-center justify-center rounded-full"
            >
              <Instagram className="h-5 w-5" aria-hidden="true" />
            </a>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section id="top" className="relative flex min-h-svh flex-col overflow-hidden">
        <ShaderHero />
        <div
          className="kr vertical pointer-events-none absolute top-28 right-4 hidden text-2xl font-black tracking-[0.35em] text-paper/70 sm:block lg:right-10"
          data-parallax="40"
          aria-hidden="true"
        >
          한국문화클럽
        </div>
        <div
          className="kr pointer-events-none absolute -bottom-10 left-0 text-[26vw] leading-none font-black whitespace-nowrap text-paper/[0.07] select-none"
          data-parallax="-30"
          aria-hidden="true"
        >
          안녕하세요
        </div>

        <div className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-1 flex-col justify-end px-5 pt-32 pb-10 sm:px-8" data-hero-content>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img data-hero src="/images/insta/logo.webp" alt="Logo du Korean Culture Club EMSI" className="float-y mb-6 h-28 w-28 rounded-full bg-paper object-cover shadow-2xl ring-4 ring-pink sm:h-36 sm:w-36" />
          <div data-hero className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <p className="kr text-xl font-black text-gold sm:text-2xl">
              한국문화클럽 · EMSI Casablanca
            </p>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/emsi-logo-white.png" alt="EMSI, École Marocaine des Sciences de l'Ingénieur" className="h-9 w-auto opacity-90 sm:h-10" />
          </div>
          <h1 className="display mt-4 text-[clamp(2.7rem,11.5vw,10.5rem)] font-black">
            <SplitWord word="La Corée," />
            <br />
<SplitWord word="à Casablanca." charClass="gradient-text" />
          </h1>
          <div className="mt-8 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <p data-hero className="max-w-xl text-lg leading-relaxed font-medium sm:text-xl">
              Le Korean Culture Club de l&apos;EMSI. K-pop, gastronomie, langue,
              K-drama et jeux traditionnels, vécus entre étudiants.
            </p>
            <div data-hero className="flex flex-wrap items-center gap-3">
              <a
                href={INSTAGRAM}
                target="_blank"
                rel="noreferrer"
                className="btn-primary inline-flex items-center gap-2 rounded-full bg-red px-7 py-4 font-bold text-paper"
              >
                <Instagram className="h-5 w-5" aria-hidden="true" />
                Suivre @kcc.emsi
              </a>
              <a
                href="#sponsor"
                className="btn-primary inline-flex items-center gap-2 rounded-full bg-paper px-7 py-4 font-bold text-ink"
              >
                <HeartHandshake className="h-5 w-5" aria-hidden="true" />
                Devenir sponsor
              </a>
            </div>
          </div>
          <div data-hero className="mt-12 flex items-center justify-between border-t border-paper/25 pt-5 text-sm font-semibold">
            <span>Connect / Learn / Share</span>
            <span className="hidden sm:inline">Environ 260 abonnés sur Instagram, et ça grandit</span>
            <a href="#club" className="inline-flex items-center gap-2 hover:opacity-70">
              Découvrir <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Marquee */}
      <div className="overflow-hidden bg-red py-4 text-paper" aria-hidden="true">
        <div className="marquee-track" data-marquee>
          {[0, 1].map((copy) => (
            <div key={copy} className="display flex shrink-0 items-center gap-8 pr-8 text-3xl font-black whitespace-nowrap sm:text-4xl">
              {["CONNECT", "연결", "LEARN", "배우다", "SHARE", "나누다", "KCC EMSI", "한국문화클럽"].map(
                (w) => (
                  <span key={w} className="flex items-center gap-8">
                    <span className={/[\u3131-\uD79D]/.test(w) ? "kr" : ""}>{w}</span>
                    <Sparkles className="h-6 w-6 text-gold" />
                  </span>
                )
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Manifesto */}
      <section id="club" className="hanji text-ink">
        <div className="mx-auto max-w-[1400px] px-5 py-24 sm:px-8 sm:py-36">
          <div className="grid gap-12 lg:grid-cols-[1fr_320px] lg:gap-20">
            <div>
              <h2 className="display text-5xl font-black sm:text-7xl" data-reveal-solo>
                Séoul commence ici.
              </h2>
              <p className="mt-10 max-w-4xl text-3xl leading-[1.15] font-extrabold tracking-[-0.02em] sm:text-5xl">
                {MANIFESTO.split(" ").map((word, i) => (
                  <span key={i} data-word>
                    {word}{" "}
                  </span>
                ))}
              </p>
            </div>
            <div className="relative" data-reveal-solo>
              <Taegeuk className="spin-slow float-y w-44 sm:w-56 lg:ml-auto" />
              <p className="kr mt-6 text-3xl font-black lg:text-right" aria-hidden="true">
                연결 · 배우다 · 나누다
              </p>
              <p className="mt-2 font-semibold opacity-70 lg:text-right">
                Se connecter, apprendre, partager. Notre devise, dans les deux langues.
              </p>
            </div>
          </div>

          <div className="mt-20 grid gap-4 sm:grid-cols-3" data-reveal-group>
            {[
              { big: "2026", label: "Lancement du club à l'EMSI, en septembre" },
              { big: "260", label: "Abonnés environ sur Instagram, dès les premiers mois" },
              { big: "6", label: "Univers : K-pop, food, langue, drama, jeux, culture" },
            ].map((s) => (
              <div key={s.label} data-reveal className="spotlight rounded-[1.5rem] bg-paper-2 p-7">
                <span className="display block text-6xl font-black text-red">{s.big}</span>
                <span className="mt-3 block leading-relaxed font-semibold">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="dancheong h-4" aria-hidden="true" />
      </section>

      {/* Activities */}
      <section id="univers" className="hanji text-ink">
        <div className="mx-auto max-w-[1400px] px-5 py-24 sm:px-8 sm:py-32">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="display max-w-2xl text-5xl font-black sm:text-7xl" data-reveal-solo>
              Six façons de vivre la Corée.
            </h2>
            <p className="kr text-4xl font-black text-blue" aria-hidden="true" data-parallax="24">
              우리 세계
            </p>
          </div>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed font-medium" data-reveal-solo>
            Fais défiler : six cartes, six portes vers la Corée, avec les vraies
            affiches du club. Toutes mènent au même endroit : une communauté.
          </p>
          <div className="mt-12">
            <StackedUnivers />
          </div>
        </div>
      </section>

      {/* Events */}
      <section id="evenements" className="relative overflow-hidden bg-blue-deep">
        <div
          className="kr pointer-events-none absolute top-6 right-0 text-[18vw] leading-none font-black whitespace-nowrap text-paper/[0.06] select-none"
          data-parallax="-24"
          aria-hidden="true"
        >
          행사
        </div>
        <div className="relative mx-auto max-w-[1400px] px-5 py-24 sm:px-8 sm:py-36">
          <h2 className="display text-5xl font-black sm:text-7xl" data-reveal-solo>
            Le prochain rendez-vous.
          </h2>

          <article className="beam mt-14 rounded-[2rem] bg-paper p-[3px]" data-reveal-solo>
            <div className="relative z-10 grid overflow-hidden rounded-[calc(2rem-3px)] bg-ink lg:grid-cols-2">
              <PicnicSun className="h-72 w-full object-cover lg:h-full" />
              <div className="p-8 sm:p-12">
                <p className="kr text-xl font-black text-gold">한국 피크닉</p>
                <h3 className="display mt-3 text-5xl font-black sm:text-6xl">Korean Picnic</h3>
                <div className="mt-7 space-y-3 font-semibold">
                  <p className="flex items-center gap-3">
                    <CalendarDays className="h-5 w-5 text-red" aria-hidden="true" />
                    Dimanche 27 décembre 2026
                  </p>
                  <p className="flex items-center gap-3">
                    <MapPin className="h-5 w-5 text-red" aria-hidden="true" />
                    Parc de la Ligue Arabe, boulevard Moulay Youssef, Casablanca
                  </p>
                </div>
                <ul className="mt-8 grid grid-cols-2 gap-4">
                  {[
                    { icon: Coffee, label: "Petit déjeuner partagé" },
                    { icon: Dices, label: "Jeux coréens" },
                    { icon: Music, label: "Musique" },
                    { icon: Camera, label: "Photos" },
                  ].map((item) => (
                    <li key={item.label} className="flex items-center gap-3 rounded-2xl bg-ink-2 px-4 py-3 font-semibold">
                      <item.icon className="h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
                      {item.label}
                    </li>
                  ))}
                </ul>
                <a
                  href={INSTAGRAM}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary mt-9 inline-flex items-center gap-2 rounded-full bg-red px-7 py-4 font-bold text-paper"
                >
                  Rejoignez-nous sur Instagram
                  <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </article>

          <div className="mt-6 grid gap-4 lg:grid-cols-2" data-reveal-group>
            <article data-reveal className="spotlight rounded-[2rem] bg-ink p-8 sm:p-10">
              <p className="kr text-lg font-black text-gold">개막식</p>
              <h3 className="display mt-2 text-4xl font-black">Cérémonie d&apos;ouverture</h3>
              <p className="mt-4 leading-relaxed font-medium opacity-85">
                Le 24 octobre 2026, à l&apos;EMSI Les Orangers. Présentation du club,
                activités en langue coréenne et premières rencontres. Le jour où KCC
                est devenu réel.
              </p>
            </article>
            <article data-reveal className="spotlight rounded-[2rem] bg-paper p-8 text-ink sm:p-10">
              <p className="kr text-lg font-black text-red">다음은?</p>
              <h3 className="display mt-2 text-4xl font-black">Et ensuite ?</h3>
              <p className="mt-4 leading-relaxed font-medium opacity-85">
                Ateliers langue, sorties gastronomiques, projections et soirées K-pop.
                Les prochaines dates sont annoncées en premier sur Instagram.
              </p>
              <a
                href={INSTAGRAM}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex items-center gap-2 font-bold text-red hover:opacity-75"
              >
                Voir les annonces <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </article>
          </div>
        </div>
      </section>

      {/* Latest Instagram posts */}
      <section id="posts" className="bg-ink">
        <div className="mx-auto max-w-[1400px] px-5 py-24 sm:px-8 sm:py-32">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="display max-w-2xl text-5xl font-black sm:text-7xl" data-reveal-solo>
              Le club, en reel.
            </h2>
            <p className="max-w-sm leading-relaxed font-medium opacity-80" data-reveal-solo>
              Le club vit sur Instagram : annonces, ateliers et sorties,
              en direct depuis <span className="font-bold text-pink">@kcc.emsi</span>.
            </p>
          </div>
          <div className="mt-14">
            <InstagramFeed />
          </div>
        </div>
        <div className="dancheong h-4" aria-hidden="true" />
      </section>

      {/* Sponsor */}
      <section id="sponsor" className="relative overflow-hidden bg-ink">
        <div
          className="kr pointer-events-none absolute -top-8 left-0 text-[20vw] leading-none font-black whitespace-nowrap text-red/[0.09] select-none"
          data-parallax="26"
          aria-hidden="true"
        >
          후원
        </div>
        <div className="relative mx-auto max-w-[1400px] px-5 py-24 sm:px-8 sm:py-36">
          <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-end">
            <div>
              <h2 className="display text-5xl font-black sm:text-7xl" data-reveal-solo>
                Devenez notre{" "}
                <span className="gradient-text">premier sponsor.</span>
              </h2>
              <p className="mt-7 max-w-2xl text-lg leading-relaxed font-medium opacity-90" data-reveal-solo>
                KCC vient de naître et grandit vite : environ 260 abonnés en quelques mois,
                des événements qui rassemblent les étudiants de l&apos;EMSI autour de la Corée.
                La première marque qui nous soutient aura son nom associé à cette histoire dès le début.
              </p>
            </div>
            <div className="grid gap-4" data-reveal-group>
              {[
                { icon: Users, text: "Une audience étudiante ciblée, passionnée par la Corée" },
                { icon: Camera, text: "Du contenu réel : stories, reels et photos à chaque événement" },
                { icon: HeartHandshake, text: "Un partenariat humain, construit avec le bureau du club" },
              ].map((item) => (
                <div key={item.text} data-reveal className="flex items-start gap-4 rounded-[1.5rem] bg-ink-2 p-5">
                  <item.icon className="mt-0.5 h-6 w-6 shrink-0 text-gold" aria-hidden="true" />
                  <p className="leading-relaxed font-semibold">{item.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-14">
            <SponsorPicker />
          </div>

          <p className="mt-8 text-sm font-semibold opacity-60">
            Restaurants coréens, épiceries asiatiques, K-beauty, librairies, cafés :
            si vos clients aiment la Corée, nos membres sont vos futurs clients.
          </p>
        </div>
      </section>

      {/* Join */}
      <section id="rejoindre" className="relative overflow-hidden bg-red text-paper">
        <div
          className="kr pointer-events-none absolute right-0 -bottom-16 text-[24vw] leading-none font-black whitespace-nowrap text-paper/[0.12] select-none"
          data-parallax="-20"
          aria-hidden="true"
        >
          함께해요
        </div>
        <div className="relative mx-auto max-w-[1400px] px-5 py-24 sm:px-8 sm:py-32">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-start">
            <div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/insta/logo.webp" alt="Logo du Korean Culture Club EMSI" className="h-24 w-24 rounded-full bg-paper object-cover ring-4 ring-paper/60" data-reveal-solo />
              <h2 className="display mt-6 text-6xl font-black sm:text-8xl" data-reveal-solo>
                Rejoins le club.
              </h2>
              <p className="mt-7 max-w-xl text-lg leading-relaxed font-medium sm:text-xl" data-reveal-solo>
                Étudiant à l&apos;EMSI et curieux de la Corée ? Inscris-toi ici en
                une minute. Le bureau te contactera sur WhatsApp pour la suite.
              </p>
              <a
                href={INSTAGRAM}
                target="_blank"
                rel="noreferrer"
                className="btn-primary mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-8 py-4 font-bold text-paper"
                data-reveal-solo
              >
                <Instagram className="h-5 w-5" aria-hidden="true" />
                @kcc.emsi
              </a>
            </div>
            <div data-reveal-solo>
              <FormGate
                id="rejoindre"
                dark
                ctaTitle="Prêt à nous rejoindre ?"
                ctaText="Cinq petites étapes, une minute. Tes réponses arrivent directement au bureau du club."
                ctaLabel="Ouvrir le formulaire"
              >
                <JoinWizard />
              </FormGate>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="relative overflow-hidden bg-ink">
        <div
          className="kr pointer-events-none absolute -top-8 right-0 text-[18vw] leading-none font-black whitespace-nowrap text-pink/[0.08] select-none"
          data-parallax="22"
          aria-hidden="true"
        >
          연락
        </div>
        <div className="relative mx-auto max-w-[1400px] px-5 py-24 sm:px-8 sm:py-32">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-start">
            <div>
              <h2 className="display text-5xl font-black sm:text-7xl" data-reveal-solo>
                Sponsor, partenaire, <span className="gradient-text">parlons-nous.</span>
              </h2>
              <p className="mt-7 max-w-xl text-lg leading-relaxed font-medium opacity-90" data-reveal-solo>
                Restaurant coréen, épicerie asiatique, K-beauty, café, lieu pour nos
                ateliers : écris au club. On répond vite, et on construit des
                collaborations qui donnent envie de revenir.
              </p>
              <a
                href="mailto:kcc.emsi@gmail.com"
                className="btn-primary mt-8 inline-flex items-center gap-2 rounded-full bg-paper px-8 py-4 font-bold text-ink"
                data-reveal-solo
              >
                <Mail className="h-5 w-5" aria-hidden="true" />
                kcc.emsi@gmail.com
              </a>
            </div>
            <div data-reveal-solo>
              <FormGate
                id="contact"
                ctaTitle="Une collaboration en tête ?"
                ctaText="Sponsor, partenaire, lieu pour nos ateliers : dis-nous tout, on te répond vite."
                ctaLabel="Ouvrir le formulaire"
              >
                <ContactForm />
              </FormGate>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-ink">
        <div className="mx-auto max-w-[1400px] px-5 pt-20 pb-10 sm:px-8">
          <div className="flex flex-wrap items-start justify-between gap-10">
            <div>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/kcc-mark-cream.webp" alt="KCC, Korean Culture Club" className="h-14 w-auto" />
                <span className="display text-2xl font-black text-paper/50" aria-hidden="true">×</span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/emsi-logo-white.png" alt="EMSI, École Marocaine des Sciences de l'Ingénieur" className="h-11 w-auto opacity-90" />
              </div>
              <p className="mt-4 max-w-sm leading-relaxed font-medium opacity-75">
                Club de l&apos;EMSI Casablanca. Korean Culture Club,
                Connect, Learn, Share.
              </p>
            </div>
            <nav className="flex gap-16 font-semibold" aria-label="Pied de page">
              <div className="flex flex-col gap-3">
                <a href="#club" className="hover:opacity-70">Le club</a>
                <a href="#univers" className="hover:opacity-70">Univers</a>
                <a href="#evenements" className="hover:opacity-70">Événements</a>
              </div>
              <div className="flex flex-col gap-3">
                <a href="#sponsor" className="hover:opacity-70">Devenir sponsor</a>
                <a href="#rejoindre" className="hover:opacity-70">Rejoindre le club</a>
                <a href="#contact" className="hover:opacity-70">Contact</a>
                <div className="mt-1 flex gap-3">
                  <a
                    href={INSTAGRAM}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Instagram du club, @kcc.emsi"
                    title="@kcc.emsi"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-paper/30 text-paper transition-colors hover:border-red hover:bg-red focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink"
                  >
                    <Instagram className="h-5 w-5" aria-hidden="true" />
                  </a>
                  <a
                    href="mailto:kcc.emsi@gmail.com"
                    aria-label="Écrire au club, kcc.emsi@gmail.com"
                    title="kcc.emsi@gmail.com"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-paper/30 text-paper transition-colors hover:border-pink-deep hover:bg-pink-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink"
                  >
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </nav>
          </div>
          <p
            className="display mt-16 text-[clamp(4rem,17vw,15rem)] leading-none font-black whitespace-nowrap text-paper/[0.13] select-none" data-footer-mast
            aria-hidden="true"
          >
            {"KCC · 한국".split("").map((ch, i) =>
              ch === " " ? (
                <span key={i} className="inline-block">{"\u00A0"}</span>
              ) : (
                <span key={i} className="inline-block overflow-hidden pb-[0.08em] -mb-[0.08em] align-bottom">
                  <span data-mast-char className="inline-block will-change-transform">{ch}</span>
                </span>
              )
            )}
          </p>
          <div className="mt-6 flex flex-wrap justify-between gap-4 border-t border-paper/20 pt-6 text-sm font-semibold opacity-70">
            <span>Korean Culture Club, EMSI Casablanca, depuis 2026</span>
            <span className="kr">연결 · 배우다 · 나누다</span>
          </div>
        </div>
      </footer>
    </main>
  );
}

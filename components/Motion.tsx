"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * GSAP motion layer.
 * Content is visible by default in markup. GSAP only enhances:
 * navbar state after hero, dancheong scroll progress, hero entrance and
 * parallax out, staggered reveals, parallax Hangul and media, marquee
 * reacting to scroll velocity, manifesto word light-up, footer mast
 * letters rising one by one, magnetic buttons, spotlight cards.
 * Transform and opacity only. Reduced motion: navbar state and progress
 * still work (functional), travel animations off.
 */
export default function Motion() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    gsap.registerPlugin(ScrollTrigger);

    // Spotlight pointer tracking (works even with reduced motion, no travel)
    const spots = Array.from(document.querySelectorAll<HTMLElement>(".spotlight"));
    const onMove = (e: PointerEvent) => {
      const el = e.currentTarget as HTMLElement;
      const rect = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      el.style.setProperty("--my", `${e.clientY - rect.top}px`);
    };
    spots.forEach((el) => el.addEventListener("pointermove", onMove));

    const ctx = gsap.context(() => {
      // Navbar: transparent in hero, cream bar after hero
      const nav = document.querySelector<HTMLElement>("[data-nav]");
      const hero = document.querySelector<HTMLElement>("#top");
      if (nav && hero) {
        ScrollTrigger.create({
          trigger: hero,
          start: "bottom 76px",
          onEnter: () => nav.classList.add("nav-solid"),
          onLeaveBack: () => nav.classList.remove("nav-solid"),
        });
      }

      // Dancheong scroll progress bar
      gsap.to("[data-scroll-progress]", {
        scaleX: 1,
        ease: "none",
        scrollTrigger: { start: 0, end: "max", scrub: 0.3 },
      });

      if (reduced) return;

      // Hero entrance
      gsap.fromTo(
        "[data-hero]",
        { y: 44, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.05, stagger: 0.11, ease: "power3.out", delay: 0.15 }
      );
      gsap.fromTo(
        "[data-hero-char]",
        { yPercent: 115, rotate: 4 },
        { yPercent: 0, rotate: 0, duration: 1.1, stagger: 0.045, ease: "power4.out", delay: 0.1 }
      );

      // Hero content parallaxes out as you leave
      gsap.to("[data-hero-content]", {
        yPercent: 14,
        opacity: 0.25,
        ease: "none",
        scrollTrigger: { trigger: "#top", start: "top top", end: "bottom top", scrub: 0.5 },
      });

      // Marquee driven by GSAP, speed reacts to scroll velocity
      const marquee = document.querySelector<HTMLElement>("[data-marquee]");
      if (marquee) {
        marquee.style.animation = "none";
        const loop = gsap.to(marquee, {
          xPercent: -50,
          duration: 26,
          ease: "none",
          repeat: -1,
        });
        let settle: gsap.core.Tween | undefined;
        ScrollTrigger.create({
          start: 0,
          end: "max",
          onUpdate: (self) => {
            const boost = gsap.utils.clamp(1, 4.5, 1 + Math.abs(self.getVelocity()) / 900);
            loop.timeScale(boost);
            settle?.kill();
            settle = gsap.to(loop, { timeScale: 1, duration: 1.2, ease: "power2.out", delay: 0.15 });
          },
        });
      }

      // Section reveals, staggered children with a slight tilt settle
      gsap.utils.toArray<HTMLElement>("[data-reveal-group]").forEach((group) => {
        gsap.fromTo(
          group.querySelectorAll("[data-reveal]"),
          { y: 48, opacity: 0, rotate: 1.2 },
          {
            y: 0,
            opacity: 1,
            rotate: 0,
            duration: 0.95,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: { trigger: group, start: "top 84%", once: true },
          }
        );
      });
      gsap.utils.toArray<HTMLElement>("[data-reveal-solo]").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 52, opacity: 0, rotate: 0.8 },
          {
            y: 0,
            opacity: 1,
            rotate: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 87%", once: true },
          }
        );
      });

      // Parallax Hangul columns and big words
      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        const speed = Number(el.dataset.parallax || 60);
        gsap.fromTo(
          el,
          { y: -speed },
          {
            y: speed,
            ease: "none",
            scrollTrigger: {
              trigger: el.parentElement || el,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.6,
            },
          }
        );
      });

      // Media inside cards drifts against the scroll
      gsap.utils.toArray<HTMLElement>("[data-media-parallax]").forEach((el) => {
        gsap.fromTo(
          el,
          { yPercent: -5 },
          {
            yPercent: 0,
            ease: "none",
            scrollTrigger: {
              trigger: el.parentElement || el,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.5,
            },
          }
        );
      });

      // Footer mast letters rise bottom to top, one by one, clip masked
      gsap.fromTo(
        "[data-mast-char]",
        { yPercent: 115 },
        {
          yPercent: 0,
          stagger: 0.14,
          ease: "none",
          scrollTrigger: {
            trigger: "[data-footer-mast]",
            start: "top 98%",
            end: "top 58%",
            scrub: 0.6,
          },
        }
      );

      // Manifesto words light up on scroll
      const words = gsap.utils.toArray<HTMLElement>("[data-word]");
      if (words.length) {
        gsap.fromTo(
          words,
          { opacity: 0.16 },
          {
            opacity: 1,
            stagger: 0.06,
            ease: "none",
            scrollTrigger: {
              trigger: words[0].parentElement,
              start: "top 78%",
              end: "bottom 45%",
              scrub: 0.5,
            },
          }
        );
      }
    });

    // Magnetic buttons, fine pointers only
    const magnets: Array<{ el: HTMLElement; move: (e: PointerEvent) => void; leave: () => void }> = [];
    if (!reduced && window.matchMedia("(pointer: fine)").matches) {
      document.querySelectorAll<HTMLElement>(".btn-primary").forEach((el) => {
        const move = (e: PointerEvent) => {
          const rect = el.getBoundingClientRect();
          const x = e.clientX - rect.left - rect.width / 2;
          const y = e.clientY - rect.top - rect.height / 2;
          gsap.to(el, { x: x * 0.18, y: y * 0.28, duration: 0.4, ease: "power3.out" });
        };
        const leave = () => gsap.to(el, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1, 0.45)" });
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerleave", leave);
        magnets.push({ el, move, leave });
      });
    }

    return () => {
      ctx.revert();
      spots.forEach((el) => el.removeEventListener("pointermove", onMove));
      magnets.forEach(({ el, move, leave }) => {
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerleave", leave);
      });
    };
  }, []);

  return null;
}

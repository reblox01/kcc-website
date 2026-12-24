"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * GSAP motion layer.
 * Content is visible by default in markup. GSAP only enhances:
 * hero entrance, staggered section reveals, parallax Hangul,
 * and pointer spotlight tracking for cards.
 */
export default function Motion() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Spotlight pointer tracking (works even with reduced motion, no travel)
    const spots = Array.from(document.querySelectorAll<HTMLElement>(".spotlight"));
    const onMove = (e: PointerEvent) => {
      const el = e.currentTarget as HTMLElement;
      const rect = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      el.style.setProperty("--my", `${e.clientY - rect.top}px`);
    };
    spots.forEach((el) => el.addEventListener("pointermove", onMove));

    if (reduced) {
      return () => spots.forEach((el) => el.removeEventListener("pointermove", onMove));
    }

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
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

      // Section reveals, staggered children
      gsap.utils.toArray<HTMLElement>("[data-reveal-group]").forEach((group) => {
        gsap.fromTo(
          group.querySelectorAll("[data-reveal]"),
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.95,
            stagger: 0.09,
            ease: "power3.out",
            scrollTrigger: { trigger: group, start: "top 82%", once: true },
          }
        );
      });
      gsap.utils.toArray<HTMLElement>("[data-reveal-solo]").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 85%", once: true },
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

    return () => {
      ctx.revert();
      spots.forEach((el) => el.removeEventListener("pointermove", onMove));
    };
  }, []);

  return null;
}

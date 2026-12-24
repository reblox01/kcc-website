"use client";

import { useEffect } from "react";
import { Instagram, ArrowUpRight } from "lucide-react";
import { INSTAGRAM_POSTS, KCC } from "@/lib/kcc-config";

declare global {
  interface Window {
    instgrm?: { Embeds: { process: () => void } };
  }
}

/**
 * Latest posts via official Instagram embeds (embed.js).
 * The embed content is served live by Instagram for each permalink in
 * INSTAGRAM_POSTS (config list, newest first). If Instagram blocks the
 * embed, the fallback card underneath links to the post and profile.
 */
export function InstagramFeed() {
  useEffect(() => {
    const process = () => window.instgrm?.Embeds.process();
    if (window.instgrm) {
      process();
      return;
    }
    const script = document.createElement("script");
    script.src = "https://www.instagram.com/embed.js";
    script.async = true;
    script.onload = process;
    document.body.appendChild(script);
  }, []);

  return (
    <div className="grid gap-6 md:grid-cols-3" data-reveal-group>
      {INSTAGRAM_POSTS.map((post) => (
        <div
          key={post.permalink}
          data-reveal
          className="relative overflow-hidden rounded-[1.5rem] bg-ink-2"
        >
          {/* Fallback, visible until or unless the embed loads over it */}
          <a
            href={post.permalink}
            target="_blank"
            rel="noreferrer"
            className="flex min-h-72 flex-col items-start justify-between gap-6 p-7"
            aria-label={`${post.caption}, voir sur Instagram`}
          >
            <Instagram className="h-9 w-9 text-pink" aria-hidden="true" />
            <span>
              <span className="display block text-2xl font-black">{post.caption}</span>
              <span className="mt-2 block font-semibold opacity-70">{post.date}</span>
              <span className="mt-4 inline-flex items-center gap-1.5 font-bold text-pink">
                Voir le post <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </span>
          </a>
          <blockquote
            className="instagram-media absolute inset-0 !m-0 h-full w-full overflow-auto !border-0 !bg-transparent"
            data-instgrm-permalink={post.permalink}
            data-instgrm-version="14"
          >
            <a href={post.permalink} target="_blank" rel="noreferrer">
              {post.caption} sur Instagram
            </a>
          </blockquote>
        </div>
      ))}
      <p className="font-semibold opacity-70 md:col-span-3">
        Les derniers posts du club, directement depuis Instagram.{" "}
        <a
          href={KCC.instagram}
          target="_blank"
          rel="noreferrer"
          className="font-bold text-pink hover:opacity-75"
        >
          Tout voir sur @kcc.emsi
        </a>
      </p>
    </div>
  );
}

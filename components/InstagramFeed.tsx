"use client";

import { useEffect, useRef } from "react";
import { Instagram, ArrowUpRight, Play, VolumeX } from "lucide-react";
import { INSTAGRAM_POSTS, INSTAGRAM_REEL, KCC } from "@/lib/kcc-config";

/**
 * Latest Instagram content at normal portrait size: post cards at 3:4
 * (the club's real poster ratio) and the club reel at 9:16, autoplaying
 * muted and looping while in view, paused out of view. Clicking any card
 * opens the original on Instagram. Reduced motion: no autoplay, poster
 * stays. The reel file is local because Instagram CDN URLs expire.
 */
function ReelCard() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.35 }
    );
    io.observe(video);
    return () => io.disconnect();
  }, []);

  return (
    <a
      href={INSTAGRAM_REEL.permalink}
      target="_blank"
      rel="noreferrer"
      data-reveal
      className="group relative mx-auto block aspect-[9/16] w-full max-w-[340px] overflow-hidden rounded-[1.75rem] bg-ink-2 shadow-2xl ring-1 ring-paper/15 sm:max-w-none"
      aria-label={`${INSTAGRAM_REEL.caption}, voir le reel sur Instagram`}
    >
      <video
        ref={videoRef}
        src={INSTAGRAM_REEL.video}
        poster={INSTAGRAM_REEL.poster}
        muted
        loop
        playsInline
        preload="metadata"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 via-ink/40 to-transparent p-5 pt-16">
        <span className="display block text-xl leading-tight font-black">
          {INSTAGRAM_REEL.caption}
        </span>
        <span className="mt-1 block text-sm font-semibold opacity-80">
          Reel · {INSTAGRAM_REEL.date}
        </span>
      </span>
      <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-red px-3 py-1.5 text-xs font-black tracking-wide uppercase">
        <Play className="h-3.5 w-3.5" aria-hidden="true" /> Reel
      </span>
      <span
        className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-ink/55 backdrop-blur-sm"
        aria-hidden="true"
      >
        <VolumeX className="h-4.5 w-4.5" />
      </span>
    </a>
  );
}

function PostCard({ post }: { post: (typeof INSTAGRAM_POSTS)[number] }) {
  return (
    <a
      href={post.permalink}
      target="_blank"
      rel="noreferrer"
      data-reveal
      className="group relative mx-auto block aspect-[3/4] w-full max-w-[340px] overflow-hidden rounded-[1.75rem] bg-ink-2 shadow-2xl ring-1 ring-paper/15 sm:max-w-none"
      aria-label={`${post.caption}, voir le post sur Instagram`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={post.image}
        alt={post.caption}
        loading="lazy"
        data-media-parallax
        className="absolute inset-0 h-[112%] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
      />
      <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 via-ink/40 to-transparent p-5 pt-16">
        <span className="display block text-xl leading-tight font-black">{post.caption}</span>
        <span className="mt-1 flex items-center justify-between text-sm font-semibold opacity-85">
          {post.date}
          <span className="inline-flex items-center gap-1 font-bold text-pink">
            <Instagram className="h-4 w-4" aria-hidden="true" />
            Voir <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </span>
      </span>
    </a>
  );
}

export function InstagramFeed() {
  return (
    <div>
      <div
        className="grid items-center gap-6 sm:grid-cols-3"
        data-reveal-group
      >
        <PostCard post={INSTAGRAM_POSTS[0]} />
        <ReelCard />
        <PostCard post={INSTAGRAM_POSTS[1]} />
      </div>
      <p className="mt-8 font-semibold opacity-70">
        Le reel du club en lecture automatique, sans le son. Clique pour le
        voir avec la musique sur Instagram.{" "}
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

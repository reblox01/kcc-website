"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, X } from "lucide-react";

/**
 * FormGate: the form stays hidden behind a CTA card until the visitor
 * clicks. Deep links (#rejoindre, #contact) and any link pointing at
 * the section hash auto-open the form. Escape or the close button
 * collapses it again. Expand/collapse animates via grid rows.
 */
export function FormGate({
  id,
  ctaTitle,
  ctaText,
  ctaLabel,
  dark = false,
  children,
}: {
  id: string;
  ctaTitle: string;
  ctaText: string;
  ctaLabel: string;
  dark?: boolean;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  const openForm = useCallback(() => setOpen(true), []);

  useEffect(() => {
    const checkHash = () => {
      if (window.location.hash === `#${id}`) openForm();
    };
    checkHash();
    window.addEventListener("hashchange", checkHash);
    const onCustom = (e: Event) => {
      if ((e as CustomEvent).detail === id) openForm();
    };
    window.addEventListener("kcc:open-form", onCustom);
    return () => {
      window.removeEventListener("hashchange", checkHash);
      window.removeEventListener("kcc:open-form", onCustom);
    };
  }, [id, openForm]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div>
      {!open && (
        <button
          type="button"
          onClick={openForm}
          aria-expanded={false}
          aria-controls={`${id}-panel`}
          className={`group w-full rounded-[2rem] p-8 text-left shadow-2xl transition-transform hover:-translate-y-1 sm:p-10 ${
            dark ? "bg-paper text-ink" : "bg-ink text-paper"
          }`}
        >
          <span className="display block text-3xl font-black sm:text-4xl">{ctaTitle}</span>
          <span className="mt-3 block max-w-md leading-relaxed font-medium opacity-80">
            {ctaText}
          </span>
          <span
            className={`mt-7 inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-bold ${
              dark ? "bg-red text-paper" : "bg-paper text-ink"
            }`}
          >
            {ctaLabel}
            <ArrowRight
              className="h-5 w-5 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </span>
        </button>
      )}

      <div
        id={`${id}-panel`}
        ref={panelRef}
        aria-hidden={!open}
        className="grid transition-[grid-template-rows,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
        style={{
          gridTemplateRows: open ? "1fr" : "0fr",
          opacity: open ? 1 : 0,
        }}
      >
        <div className="min-h-0 overflow-hidden">
          {open && (
            <div className="relative">
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Fermer le formulaire"
                className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-ink text-paper shadow-lg transition-transform hover:scale-105"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
              {children}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/** Dispatch helper for CTAs that should open a gated form. */
export function openFormEvent(id: string) {
  window.dispatchEvent(new CustomEvent("kcc:open-form", { detail: id }));
}

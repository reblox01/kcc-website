"use client";

import { useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  HeartHandshake,
  Instagram,
  Mail,
  PartyPopper,
  Send,
} from "lucide-react";
import { JOIN_FORM, KCC } from "@/lib/kcc-config";

type JoinData = {
  nom: string;
  email: string;
  telephone: string;
  site: string;
  anneeFiliere: string;
  interets: string[];
  niveau: string;
  motivation: string;
};

const EMPTY: JoinData = {
  nom: "",
  email: "",
  telephone: "",
  site: "",
  anneeFiliere: "",
  interets: [],
  niveau: "",
  motivation: "",
};

const STEPS = ["Identité", "Ton EMSI", "Tes univers", "Motivation", "Confirmation"];

const inputCls =
  "w-full rounded-2xl border-2 border-ink/15 bg-white px-5 py-3.5 font-semibold text-ink placeholder:font-medium placeholder:text-ink/40 focus:border-pink-deep focus:outline-none";
const labelCls = "block text-sm font-bold tracking-wide text-ink/70 uppercase";

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`btn-primary rounded-full px-5 py-2.5 text-sm font-bold ${
        active ? "bg-red text-paper" : "bg-paper-2 text-ink hover:bg-pink hover:text-ink"
      }`}
    >
      {children}
    </button>
  );
}

export function JoinWizard() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<JoinData>(EMPTY);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const set = (patch: Partial<JoinData>) => {
    setData((d) => ({ ...d, ...patch }));
    setError("");
  };

  const toggleInteret = (value: string) =>
    set({
      interets: data.interets.includes(value)
        ? data.interets.filter((i) => i !== value)
        : [...data.interets, value],
    });

  const validate = (): boolean => {
    if (step === 0) {
      if (data.nom.trim().length < 3) return setError("Écris ton nom complet."), false;
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim()))
        return setError("Cet email ne semble pas valide."), false;
      if (data.telephone.replace(/\D/g, "").length < 9)
        return setError("Écris ton numéro WhatsApp, on te contactera dessus."), false;
    }
    if (step === 1) {
      if (!data.site) return setError("Choisis ton site EMSI."), false;
      if (data.anneeFiliere.trim().length < 2)
        return setError("Écris ton année et ta filière, par exemple 2ème année IIR."), false;
    }
    if (step === 2) {
      if (data.interets.length === 0)
        return setError("Choisis au moins un univers qui te parle."), false;
      if (!data.niveau) return setError("Dis-nous ton niveau de coréen, même débutant."), false;
    }
    return true;
  };

  const next = () => {
    if (validate()) setStep((s) => Math.min(s + 1, STEPS.length - 1));
  };
  const back = () => {
    setError("");
    setStep((s) => Math.max(s - 1, 0));
  };

  const submit = () => {
    formRef.current?.submit();
    setSent(true);
  };

  if (sent) {
    return (
      <div className="rounded-[2rem] bg-paper p-8 text-center text-ink sm:p-12" role="status">
        <PartyPopper className="mx-auto h-12 w-12 text-pink-deep" aria-hidden="true" />
        <h3 className="display mt-5 text-4xl font-black sm:text-5xl">
          Bienvenue dans le club, {data.nom.split(" ")[0]}.
        </h3>
        <p className="kr mt-3 text-2xl font-black text-red">환영합니다</p>
        <p className="mx-auto mt-4 max-w-md leading-relaxed font-medium opacity-85">
          Ton inscription est envoyée. Le bureau te contactera sur WhatsApp pour la
          suite. En attendant, suis les annonces sur Instagram.
        </p>
        <a
          href={KCC.instagram}
          target="_blank"
          rel="noreferrer"
          className="btn-primary mt-8 inline-flex items-center gap-2 rounded-full bg-red px-7 py-4 font-bold text-paper"
        >
          <Instagram className="h-5 w-5" aria-hidden="true" />
          Suivre @kcc.emsi
        </a>
      </div>
    );
  }

  return (
    <div className="rounded-[2rem] bg-paper p-6 text-ink sm:p-10">
      {/* Progress */}
      <ol className="flex flex-wrap gap-2" aria-label="Étapes d'inscription">
        {STEPS.map((label, i) => (
          <li
            key={label}
            aria-current={i === step ? "step" : undefined}
            className={`rounded-full px-4 py-2 text-xs font-black tracking-wide uppercase ${
              i === step
                ? "bg-ink text-paper"
                : i < step
                  ? "bg-pink text-ink"
                  : "bg-paper-2 text-ink/50"
            }`}
          >
            {i + 1}. {label}
          </li>
        ))}
      </ol>
      <div className="mt-5 h-2 overflow-hidden rounded-full bg-paper-2" aria-hidden="true">
        <div
          className="h-full rounded-full bg-gradient-to-r from-pink-deep to-red transition-all duration-500"
          style={{ width: `${((step + 1) / STEPS.length) * 100}%` }}
        />
      </div>

      <div key={step} className="wizard-step mt-8">
        {step === 0 && (
          <div className="grid gap-5">
            <div>
              <label htmlFor="join-nom" className={labelCls}>Nom complet</label>
              <input
                id="join-nom"
                className={`${inputCls} mt-2`}
                value={data.nom}
                onChange={(e) => set({ nom: e.target.value })}
                placeholder="Ton nom et prénom"
                autoComplete="name"
              />
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="join-email" className={labelCls}>Email</label>
                <input
                  id="join-email"
                  type="email"
                  className={`${inputCls} mt-2`}
                  value={data.email}
                  onChange={(e) => set({ email: e.target.value })}
                  placeholder="prenom.nom@exemple.com"
                  autoComplete="email"
                />
              </div>
              <div>
                <label htmlFor="join-tel" className={labelCls}>Téléphone WhatsApp</label>
                <input
                  id="join-tel"
                  type="tel"
                  className={`${inputCls} mt-2`}
                  value={data.telephone}
                  onChange={(e) => set({ telephone: e.target.value })}
                  placeholder="06 XX XX XX XX"
                  autoComplete="tel"
                />
              </div>
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="grid gap-6">
            <div>
              <span className={labelCls}>Ton site EMSI</span>
              <div className="mt-3 flex flex-wrap gap-2">
                {JOIN_FORM.sites.map((site) => (
                  <Chip key={site} active={data.site === site} onClick={() => set({ site })}>
                    {site}
                  </Chip>
                ))}
              </div>
            </div>
            <div>
              <label htmlFor="join-annee" className={labelCls}>Année et filière</label>
              <input
                id="join-annee"
                className={`${inputCls} mt-2`}
                value={data.anneeFiliere}
                onChange={(e) => set({ anneeFiliere: e.target.value })}
                placeholder="Par exemple : 2ème année, IIR"
              />
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="grid gap-6">
            <div>
              <span className={labelCls}>Ce qui t&apos;attire dans la Corée</span>
              <div className="mt-3 flex flex-wrap gap-2">
                {JOIN_FORM.interets.map((interet) => (
                  <Chip
                    key={interet}
                    active={data.interets.includes(interet)}
                    onClick={() => toggleInteret(interet)}
                  >
                    {interet}
                  </Chip>
                ))}
              </div>
            </div>
            <div>
              <span className={labelCls}>Ton niveau de coréen</span>
              <div className="mt-3 flex flex-wrap gap-2">
                {JOIN_FORM.niveaux.map((niveau) => (
                  <Chip key={niveau} active={data.niveau === niveau} onClick={() => set({ niveau })}>
                    {niveau}
                  </Chip>
                ))}
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <label htmlFor="join-motivation" className={labelCls}>
              Pourquoi tu veux rejoindre KCC ? <span className="normal-case opacity-60">(optionnel)</span>
            </label>
            <textarea
              id="join-motivation"
              className={`${inputCls} mt-2 min-h-36 resize-y`}
              value={data.motivation}
              onChange={(e) => set({ motivation: e.target.value })}
              placeholder="Deux phrases suffisent. Ce que tu aimes, ce que tu veux vivre avec le club."
            />
          </div>
        )}

        {step === 4 && (
          <dl className="grid gap-3">
            {[
              ["Nom", data.nom],
              ["Email", data.email],
              ["WhatsApp", data.telephone],
              ["Site EMSI", data.site],
              ["Année et filière", data.anneeFiliere],
              ["Univers", data.interets.join(", ")],
              ["Niveau de coréen", data.niveau],
              ["Motivation", data.motivation || "Non renseignée"],
            ].map(([k, v]) => (
              <div key={k} className="flex flex-wrap justify-between gap-2 rounded-2xl bg-paper-2 px-5 py-3.5">
                <dt className="text-sm font-bold tracking-wide uppercase opacity-60">{k}</dt>
                <dd className="font-bold">{v}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>

      {error && (
        <p className="mt-5 rounded-2xl bg-red/10 px-5 py-3 font-bold text-red" role="alert">
          {error}
        </p>
      )}

      <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
        {step > 0 ? (
          <button
            type="button"
            onClick={back}
            className="btn-primary inline-flex items-center gap-2 rounded-full bg-paper-2 px-6 py-3.5 font-bold text-ink"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Retour
          </button>
        ) : (
          <span />
        )}
        {step < STEPS.length - 1 ? (
          <button
            type="button"
            onClick={next}
            className="btn-primary inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 font-bold text-paper"
          >
            Continuer <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        ) : (
          <button
            type="button"
            onClick={submit}
            className="btn-primary inline-flex items-center gap-2 rounded-full bg-red px-7 py-3.5 font-bold text-paper"
          >
            <Send className="h-4 w-4" aria-hidden="true" /> Envoyer mon inscription
          </button>
        )}
      </div>

      <p className="mt-6 text-sm font-semibold opacity-60">
        Problème avec le formulaire ?{" "}
        <a href={JOIN_FORM.publicUrl} target="_blank" rel="noreferrer" className="text-red underline">
          Ouvre la version Google Forms
        </a>
        .
      </p>

      {/* Hidden Google Form POST, same pattern as Enactus EMSI Casa */}
      <iframe name="kcc-join-target" title="Envoi du formulaire" className="hidden" />
      <form
        ref={formRef}
        action={JOIN_FORM.action}
        method="POST"
        target="kcc-join-target"
        className="hidden"
        aria-hidden="true"
      >
        <input type="hidden" name={JOIN_FORM.entries.nom} value={data.nom} />
        <input type="hidden" name={JOIN_FORM.entries.email} value={data.email} />
        <input type="hidden" name={JOIN_FORM.entries.telephone} value={data.telephone} />
        <input type="hidden" name={JOIN_FORM.entries.site} value={data.site} />
        <input type="hidden" name={JOIN_FORM.entries.anneeFiliere} value={data.anneeFiliere} />
        {data.interets.map((interet) => (
          <input key={interet} type="hidden" name={JOIN_FORM.entries.interets} value={interet} />
        ))}
        <input type="hidden" name={JOIN_FORM.entries.niveau} value={data.niveau} />
        <input type="hidden" name={JOIN_FORM.entries.motivation} value={data.motivation} />
      </form>
    </div>
  );
}

export function ContactForm() {
  const [type, setType] = useState("Sponsor");
  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [ready, setReady] = useState(false);

  const mailto = `mailto:${KCC.email}?subject=${encodeURIComponent(
    `${type} · ${nom || "Message depuis le site KCC"}`
  )}&body=${encodeURIComponent(
    `Bonjour KCC,\n\n${message}\n\n${nom}\n${email}`
  )}`;

  const prepare = () => {
    if (nom.trim().length < 2) return setError("Écris ton nom ou celui de ton entreprise.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
      return setError("Cet email ne semble pas valide.");
    if (message.trim().length < 10)
      return setError("Écris un message un peu plus détaillé, deux phrases suffisent.");
    setError("");
    setReady(true);
    window.location.href = mailto;
  };

  return (
    <div className="rounded-[2rem] bg-ink-2 p-6 sm:p-10">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Type de demande">
        {["Sponsor", "Partenariat", "Autre"].map((t) => (
          <button
            key={t}
            type="button"
            aria-pressed={type === t}
            onClick={() => setType(t)}
            className={`btn-primary rounded-full px-5 py-2.5 text-sm font-bold ${
              type === t ? "bg-red text-paper" : "bg-ink text-paper hover:bg-pink hover:text-ink"
            }`}
          >
            {t}
          </button>
        ))}
      </div>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-nom" className="block text-sm font-bold tracking-wide text-paper/70 uppercase">
            Nom ou entreprise
          </label>
          <input
            id="contact-nom"
            value={nom}
            onChange={(e) => setNom(e.target.value)}
            placeholder="Qui nous écrit ?"
            className="mt-2 w-full rounded-2xl border-2 border-paper/15 bg-ink px-5 py-3.5 font-semibold text-paper placeholder:font-medium placeholder:text-paper/40 focus:border-pink focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="contact-email" className="block text-sm font-bold tracking-wide text-paper/70 uppercase">
            Email
          </label>
          <input
            id="contact-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="contact@entreprise.ma"
            className="mt-2 w-full rounded-2xl border-2 border-paper/15 bg-ink px-5 py-3.5 font-semibold text-paper placeholder:font-medium placeholder:text-paper/40 focus:border-pink focus:outline-none"
          />
        </div>
      </div>
      <div className="mt-5">
        <label htmlFor="contact-message" className="block text-sm font-bold tracking-wide text-paper/70 uppercase">
          Message
        </label>
        <textarea
          id="contact-message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Parle-nous de ta proposition : dégustation, lieu pour nos ateliers, produits, visibilité..."
          className="mt-2 min-h-32 w-full resize-y rounded-2xl border-2 border-paper/15 bg-ink px-5 py-3.5 font-semibold text-paper placeholder:font-medium placeholder:text-paper/40 focus:border-pink focus:outline-none"
        />
      </div>
      {error && (
        <p className="mt-5 rounded-2xl bg-red/15 px-5 py-3 font-bold text-pink" role="alert">
          {error}
        </p>
      )}
      {ready && !error && (
        <p className="mt-5 flex items-center gap-2 rounded-2xl bg-pink/15 px-5 py-3 font-bold text-pink" role="status">
          <Check className="h-5 w-5" aria-hidden="true" />
          Ton application email s&apos;ouvre avec le message prêt. Il ne reste qu&apos;à envoyer.
        </p>
      )}
      <button
        type="button"
        onClick={prepare}
        className="btn-primary mt-7 inline-flex items-center gap-2 rounded-full bg-red px-7 py-4 font-bold text-paper"
      >
        <Mail className="h-5 w-5" aria-hidden="true" />
        Préparer mon email au club
      </button>
      <p className="mt-4 flex items-center gap-2 text-sm font-semibold text-paper/60">
        <HeartHandshake className="h-4 w-4 shrink-0" aria-hidden="true" />
        Ce formulaire ouvre ton email vers {KCC.email}, rien n&apos;est envoyé sans ton clic.
      </p>
    </div>
  );
}

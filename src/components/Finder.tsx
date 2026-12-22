import { useState } from "react";
import { CalendarCheck, MessageCircle, TriangleAlert } from "lucide-react";
import { BOOK } from "../clinic";
import { AREAS, EMERGENCY, SYMPTOMS, advise } from "../finder.js";
import { t } from "../i18n";
import { whatsappUrl } from "../logic.js";
import { CLINIC, treatment } from "../site";
import { SectionHead } from "./Blocks";

/** The body seen from behind. Each tappable part names the area it belongs to; the rest is only shape. */
const PARTS: { area: string; shape: React.ReactNode }[] = [
  { area: "neck", shape: <rect x="107" y="58" width="26" height="26" rx="10" /> },
  { area: "shoulder", shape: <circle cx="76" cy="98" r="20" /> },
  { area: "shoulder", shape: <circle cx="164" cy="98" r="20" /> },
  { area: "arm", shape: <rect x="44" y="118" width="24" height="132" rx="12" transform="rotate(5 56 118)" /> },
  { area: "arm", shape: <rect x="172" y="118" width="24" height="132" rx="12" transform="rotate(-5 184 118)" /> },
  { area: "upperback", shape: <path d="M92 86h56l6 62h-68z" /> },
  { area: "lowerback", shape: <path d="M86 152h68l-4 66h-60z" /> },
  { area: "hip", shape: <ellipse cx="97" cy="246" rx="27" ry="24" /> },
  { area: "hip", shape: <ellipse cx="143" cy="246" rx="27" ry="24" /> },
  { area: "knee", shape: <circle cx="98" cy="340" r="19" /> },
  { area: "knee", shape: <circle cx="142" cy="340" r="19" /> },
  { area: "foot", shape: <ellipse cx="96" cy="408" rx="22" ry="9" /> },
  { area: "foot", shape: <ellipse cx="144" cy="408" rx="22" ry="9" /> },
];

const URGENCY = { today: "See a doctor today", soon: "Book within a few days" } as Record<string, string>;

/** "Where does it hurt?": tap the mouth, say how it feels, and get a likely cause and the next step. */
export default function Finder() {
  const [area, setArea] = useState("");
  const [symptom, setSymptom] = useState("");
  const result = area && symptom ? advise(area, symptom) : null;
  const areaLabel = AREAS.find((a) => a.id === area)?.label ?? "";
  const symptomLabel = SYMPTOMS.find((s) => s.id === symptom)?.label ?? "";
  const first = result ? treatment(result.treat[0]) : null;

  const note = result ? t("{symptom} ({area})", { symptom: t(symptomLabel), area: t(areaLabel) }) : "";
  const ask = result ? whatsappUrl(CLINIC.phone, t("Hello {name}, I have this problem: {note}. When can I come?", { name: CLINIC.name, note })) : "";
  const book = result ? `${BOOK}?treatment=${first!.id}&note=${encodeURIComponent(note)}#book` : BOOK;

  const partClass = (a: string) => (area === a ? "fill-accent stroke-accent" : "fill-white stroke-ink/40 group-hover/part:fill-mint");

  return (
    <section id="finder" className="wrap scroll-mt-24 py-14 sm:py-20" aria-labelledby="finder-title">
      <SectionHead id="finder-title" title="Where does it hurt?" text="Tap the place, say how it feels, and we suggest what it may be, who to see and what to do next. This is guidance, not a diagnosis." />
      <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <div data-reveal className="rounded-[2rem] border border-line bg-white p-5 sm:p-8">
          <p className="font-display text-xl font-bold">{t("1. Tap the place")}</p>
          <svg viewBox="0 0 240 430" className="mx-auto mt-3 h-auto w-full max-w-[17rem]" aria-hidden>
            <circle cx="120" cy="36" r="24" className="fill-peach" />
            <rect x="86" y="86" width="68" height="132" rx="18" className="fill-peach" />
            <rect x="82" y="260" width="30" height="70" rx="14" className="fill-peach" />
            <rect x="128" y="260" width="30" height="70" rx="14" className="fill-peach" />
            <rect x="84" y="358" width="26" height="46" rx="12" className="fill-peach" />
            <rect x="130" y="358" width="26" height="46" rx="12" className="fill-peach" />
            {PARTS.map((part, i) => (
              <g key={i} className="group/part cursor-pointer" onClick={() => setArea(part.area)}>
                <g className={`${partClass(part.area)} transition-colors`} strokeWidth="1.8">{part.shape}</g>
              </g>
            ))}
            <path d="M120 90v128" stroke="var(--color-ink)" strokeOpacity="0.25" strokeWidth="2" strokeDasharray="1 7" strokeLinecap="round" />
            <text x="120" y="428" textAnchor="middle" className="fill-muted text-[12px] font-semibold">{t("Back view")}</text>
          </svg>
          <div role="group" aria-label={t("Where does it hurt?")} className="mt-4 flex flex-wrap gap-2">
            {AREAS.map((a) => (
              <button key={a.id} type="button" aria-pressed={area === a.id} onClick={() => setArea(a.id)}
                className="btn min-h-11 aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-white">{t(a.label)}</button>
            ))}
          </div>
        </div>

        <div data-reveal className="grid content-start gap-5 rounded-[2rem] border border-line bg-white p-5 sm:p-8">
          <div>
            <p className="font-display text-xl font-bold">{t("2. How does it feel?")}</p>
            <div role="group" aria-label={t("How does it feel?")} className="mt-3 grid gap-2 sm:grid-cols-2">
              {SYMPTOMS.map((s) => (
                <button key={s.id} type="button" aria-pressed={symptom === s.id} onClick={() => setSymptom(s.id)}
                  className="btn justify-start rounded-2xl py-2 text-left aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-white">{t(s.label)}</button>
              ))}
            </div>
          </div>

          <div role="status" aria-live="polite">
            {!result && <p className="rounded-2xl bg-peach p-4 text-muted">{t("Choose a place and a feeling to see what it may be.")}</p>}
            {result && first && (
              <div className="grid gap-3 rounded-2xl bg-peach p-5">
                <p className={`inline-flex w-fit items-center gap-2 rounded-full px-3 py-1 text-sm font-bold ${result.urgency === "today" ? "bg-accent text-white" : "bg-sun text-ink"}`}>{t(URGENCY[result.urgency])}</p>
                <h3 className="font-display text-2xl font-bold">{t(result.cause)}</h3>
                <p>{t(result.why)}</p>
                <p><b>{t("Until you are seen:")}</b> {t(result.tip)}</p>
                <p><b>{t("Who to see:")}</b> {t(first.doctor)}, {t(CLINIC.doctors.find((d) => d.name === first.doctor)?.role ?? "")}</p>
                <p>
                  <b>{t("Likely treatment:")}</b>{" "}
                  {result.treat.map((id: string, i: number) => (
                    <span key={id}>{i > 0 && ", "}<a className="font-semibold text-accent underline" href={`${import.meta.env.BASE_URL}treatments/#${id}`}>{t(treatment(id).name)}</a></span>
                  ))}
                </p>
                <div className="mt-1 flex flex-wrap gap-3">
                  <a className="btn btn-primary" href={book}><CalendarCheck size={18} aria-hidden />{t("Book this visit")}</a>
                  <a className="btn" href={ask} target="_blank" rel="noreferrer"><MessageCircle size={18} aria-hidden />{t("Send on WhatsApp")}</a>
                </div>
              </div>
            )}
          </div>

          <p className="flex gap-2 rounded-2xl border border-sun bg-sun-soft p-4 text-sm"><TriangleAlert size={20} className="mt-0.5 shrink-0" aria-hidden />{t(EMERGENCY)}</p>
        </div>
      </div>
    </section>
  );
}

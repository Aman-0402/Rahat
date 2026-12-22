import type { ReactNode } from "react";
import { t } from "../i18n";
import { SpineStatic } from "./SpineArt";

/** The indigo band that opens every page but Home. */
export function PageHead({ title, text, children }: { title: string; text: string; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-accent text-white">
      <SpineStatic className="pointer-events-none absolute -right-4 -bottom-16 h-72 w-44 rotate-6 opacity-20 sm:right-16 sm:h-[26rem] sm:w-60" bone="white" disc="white" line="none" />
      <div className="wrap relative py-12 sm:py-16">
        <h1 className="font-display text-5xl font-bold tracking-tight text-balance sm:text-6xl">{t(title)}</h1>
        <p className="mt-4 max-w-[52ch] text-xl text-white/90">{t(text)}</p>
        {children}
      </div>
    </section>
  );
}

/** A heading with a short line under it. */
export function SectionHead({ title, text, id }: { title: string; text?: string; id?: string }) {
  return (
    <div data-reveal className="max-w-[60ch]">
      <h2 id={id} className="title text-balance">{t(title)}</h2>
      {text && <p className="mt-3 text-lg text-muted">{t(text)}</p>}
    </div>
  );
}

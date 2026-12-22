import { useEffect, useState } from "react";
import { t } from "../i18n";
import { CLINIC } from "../site";
import { Vertebra, pose } from "./SpineArt";

const KEY = "rahat-intro";

/** Once per visit, and not with reduced motion. `?intro` forces it. Nothing to download: all of it is drawn. */
function wantsIntro() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  try {
    if (new URLSearchParams(location.search).has("intro")) return true;
    return !sessionStorage.getItem(KEY);
  } catch {
    return false;
  }
}

/** The logo mark: three bones with a disc between each, in a 24 box. */
export const MARK = "M6 4h12a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm1 8h10v2H7zm-1 4h12a2 2 0 0 1 2 2v0a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v0a2 2 0 0 1 2-2z";

/** Opens the site with a back that straightens: fourteen bones appear bent forward, then stand up into a healthy curve, then the name. About 4.2 s. */
export default function Loader() {
  const [open, setOpen] = useState(wantsIntro);

  const close = () => {
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {
      /* private mode: the intro will just show again */
    }
    setOpen(false);
  };

  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    html.classList.add("intro");
    return () => html.classList.remove("intro");
  }, [open]);

  if (!open) return null;
  const from = pose("slump");
  const to = pose("tall");
  return (
    <div className="intro-screen" role="status" aria-label={t("Loading {name}", { name: CLINIC.name })} onAnimationEnd={(e) => e.animationName === "ra-out" && close()}>
      <svg className="ra-spine" viewBox="0 0 120 200" aria-hidden>
        <circle className="ra-halo" cx="60" cy="100" r="62" />
        {from.map((a, i) => {
          const b = to[i];
          const vars = { "--x0": `${a.x}px`, "--y0": `${a.y}px`, "--r0": `${a.r}deg`, "--x1": `${b.x}px`, "--y1": `${b.y}px`, "--r1": `${b.r}deg`, "--i": i } as React.CSSProperties;
          return (
            <g key={i} className="ra-bone" style={vars}>
              <g className="ra-pop"><Vertebra p={b} c={{ bone: "#f6efdc", disc: "#e9b44c" }} /></g>
            </g>
          );
        })}
      </svg>
      <p className="ra-name" aria-hidden>{CLINIC.name}</p>
      <p className="ra-tag" aria-hidden>{t(CLINIC.tagline)}</p>
      <button type="button" onClick={close} className="btn btn-ghost absolute right-4 top-4">{t("Skip")}</button>
    </div>
  );
}

# Agent rules and project notes

## Goal

Rahat is a frontend-only sample website for bone, joint and back clinics (an orthopedic doctor with a physiotherapist), shown to clinic owners in Lucknow to sell them a website. React, Vite, Tailwind. English and Hindi (switch in the header). No backend. It is a separate demo from CareUHere (a general clinic) and from Muskaan (dental): the owner wants one site per specialty.

- Live: https://aman-0402.github.io/Rahat/
- Code: https://github.com/Aman-0402/Rahat
- Look: sand and deep indigo with amber, Fraunces for headings, Hanken Grotesk for text. Content width at most 1450px. Phones from 320px.

## Editing

- Name, phone, address, hours, doctors, kinds of care (with sample prices) and the "Website by" line: `src/site.ts`.
- Pages: `src/pages/` (Home, Treatments, Book, About, Contact, NotFound). One HTML file per page (`index.html`, `treatments/`, `book/`, `about/`, `contact/`), each with `data-page`. A new page needs its HTML file, an entry in `build.rolldownOptions.input` in `vite.config.ts`, an entry in `PAGES` in `src/clinic.ts` and one in `views` in `src/App.tsx`.
- Pain finder: the logic and every answer are in `src/finder.js` (tested in `test/finder.test.mjs`): eight body areas times six feelings, with more exact answers for the common pairs. The page piece is `src/components/Finder.tsx` (a drawn body seen from behind; each part names its area). It gives guidance, never a diagnosis, says who to see, and always shows the emergency line.
- 3D spine: the scene is `src/three/spine.ts` (Three.js, loaded only when the viewer starts), the page piece is `src/components/Viewer.tsx`. 24 bones (7 neck, 12 chest, 5 lower back), discs, the nerve cord, a head and a pelvis; the curve, disc and nerve are rebuilt for each view (`apply()`). It starts by itself on a wide screen with a mouse and a real graphics chip (`src/wants3d.ts`), and on a tap everywhere else. Tapping lights a region (neck, chest, lower back, pelvis).
- Drawn spine: `src/components/SpineArt.tsx` (`pose("slump" | "tall")`) is used by the opening, the hero, the page heads and the viewer's placeholder.
- Booking: `src/components/Appointment.tsx` (validation and the WhatsApp message are in `src/logic.js`, tested). Links like `book/?treatment=disc&doctor=Dr.%20Vikram%20Mahto&note=...` fill the form.
- Hindi: every visible text goes through `t()` or `rich()` from `src/i18n.tsx`; the English text is the key and its Hindi is in `src/hi.js`. Words that `logic.js` builds into sentences are in `src/locale.js`. `test/hi.test.mjs` fails if a `t("...")` text, or a sentence kept in a data file, has no Hindi. In dev, `window.__missing` lists any English text shown in Hindi without a translation.
- Opening: `src/components/Loader.tsx`, plain drawn SVG and CSS (`.ra-*` and `.intro-screen` in `src/index.css`): fourteen bones appear bent forward, then stand up into a healthy curve, then the name. Once per visit; `?intro` replays it; reduced motion skips it.
- Commands: `npm run dev` (port 5191), `npm test`, `npm run check`, `npm run build`.

## Rules

- After every change, add a Progress entry below, then commit and push to `origin/main` without waiting to be asked.
- No `Co-Authored-By` line or other co-author or tool attribution in commits.
- Keep `noindex`: the clinic is fictional. No real clinic's or doctor's name, no made-up phone number (the one in `src/site.ts`, 9852104967, is the developer's own and public), no invented reviews, ratings, patient counts or qualifications. Prices are samples and say so on the page.
- No photos of people. Pictures are drawn (SVG and the 3D model). Nothing is loaded from other sites except the map, and only when asked.
- This repository is public: no lead data, no secrets.
- Respect `prefers-reduced-motion`. No sideways scroll from 320px to 2560px.
- Medical text is general guidance written for a sample site. A real clinic must have its own doctors check every cause, tip and emergency line in `src/finder.js` and the texts in `src/site.ts` before it goes live.
- The footer ends with the domain line: "On a real site you buy your own domain, in your own name and with your own ID, for the years you choose. The domain, its renewals and any legal matter about it are yours, not ours." (same meaning as `DOMAIN_NOTE` in the freelancer repo's `src/content/packages.ts`; owner's words, 2026-12-31). Keep it in the footer of every page and in any new demo built from this one. The Hindi is in `src/hi.js`; a test fails if it is missing.

## New clinic checklist

Making this site for a real clinic (do not push a real clinic's data to this public repo; work in a copy):

1. `src/site.ts` and `src/hi.js`: name, tagline, phone without +91, address, `mapQuery`, hours, doctors and kinds of care, with Hindi for every new text. Keep names, qualifications, treatments and prices exactly as the clinic confirms. Have the doctors check `src/finder.js`.
2. `public/og.jpg`: redraw the 1200x630 share image with the new name.
3. Web address: `base` in `vite.config.ts`, the `/Rahat/` links in the page HTML files (`og:url`, `og:image`), and `.github/workflows` if the repository name changes.
4. Remove the `noindex` meta tag, and add the clinic's real photos if it has them.
5. `npm test`, `npm run check`, `npm run build`, then check Home and Book at 390 px.

## Progress

- 2026-12-23: first version. Built from Muskaan's code. Five pages, English and Hindi, body pain finder (8 areas, 6 feelings, who to see), 3D spine with four condition views, eleven kinds of care with sample prices, booking request and a short question form on WhatsApp, first-visit steps, two sample specialists, drawn opening.
- 2026-12-23: Better body and spine UI at the owner's request. The pain finder's body is one smooth outline with soft tappable ovals, a faint spine and a glow on the chosen place (`BODY` and `SPOTS` in `Finder.tsx`, `.body-spot` in `index.css`). The 3D spine has a hint pill, region chips (Neck, Chest, Lower back, Sacrum and pelvis) that work without dragging (`select()` in `spine.ts`), a stronger highlight and a softer backdrop.

- 2026-12-30: made for Uttar Pradesh rules. Sample address moved to Lucknow. New Registration and rates section on About (linked from the footer): medical council number for the doctor, council number for the physiotherapist, clinic registration number, link to the rate list, and what the clinic does not claim (no cure promise, no before-and-after pictures, no invented reviews, not a diagnosis). Numbers are made up (`src/registration.ts`); replace them for a real clinic and check the physiotherapist council name for the state. Hindi added.

## Copyright header

Every source file starts with the copyright notice from LICENSE (`/*! ... */` in ts, tsx, js, mjs and css; an HTML comment in html). Put the same notice at the top of every new file and never remove it. Keep `LICENSE`, the README section and the package.json author and license fields.

## Photos (2026-12-31)
Real stock photos from Pexels (free licence) now fill the Home hero, the "Care you can see" strip, the two doctor cards and the About banner. They live in `public/photos/` and are credited in `PHOTOS.md`. They are stand-ins and do not show this clinic. Cropped and resized to webp. Footer says "Stock photos stand in for the real clinic." (Hindi in `src/hi.js`). Keep any new photo to free licences and credit it.

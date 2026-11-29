# Status

Last updated: 2026-11-29 (IST). Each session overwrites this at handoff.

## Where we are

D-Tox is being rebuilt from scratch as the first Saaquib Labs product. The design grill is
finished: 32 questions, all answered by Najmush on 2026-11-18. **Read `CONTEXT.md` and
`docs/adr/` before doing anything.** They are the decisions; this file only summarises them.

- Research: `docs/research/2026-11-rebuild-grounding.md` (audit, competitors, MV3) and
  `docs/research/2026-11-product-page-organization.md` (repo and page layout).
- Agent-skills config: `CLAUDE.md` and `docs/agents/` (GitHub Issues, default triage labels).
- **Code exists now (#18, PR #30, merged 2026-11-18).** v1.4.1 is removed. `settings.json` (one
  Setting so far: comments), `extension/` (esbuild build, `src/hide.css`, `src/content.ts`, plain
  popup, saved-page Playwright tests), placeholder `site/` and `checks/`.
  How to build, test and add a Setting: root `README.md`.
- **Site (#26) is live (2026-11-19)** at `d-tox.saaquiblabs.com`, Umami included; Najmush
  checked it. `site/`: Astro static, `/` (stand-in for #27), `/welcome`, `/privacy`, 404;
  `npm run verify` = tests, build, `/welcome` vs `settings.json`, links, Lighthouse (pre-push hook,
  `.githooks/pre-push`); the Openship deploy runs `npm run verify:deploy` (same minus Lighthouse) with
  Install `npm ci --omit=dev`, ported from saaquiblabs #89 on 2026-11-21: the deploy took 6–8 min. Openship
  project `d-tox.saaquiblabs.com` (`proj_ombNMbyjVUOS-aV7`, home-vps); the domain had to be
  added as the project's public endpoint before the edge served the real certificate. Deploys
  are manual: `ssh najmush-oracle '~/.openship/bin/openship --local deploy --project
  proj_ombNMbyjVUOS-aV7 --branch main --env production --watch'`.
- **Product page `/` is live from the #22 prototype (direction H, pass 3; branch
  `feat/27-product-page-live`, 2026-11-19).** Najmush: "make this live for the moment, we will
  polish it at another moment." `site/src/pages/index.astro` is its own dark page (not Base.astro):
  wipe showcase, "Ten switches" story with the popup, numbers bento, Home scene (full feed →
  Intention Page B), close + footer. Assets in `site/public/{shots,feed,logo,fonts}`; Instrument
  Serif + Inter self-hosted (OFL, `public/fonts/LICENSES.txt`). Gate: 100 everywhere, `/` ~395 KB
  phone. **#27 numbers and pictures (branch `feat/27-numbers-thumbnails`, 2026-11-20):** the bento
  shows the Release Gate's numbers (long tasks −7%, style recalc −9%, dated, "six pages, three
  rounds, an M4 MacBook") and what D-Tox adds to YouTube: 9 KB (script 2.5 KB + three stylesheets;
  the 32.75 KB build is mostly the popup). Thumbnail ~25 KB (YouTube's hqdefault, measured 21–26 KB)
  and YouTube's home ~4 MB (signed out, transferred, measured 4.2 MB) are no longer "approx".
  **No real creator anywhere on the page:** the feed and every before/after shot come from
  `site/scripts/fiction.mjs` (made-up videos, channels, comments; generated SVG thumbnails) via
  `site/scripts/capture-shots.mjs [feed|home|live]`: home from the page's own mock (`?yt=before|after`;
  signed-out YouTube's home is empty), search ("learn python", scrolled to a real Shorts shelf) and
  watch live with fiction swapped in and ads hidden in both. Look at every picture after a recapture:
  a missed swap shows a real person. `?yt=` solo mode was broken since the page went live (fixed).
  Showcase line now "YouTube's own pages, with made-up videos". `/` 318 KB phone (was ~395).
  **Still to polish (#27):** the Unhook/RYS comparison (missing), the hero mark is hidden on phones
  (it was the slow LCP), a picture of the wider player (#46). Every page now shares the look: `components/Header`, `components/Footer` and
  `styles/site.css` (fonts, tokens, header, footer) are used by `/` and by `Base.astro`
  (`/privacy`, `/welcome`, 404); styles are inlined per page. Gate 100 everywhere, inner pages
  ~127 KB.
  New icon: the folded-D mark on the page's dark tile, rendered by `extension/scripts/render-icons.mjs`
  into `extension/public/icon-{16,48,128}.png` (the toolbar icon and, copied, the favicon) plus
  `site/public/og.jpg` (social card on every page; also the README banner). Repo description,
  homepage and topics updated. `site/public/og.jpg` is the repo's social preview (uploaded by Najmush) and the
  new 128 icon is on the Web Store listing (v2.0.0).
  The page builds itself after first paint, section by section, and the Home scene and the noise
  only when scrolled near (the VPS gate measured 430 ms blocking time when it was one task).
  The prototype's history and Najmush's verdicts live on `proto/22-prototypes` (docs/STATUS.md
  there); picks so far: popup D, Intention Page **B** (from the Home scene), page H.
- **#20 (PR #36, merged 2026-11-19):** Settings shorts, shorts-redirect, search-clean-up, explore, bell.
  RYS-derived selectors in `extension/src/hide-rys.css` (MPL-2.0, its own file). Merged with
  #19's harness: cases may list `distractions` under `elsewhere`, and every hiding Setting is
  checked on every saved page to hide nothing outside its Distractions.
- **Nightly check (#24, PR #37, merged 2026-11-19).** `checks/`: `npm run nightly` checks every
  Setting on live YouTube in English and Hindi, plays no video, exits 1 on a failure and (with
  `DTOX_ISSUES_TOKEN`) opens a `needs-triage` issue. Openship job **`d-tox nightly`**
  (`custom:yzEqfBekA24oA7JU`, home-vps), daily 23:00 UTC = 04:30 IST, 20 min timeout, no
  retries; command of record in `checks/README.md`. Green on the VPS in the pinned container
  (2026-11-19, ~3.5 min). **Still [HUMAN]:** the issues token (`checks/README.md` § The issues
  token); until then a failure only emails.

## Decisions (grill, 2026-11-18)

**Product**
- Promise: "YouTube for what you came for." Learners first, Shorts Quitters second; parents
  are out of scope for v1. MIT, free, GitHub Sponsors on the `saaquiblabs` org (popup and page
  footers only). The extension sends nothing anywhere; Settings live in `chrome.storage.sync`.
- Name: "D-Tox" in prose, `d-tox` in URLs and code. Chrome only, `www.youtube.com` only (no
  Music, Studio, m. or embeds).
- v1 has 10 Settings: Home (Intention Page / Subscriptions / YouTube default), watch-page
  recommendations, end screens, Shorts hide, Shorts redirect, comments, autoplay off (player
  button stays usable), notifications bell, Explore/Trending/Playables, search clean-up.
  Cut: live chat (YouTube has its own hide), profile photos, header, video info, annotations,
  mixes/playlists/"More from YouTube", fundraisers, merch.
- Calm Default on every install, new or updated (no migration; ADR 0002): Intention Page,
  Shorts hidden, autoplay off, watch-page recommendations hidden.
- Intention Page: "What are you here for?", pointing at YouTube's own search (no second search
  box: Najmush, #22), with cards for Subscriptions, Watch later and History, and "/ to search".
  Session intention with timers is v2.1, not v1.
- Popup: master switch (no pause timer), Settings grouped Home · Videos (was Watch) · Shorts · Search ·
  Everywhere, footer Privacy · Changelog · Sponsor. No options page. Follows system dark
  mode; the Intention Page follows YouTube's theme.
- Install opens `d-tox.saaquiblabs.com/welcome` once (not on update).

**Engineering** (ADRs 0001, 0003, 0004)
- One static stylesheet at `document_start`, rules gated on `<html>` attributes and scoped by
  page; a ~1 KB script copies Settings; no timers or hiding observers; at most 5 `:has()`;
  no selectors that match text. Popup in plain TS and CSS. Under 40 KB excluding icons.
- **Build is plain esbuild, not WXT** (measured in #18: WXT added ~4.4 KB; ADR 0001).
  Current size 7.16 KB (script 1,271 bytes); `:has()` 3 of 5.
- Repo: `extension/`, `site/` (Astro static, set up like saaquiblabs `site/`),
  `settings.json` (the single list of Settings), `checks/`, `docs/`.
- Release Gate: a manual Openship job on the home VPS. It runs the audit with every Setting on
  against a Baseline Run: within ~10% on long tasks and style recalc, no runaway DOM, no
  timeouts, playback and Shorts swipe working. **Standing approval for muted headless
  playback in the Release Gate only** (Najmush, 2026-11-18). Other video work still needs a yes.
- Nightly check: a scheduled Openship job (not GitHub Actions). It checks that each Setting's
  selector matches, in English and in Hindi, and plays no video. A failure emails (Openship) and opens a
  `needs-triage` issue using a fine-grained token (Issues: write on this repo only).
- Release: Najmush uploads the zip by hand ([HUMAN] steps) as v2.0.0 on the existing listing
  `ocngpkbaoflpfjamgcnnjbdnhmakmgel`; switch the listing's name, site and email to Saaquib Labs.

**Product page** `d-tox.saaquiblabs.com`
- Pages: `/`, `/welcome`, `/privacy`, 404. The changelog is GitHub Releases.
- `/` sections: hero ("YouTube for what you came for. Nothing else." + Add to Chrome),
  before/after screenshots, the 10 Settings from `settings.json`, measured numbers from
  the Release Gate (dated), an honest comparison with Unhook and RYS, privacy in one line, footer.
- Umami (self-hosted, cookieless) counts visits and Add to Chrome clicks; the footer says so.
- Brand files: a pinned copy of `saaquiblabs/brand` via `npm run sync-brand`.
- Cut-over: the new page goes live, links are repointed, then `d-tox.najmushsaaquib.com` 301s
  (30 days, saaquiblabs ADR 0006), then the portfolio's `app/(products)/d-tox/` is removed.

## Pipeline

research ✅ → grill ✅ → spec ✅ (#16) → tickets ✅ (#18–#28) → build: #18 ✅ (PR #30), #26 ✅ (live), #19 ✅ (PR #34), #20 ✅ (PR #36), #24 ✅ (PR #37), #27 live (PRs #39–#41, polish left), #21 ✅ (PR #42), #23 Intention Page B ✅ (PR #43), #23 popup ✅ (PR #44), #22 closed (picks recorded), #46 wide player ✅ (PR #47), #25 Release Gate in review, #57 Skip Shorts in search in review, rest next →
prototypes of the popup, Intention Page and product page (seen running before anything is picked).

## Next step: v2.1.0 in review, then publish and date the changelog

**Submitted for review 2026-11-29, 17:20 IST** (Najmush), auto-publish off. Listing text updated (eleven switches). On approval: Najmush clicks Publish, then one PR dates `/changelog` and `CHANGELOG.md`, GitHub release `v2.1.0` with the zip.

**v2.1.0 prepared (2026-11-29, branch `release/2.1.0`).** #57 merged (PR #58). Version 2.1.0;
`/changelog` entry (no date, "Coming soon"); `CHANGELOG.md` 2.1.0 unreleased; product page says
eleven switches (heading, popup mock, comparison row and title, footer v2.1.0; the Release Gate
line stays v2.0.0, that's when it was measured); listing text in `docs/release.md` lists the new
switch. Zip `extension/release/d-tox-2.1.0.zip`, 29.5 KB, sha256 `79d84722…`. Site verify 100
everywhere. Store screenshots not re-rendered (the `5-popup` one still shows 10 switches;
optional, `site/scripts/store-assets.mjs` captures live YouTube and is heavy on the CPU).
Two popup theme/audit tests timed out in the last full run while the Mac was busy (they passed
in the runs before); rerun them alone when the Mac is idle:
`cd extension && npx playwright test tests/popup.spec.ts -g "theme"`.

## Earlier: #57 Skip Shorts in search (merged, PR #58)

**#57 (2026-11-28/29, branch `search-videos-only`).** Najmush: search on All "becomes unbearable"
with D-Tox on: one or two videos, a 2–3 s load, again, then "No more results". Cause, measured
live: past the first screen, All is mostly Shorts shelves; hidden, each batch adds ~0px, so
YouTube's spinner stays in view and it loads batch after batch (11–26 fetches, 5–18 videos) until
its run ends. The Videos filter was unaffected. Fix: a new switch, **Skip Shorts in search**
(`search-videos`, Search, off by default): a search with no `sp` opens on YouTube's video filter
(`sp=EgIQAQ==`, the Filters panel's Type: Video, not the Videos chip), by cancelling the push
`navigate` ~12 ms before YouTube's fetch, then one page load. On: 6 fetches, ~140 videos, never
"No more results". YouTube still highlights the All chip (chips are per-search tokens, not in
the address); clicking it opens the search with an empty `sp` (= no filter). Reload/Back/Forward
are left alone. Prior art: none (RYS has none, Unhook closed). Najmush tried it in Helium: "very
smooth now", and the filter found more than the Videos chip. Renamed from "Open searches on
Videos" because the highlighted All made it look off; switch names may now start with "Skip".
**Product page still says "Ten switches"** (v2.0.0 as published): change it to eleven, with this
switch in `SETTINGS`/`ICONS` of `index.astro` and `/changelog`, in the release that ships it.

## Earlier: #27 polish (branch `feat/27-polish`), waiting on Najmush's look

**#28 closed 2026-11-21.** v2.0.0 approved 19:22 IST and published the same evening; the store
page shows 2.0.0. Changelog dated (PR #53), GitHub release `v2.0.0` with the reviewed zip
(sha256 `cbc96ae1…`). The saaquiblabs card already shows v2 and live YouTube before/after
(saaquiblabs #90/#92, live). Site deployed with the comparison and the dated changelog; deploys
now take ~1:30 (PR #55: Install `npm ci --omit=dev`, Build `npm run verify:deploy`, Lighthouse in
`.githooks/pre-push`; was 6–8 min). **Old host retired, no redirect (Najmush, 2026-11-21: "remove it
from every place"):** portfolio PR najmushsaaquib.com#172 removes the old D-Tox pages; Najmush
deletes the old `d-tox` Openship project and the `d-tox` DNS record in the `najmushsaaquib.com`
zone. Old links to `d-tox.najmushsaaquib.com` stop working; nothing waits for 2026-12-21. Optional: Search Console for the listing's Official URL.

**#27 polish, item 1 of 3: the honest comparison** ("Not the most switches. The right ten."; D-Tox's rows first, rivals' wins last, per Najmush) (`#compare` in `index.astro`, after the Home
scene, before the close). A table of D-Tox, Unhook, RYS in ten rows; a dot marks the better
answer per row, rivals' wins included (users and rating, switches, other browsers, embeds,
schedule). Facts from each Chrome Web Store page and lawrencehook.com/rys/features, 21 Nov 2026:
Unhook 1M users, 4.9 (4.7K), 37 KiB, closed, free, Firefox/Edge/Android-via-Firefox, embeds,
23 options; RYS 10K, 3.3 (157), 349 KiB, MPL-2.0, ~15 free features, 80+ paid ("a few dollars a
month": autoplay off, bell, schedule, lock are paid); D-Tox 16 users, 32.81 KiB. Verify 100
everywhere, `/` 322 KB phone. Merged (PR #54) after Najmush's look. Left: the hero mark hidden
on phones, a picture of the wider player (#46); maybe a "Compare" link in the header nav.

**2026-11-21, branch `feat/28-live-store-shots`:** Najmush was mid-upload (description and icon
pasted) and turned down the five fiction screenshots ("look AI made", no before/after on one
page). `site/scripts/store-assets.mjs` now captures **live YouTube, signed out, real videos and
creators, nothing swapped** (his call; the "no real creator" rule stays for the product page
only), and composes without/with D-Tox side by side: `1-watch`, `2-search`, `3-home` (Intention
Page alone: signed-out Home has no feed, and his own has watch history off), `4-comments`,
`5-popup`. Each pair changes one Setting from the Calm Default. Ads hidden and video blocked in
both; the player shows the video's thumbnail without its clock. Zip rebuilt the same day
(sha256 `cbc96ae1…`, tests 149/149). Marquee 1400×560 added; `docs/release.md` steps rewritten as
one-action-per-line checklists. Official URL left empty (needs `saaquiblabs.com` verified in
Search Console; how-to in release.md).

**Submitted for review 2026-11-21, 15:30 IST**, auto-publish off; approved 19:22 IST, published.

**Cut-over done early (2026-11-21, Najmush: "start pointing to the new D-Tox everywhere"):**
saaquiblabs.com's D-Tox card, story and Privacy link → `d-tox.saaquiblabs.com` (saaquiblabs PR #88);
the portfolio's D-Tox pages on both old hosts are instant redirects to the same path here, its
projects card and blog posts repointed (najmushsaaquib.com PR #170). Both merged; **deploys
pending** (Najmush runs them). Until v2 is published, "Get D-Tox" installs v1.4.1. Remove the
portfolio's route group and the old `d-tox` Openship project on or after 2026-12-21.

**#28 so far (2026-11-20), branch `feat/28-release`:** `npm run zip` in `extension/` (clean build,
fails without a `/changelog` entry for the version) → `extension/release/d-tox-2.0.0.zip` (29 KB,
gitignored). Manifest gains `homepage_url` (`d-tox.saaquiblabs.com`; v1 had one, v2 had lost it).
`site/scripts/store-assets.mjs` renders the listing's pictures into `extension/release/store/`
(five 1280×800 screenshots with a line each, popup on the Calm Default, 440×280 promo tile), from
the page's fiction shots. **`docs/release.md`** holds the whole procedure: build, the **[HUMAN]**
click-by-click upload (package, listing, privacy practices, account, submit with auto-publish off),
the listing text, and what follows publishing (date the changelog, GitHub release on a yes,
cut-over). `/changelog`'s "Fast" line now carries the gate's −7%; `CHANGELOG.md` has 2.0.0
("unreleased"). The gate run (73b0c5c) predates `homepage_url` only; ADR 0005 says no rerun.
Left in #28 after the upload: dating the changelog on publish day, the GitHub release, links
repointed in the saaquiblabs repo, the 301 from `d-tox.najmushsaaquib.com`, then removing the
portfolio route group. Root `promo-*.html` and `assets/` (v1 store material) are now unused.

## Earlier: #25

**#46 (2026-11-20), new ticket from Najmush's screenshot:** with recommendations hidden the right
column sat empty and the player stayed pinned left. Prototypes A (centred, same size) and B
(centred and bigger) on `proto/46-wide-player`, loaded in Brave; on his wide-but-short window they
looked alike (height is the limit). Najmush: "go ahead with whatever feels the best for general
people" → **B**. `hide.css`: under `html[data-dtox-recommendations]`, a two-column
`ytd-watch-flexy` with no `playlist`, `live-chat-present-and-expanded` or `panel-expanded` loses
`#secondary` (YouTube's `#columns` centres) and `--ytd-watch-flexy-max-player-width` keeps 150px
under the player (YouTube keeps 48px), so title and channel row stay in view. No `:has()`, no
script. Checked live: the video element resizes with it (1205 → 1390 px at 1728×1000); a playlist
keeps its column. `tests/wide-player.spec.ts` proves *when* the rule applies (each of the three
attributes alone, theatre, fullscreen, a narrow window); saved pages run no YouTube script and lay
out in one column, so they can't show size or centring. **#25 must measure on live YouTube:** the
watch page with D-Tox is wider than the Baseline Run and the channel row (`ytd-watch-metadata
#owner`) ends above the fold; a playlist and a live page keep `#secondary`; style recalc on
resize. Also unchecked: whether a playlist link flashes wide before YouTube marks it `playlist`.
The nightly checks only that Distractions are hidden, not that a playlist or chat column stays,
so a YouTube rename of those attributes would show only in the Release Gate. The product page's
copy (`index.astro`) is unchanged: its watch scene still reads true; a picture of the wider
player belongs to #27's polish, which Najmush sees first.

**#25 so far (2026-11-20), branch `feat/25-release-gate`:** the gate runs on the Mac (ADR 0005;
YouTube won't play video to the VPS). `checks/gate.ts` + `lib/audit.ts` + `lib/verdict.ts` (16 unit
tests), README § Release Gate. Trials (1 round each) on live YouTube: everything works (plays,
seeks within what has loaded, playlist column, Shorts swipe, redirect, end screens 4 → 0, wide
player 996 → 1212 px, title in view); totals long tasks +2% / +11%, style ±2%. Seeking past what
has loaded stalls for any automated browser, with or without D-Tox (requests 200, player buffering;
`navigator.webdriver` true); not worked around.
**Decided (Najmush, 2026-11-20: "settle, then judge"):** search "cooking" with Shorts hidden:
~85% of results are Shorts (152 hidden, all Shorts), so YouTube loads ~9 result pages instead of 3
for the same scroll; it stops by itself. The gate now lets each page settle (up to 30 s) before
its 8 s idle window, times search on "python tutorial", and keeps "cooking" as `search-shorts`:
reported and checked for runaway loading, not in the 10% total (`uncounted` in `lib/verdict.ts`).
**First passing gate (2026-11-20 15:25 IST, 3 rounds, `checks/results/release-gate-2026-11-20T1525.json`):**
long tasks 2277 → 2107 ms (−7%), style recalc 491 → 447 ms (−9%); watch 510 → 305, channel
262 → 373 (worth watching), worst-case search 297 → 555 (not counted, settles: idle +0). Every
check ✓ in every round; end screens 4 → 0; player 996 → 1212 px. These are the product page's
numbers for #27. **No more full gate runs on the MacBook (Najmush, 2026-11-20):** this run is the
gate for v2.0.0; #28 does not rerun it (ADR 0005, amended). Gating later releases: open.
A separate WIP gate from another session sits on `origin/feat/25-release-gate` (4c5989e); this
work is on `feat/25-release-gate-mac`. Ported from the WIP (compared 2026-11-20): a D-Tox page
with no `data-dtox-*` attribute is an error; busy-machine guard (`GATE_NOISY=1`); 30 min a round
cap; build size in the results file; ADR 0003 pointer. From the comparison: a check fails only in
most rounds, and a Baseline Run page that errored in some rounds is compared on the rest. The
rest of the WIP conflicts with decisions (per-page 10%, `nice`, seeking past loaded video) and
was dropped. **[HUMAN]** delete `origin/feat/25-release-gate` once satisfied nothing else is needed.

#23 is done in two PRs: the Intention Page B (PR #43; Najmush checked it live: "better than what
we had so far") and the popup (PR #44, three passes; Najmush, 2026-11-19: "lock this and move
ahead"). Site deployed with `/changelog`. Next: #25 (Release Gate,
alone on a quiet machine: it measures speed; needs a residential address, see #24 notes), then
#27 polish and #28. Najmush: the issues token for the nightly check (5 minutes, `checks/README.md`).

**Order (two sessions at most at a time):**
1. ✅ #19 + #26.
2. ✅ #20 (PR #36) + #24 (PR #37).
3. ✅ #21. ✅ #23 (PRs #43, #44). Then #25 (alone on a quiet machine), #27 polish, #28.

**#23 popup (2026-11-19), what the next tickets should know**
- Pass 1 (the product page's popup, 360 px) → Najmush: "better", but make it "richer and
  luxurious"; "Recommendations" switched on read as *show* them; Home on Subscriptions felt stuck;
  the changelog should be on our site. Pass 2 is what's on `feat/23-popup`:
  - A night card on top in both themes (spruce, mint glow, the count in Instrument Serif, ten
    glowing ticks, "The Calm Default" / "Your own mix", "Paused" when off). Below it, cards in
    the system's light or dark; a sliding tab pill; switch rows with icon tiles that light up;
    "i" opens the full line. Home is three choice cards (Ask me first · Subscriptions ·
    YouTube's feed), each with its own line. 380 px.
  - **Wording rule:** a switch is named for what it does when on ("Hide recommendations",
    "Stop autoplay", "Play Shorts as videos", "Clean up search"); the shape test enforces the
    verbs. Group "Watch" is now "Videos". `settings.json` has `hint` per Setting and per choice.
    The product page's copy (`site/src/pages/index.astro`) was updated to match.
  - Home: moving Home off Subscriptions while the tab in front shows Subscriptions now takes it
    to Home at once (`content.ts`, checked live and in `home.spec.ts`).
  - `/changelog` ("What's new") on the site: v2.0.0 (coming soon) and v1.0.0–v1.4.1 retold from
    the GitHub releases. The popup and site footers link to it. Add an entry with each version
    bump. Needs a site deploy before the popup link works.
- **Pass 3 (agreed with Najmush 2026-11-19), reviewed and merged (PR #44).**
  Najmush: "show things VISUALLY rather than text cluttering", "negative space, air to breathe",
  "eloquent language (less words, rich meaning)", "and performance".
  - Paused: a grey night fades over the card (`.hero::before`, opacity, 300 ms); ticks, count,
    logo and every mint below go grey (`body.off` resets `--acc`). The toolbar icon goes grey
    too: `background.ts` sets `icon-off-*.png` (rendered by `scripts/render-icons.mjs`) and the
    title "D-Tox (paused)" on a storage change, on install/update and at startup. The paused icon
    is a flat grey mark with no tile (like uBlock's off icon): a dimmed tile still read as on.
  - Motion (Web Animations, transform/opacity only, skipped under reduced motion): the panel
    slides in from the side you moved; a switched row's icon tile pops; changed ticks stretch;
    the count bumps. The popup has no fixed height and snaps to the open tab: easing the height
    made Chrome resize the popup window every frame, which jittered (removed after review).
    `#panels` is `overflow-x: clip`: a panel sliding in from the right made the page 406 px in a
    400 px popup for a moment, and the list stuttered on every move right (tested).
  - Fewer words: no "for YouTube", no Calm Default / own mix line, paused is just "Paused", no
    Home caption (the radiogroup is named "Home page").
  - Tabs (after Najmush's review: cramped, too little feedback): 400 px popup; the open tab is a
    spruce pill with a mint ring (grey when paused), the others in the tertiary text colour
    (opacity dimming failed axe contrast); the dot sits under the name; tabs and the magnifier
    shrink a little when pressed.
  - Find: a magnifier in its own tile beside the tab bar (outside the tablist, so Tab goes tabs →
    magnifier → panel); it turns into a mint × while finding. Click, "/" or any typed character opens a field; rows (and Home choices) from every
    group whose name, hint or full line hold every word show in place; "Nothing matches"
    otherwise. Esc, an empty field, or the × closes it and focus returns to the open tab.
    Untested in a real toolbar popup: whether Chrome lets Esc reach the field or closes the popup.
  - Intention Page jitter (Najmush's screenshot: the question over search results while YouTube
    loaded home): it showed at the address change, before YouTube drew home. Now it hides at once
    when the address leaves home and shows on `yt-navigate-finish`, with an 0.18 s fade. Checked
    on live YouTube (search → logo): no overlap.
  - Size 32.41 KB of 40 (27.72 before pass 3); the Intention Page change is 0.2 KB. Screenshots on/off × light/dark shared
    with Najmush.
- Controls are native: `input[type=checkbox][role=switch]`, Home as a `radiogroup`. Tests find
  switches with `settingSwitch()` in `tests/extension.ts`, which opens the group's tab first.
- `tests/popup.spec.ts` runs axe (`@axe-core/playwright`, dev only) on every tab with every "i"
  open, in light and dark, paused, and while finding. Paused text keeps its contrast.
- Count font: Instrument Serif cut to "0-9" and "Paused" (2.1 KB, `public/fonts`, OFL); esbuild
  leaves `/fonts/*` external. Brand image is `icon-48.png`.

**#21 (2026-11-19), what the next tickets should know**
- Home is the first choice Setting: `settings.json` gives `choices` (`intention`,
  `subscriptions`, `default`) and `calmDefault: "intention"`. `default` (or the master switch
  off) sets no attribute, like a switch that's off. The popup shows a choice as a `<select>`.
- The Intention Page is one element, `#dtox-intention`, that `content.ts` appends to `<html>` at
  `document_start` (outside YouTube's app), `hidden` except on `/` once Settings have loaded;
  `src/intention.css` shows it only under `html[data-dtox-home="intention"]`. Design B (#23):
  ↑ to YouTube's search, the question, cards Subscriptions / Watch later / History, "/ to search"
  (YouTube's own shortcut, checked live). Icons are CSS masks; colours follow `html[dark]`. It
  is centred on YouTube's content with media queries at YouTube's menu breakpoints (792, 1312
  px), no `:has()`. Nothing is read from the page, so `/privacy` ("reads nothing") still holds.
- `hide.css` hides `ytd-browse[page-subtype="home"]` and YouTube's feed-shaped loading
  placeholder (`#home-page-skeleton > #home-container-skeleton`, seen live while home loads)
  whenever Home isn't on YouTube's default.
- Subscriptions: `location.replace('/feed/subscriptions')` on `/`, at load and on
  `currententrychange` (YouTube's pushState), so Back skips home. Same pattern as the Shorts redirect.
- `src/background.ts` (the first service worker) opens `/welcome` on install only. Updates do
  nothing: v1.4.1 kept its settings in `chrome.storage.local`, which v2 never reads, so an update
  already starts on the Calm Default (no clearing needed). An update can't be tested in
  Playwright (`chrome.runtime.reload()` leaves the extension off); only install is tested.
- Script 2,247 bytes after #23's Intention Page (ADR 0001 updated); extension 12.54 KB of 40.
- Nightly: choices are no longer skipped; a choice is checked on its Calm Default value. Home
  passed live in English and Hindi (2026-11-19, from the Mac). The same run failed End screens
  in Hindi (`.ytp-fullscreen-grid .ytp-modern-videowall-still` not found on the playlist page;
  English passed): not from #21, watch whether it repeats.
- Checked live on the Mac: full load, YouTube's own move to home (logo from search), search
  from the box, and YouTube's dark theme (switched in its own menu).
- Lesson: #22's verdicts live on `proto/22-prototypes`'s STATUS; read it before porting a design.

Merge one PR at a time; after each, rebase the other open branch on `main`.

**On a new machine:** `git clone git@github.com:saaquiblabs/d-tox.git`, then per ticket
`git worktree add ../d-tox-19 feat/19-watch-page` (and so on); in each, `npm ci` in `extension/`
(plus `site/` or `checks/` where the ticket uses them) and `npx playwright install chromium` once.
Start Claude inside the worktree and say: "Continue #19 from the STATUS table."

**#20, accepted by Najmush (2026-11-19)**
- "People also watched" (`ytd-shelf-renderer`) is hidden by search clean-up but untested: no
  signed-out capture shows it (tried 4 searches); it seems signed-in only. A test needs a
  signed-in capture, i.e. Najmush's cookies — his call if ever wanted.
- A channel's Shorts *tab* stays visible; only its grid is hidden. It can be found only by
  `tab-title="Shorts"` (text), which ADR 0001 forbids.
- Untested rules (no signed-out saved page has them): the Trending, Explore and Playables
  menu links (only the Explore section is tested), and search clean-up's
  `ytd-horizontal-card-list-renderer`. The full menu's Shorts link is found by position (first
  section, the entry without a link); signed-in menus may differ. All need signed-in captures.
- "Explore, Trending and Playables" hides the menu's whole Explore section (Music, Gaming, News,
  Sports…); its "hides" line says so (issue: "the menu offers nothing to browse").
- Still open from the handoff: the bell and signed-in Home Shorts shelves are untested against
  real signed-in markup; Release Gate risk that hiding Shorts on Shorts-heavy searches makes
  YouTube load page after page (#25 should look).
- The Shorts redirect listens to `currententrychange`, not `navigate`: `navigate` fires before
  YouTube's pushState commits, so `replace()` replaced the page before the Short and Back left
  YouTube. Search ads are left alone; no Setting covers ads.
- Flaky (seen once in 4 full runs, never in 72 runs alone): `autoplay.spec.ts` › "the saved
  page starts with YouTube autoplay on" (#19's test), likely a storage/popup race under full
  parallel load. Fix with #21 or when it next shows.
- #19's watch-page Settings now go through the every-saved-page check too; a hidden element
  counts as a Distraction if it is one, holds one, or sits inside a hidden one.

**#24 (merged 2026-11-19), what the next tickets should know**
- The nightly checks that a hide rule *matches* each Distraction (a marker custom property in its
  copy of the stylesheets), not that it disappears: no video plays. It loads every `.css` at the
  top of `extension/src/`. Every hide rule must use `display: none !important` (noted in `hide.css`).
- `cases.ts` gained three nightly-only fields. `needs`: Distractions it can't see, skipped with
  the reason (end-screen links and grid need "a playing video", the bell "a signed-in account").
  `width`: the page's capture width (Gaming 1600, for the full menu). `liveUrl`: the search page
  opens "cooking" live, because "python tutorial" has no Shorts shelf in Hindi.
- **Case selectors must work in Hindi**: the Explore case's `a[title="Music"]` failed there; it
  now uses the Music channel's address. New cases: no text in selectors the nightly uses.
- YouTube's player shows the VPS (a datacenter address) "Sign in to confirm you're not a bot"
  and refuses the video, but the page renders. The check notes it and carries on; it blocks only
  if a Distraction is then missing. **#25 (Release Gate, plays video) cannot run on the VPS as
  is**: it needs a residential address (the Mac, or a proxy). Decide in #25.
- #25 should check live what the nightly skips: end-screen links and grid. Behaviour Settings
  (Autoplay off, Shorts redirect) and `elsewhere` pages are not checked nightly.
- Follow-up: if a Setting breaks in a second language while its issue is open, the new language
  is only logged, not added to the issue.

**Carry-overs from #26's review**
- `/welcome` now lists #19's two Calm Default Settings (Recommendations, Autoplay off). A choice (Home) that starts on YouTube's default must use `calmDefault: false`.
- The site's fonts are the system stack: Gellix is a trial licence and this repo is public.
- `/privacy` says the extension reads nothing from YouTube's pages: re-checked in #21, still true.
- The site's address is written in `astro.config.mjs`, `src/site.ts` and `tests/verify.mjs`.

**#19 (merged 2026-11-19), what the next tickets should know**
- ADR 0001 now allows class selectors (the player has no ids); text and labels are still banned.
- Autoplay off: once per tab, only on `/watch`, only when YouTube's button is visible. A Learner
  who switches autoplay on keeps it for that tab. YouTube hides the button in playlists, and a
  playlist always plays on. "Turns …" lines are allowed for behaviour Settings.
- The popup builds its switches only after storage answers (a click before then was undone).
- `capture.mjs` turns nested `<button>`/`<a>` into `<div>`; without this, saved pages lost the
  player's controls.
- Live check (Brave): the slow start and "Experiencing interruptions?" were uBlock Origin, not D-Tox.
- Follow-ups: the transcript is checked only by its panel header (recapture with the panel open);
  `.ytp-fullscreen-grid` also hides the mid-video fullscreen scroll grid.

**Carry-overs from #18's review** (the flash is fixed in #19)
- The popup builds switches only; the Home choice needs a `<select>` (#21).
- No test yet checks a Setting hides nothing on other pages (spec #16, Testing Decisions).
- Root `promo-*.html` and `assets/` are v1 store material, left for #26/#28 to replace or remove.

**Workflow:** every PR updates this file in the same PR (last commit before the push). No
separate STATUS PRs. Feature PRs merge only on Najmush's go-ahead.

**No git hooks** (Najmush, 2026-11-19): the pre-push hook is removed. Run `npm test` in
`extension/` and `npm run verify` in `site/` yourself before a PR; the Openship build still runs
the site gate. On a machine that ran `npm ci` before: `git config --unset core.hooksPath`.

**Code review only when it is needed** (Najmush, 2026-11-18): once per ticket, before its first PR,
when the ticket adds or changes behaviour. Not after test runs, rebases, fixes to earlier review
findings, or docs/STATUS changes, and not again on a branch already reviewed. The `/code-review`
steps in the table above follow this rule; when unsure, ask.

## Standing rules

- No video creation, recording or encoding until Najmush asks; the only exception is the
  Release Gate's muted playback (above).
- Nothing visual is decided until he has seen it running.
- Times in IST.

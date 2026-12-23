# LA TIENDITA BAD autopilot playbook

The daily Fortnite item shop and news in Latin American Spanish, on the accounts that used to be StreakPros.
The owner (2026-11-09): *"we should be posting 3x a day on every platform and we should post 3x long form
youtube videos a week."* Runs decide and continue on their own, so the checks below are the only safety net:
**when anything is off, skip that post and say why in the summary. Never guess, never post something that didn't pass.**
A skipped slot costs nothing; a wrong post costs the channel.

## Hard rules (every run)

1. **Metricool brand `7065085` (LA TIENDITA BAD) only.** Never read, write or mention any other brand.
   Don't call getBrandSettings. Times are America/Mexico_City (CDMX).
2. **Disclosure:** every caption ends with `#EpicPartner` (owner, 2026-11-30: "remove the #EpicPartner from being first in every
   caption please make it last"), and `#EpicPartner` is on screen in every frame. The code
   ask is exactly "Usa el código BAD en la tienda de objetos". Never call the code a discount (descuento) or free,
   never promise rewards or giveaways, never imply Epic sponsors or endorses the channel.
3. **Facts only from saved sources:** `brands/tiendabad/sources/` (fetch_sources.py: official map, places and in-game
   news, es-419), that day's shop folder, or a series' saved sources folder (like `video/auto/pirata-sources/`).
   Every on-screen fact is a claim in `SCENE.claims` that matches the source text. No leaks, no rumors, no
   "coming soon", no invented dates.
4. **Voice:** `brands/tiendabad/voice.json` (Kokoro `ef_dora`, es-419, speed 1.2), applied by the scripts; never
   edit it. Write lines the way they should sound: questions with ¿?, excitement with ¡!. BAD is said as the
   word "bad": give the code line a `say` of "Usa el código bad, en la tienda de objetos. ...". **Every script
   ends** with the code line and then exactly `¡Gracias por ver! Síguenos para más contenido diario.`
5. **Art:** skin and item art only inside videos about that item (Epic's fan content policy).
6. **Labels:** `isAigc`, `isAiGenerated`, `isAiGeneratedContent` stay false, and **no video is marked as a paid partnership**
   (owner, 2026-11-11): TikTok `commercialContentThirdParty` and `commercialContentOwnBrand` stay false, and no network gets a paid
   partnership or promotion flag. `#EpicPartner` on screen and in every caption is the disclosure. The scripts already write
   this, and write_posts refuses a call that breaks it.
7. **No drafts:** posts go in with `"draft": false` and `"autoPublish": true`, exactly as posts.json has them. The one
   exception: the TikTok copies of the 8:30 PM evergreen for Nov 17-23 were set to draft on 2026-11-17 (rule 10) and stay
   drafts; never publish, undraft or update them.
8. **Captions** in natural Mexican/Latin American Spanish: hook line, one or two short lines of the best facts with
   a few emojis, one question that pulls comments, then `Usa el código BAD en la tienda de objetos 💛`, then 3
   hashtags. Threads text stays under 500 characters (the scripts check).
9. **Git:** commit only small files (brands/.gitignore keeps video, audio, images and posts.json out) and push with
   `git push origin HEAD:claude/project-automation-setup-ms0f8e`. Never force-push, never touch other branches.
10. **Networks:** TikTok, Instagram (Reels), Facebook (Reels), YouTube (Shorts), Threads. If Metricool rejects one
   network (for example Instagram while it is still being verified), the others still go; name it in the summary.
   **TikTok rule (owner, 2026-11-17):** from Nov 10 on, every TikTok video got 0-1 views while the same videos got
   116-1,485 views on Instagram Reels, after the account went to 5-6 near-identical promo videos a day. So TikTok is
   **paused through Nov 19** (no TikTok post dated Nov 17, 18 or 19 CDMX), and **from Nov 20 it gets 2 a day: the shop
   video and the 1:00 PM short.** The pirate extras and the 8:30 PM evergreen never go to TikTok. The scripts apply this
   (common.py `TIKTOK_RULE`; posts.json simply has no TikTok call then, and ship prints "no TikTok post"), so a missing
   TikTok call is expected, never something to add by hand. Still no paid-partnership or commercial-content flag (rule 6).
   **No "free" on TikTok:** "free skins + use a code" is the classic Fortnite scam TikTok moderates hardest, and the account's
   first TikTok video (Nov 9, "¿Toda la tienda de Fortnite GRATIS?… Usa el código BAD") was the last one that got views. A
   video whose TikTok caption or voice says gratis / free / sin gastar / 0 pavos / regalos skips TikTok (common.py
   `TIKTOK_RISKY`; the other networks still get it). Never reword a script just to get it onto TikTok.
11. **Covers and thumbnails** (owner, 2026-11-18, three rounds: the frame covers "look so ai"; the first designed ones
   "give off very aish"; then "still looks ai from the coloring. and promote our code in the thumbnail but make it subtle"):
   ship makes the cover with `auto/thumbs.py` (layouts in `video/thumb.html`) and sends it to TikTok, Instagram, Facebook
   and YouTube, Shorts included (owner, 2026-11-19: YouTube still showed random frames). All colour comes from Epic's art: the
   background is the cover's own skin render or map, blown up, blurred and darkened, graded down and given film grain;
   strips and banners are near-black; one muted accent. A shop listing shows its in-game render with the shop's
   name-and-price strip (V-buck icon, old price struck through); a place, the official map with one red circle; a quiz
   skin, the season left as "?". Straight Fortnite-style caps, `#EpicPartner` and `LA TIENDITA BAD` small at the top, and
   the creator code small and quiet, "Código de creador BAD", always at the top-left of the Instagram grid's 3:4 crop
   (y 240-1680), never next to a price or "gratis"/"0 pavos" (it must never read as a discount). Never add flat
   saturated gradients or colour blocks, sunburst rays, white sticker outlines, tilted text, marker-font notes, bordered
   stickers, emoji or subtitles: they read as AI. After ship and before scheduling, open `<folder>/out/cover.jpg`
   (shop: `shop/D/out/cover.jpg`) and judge it as a thumbnail: subject big, words readable when small, nothing
   overlapping, only the video's facts. A map cover's circle must sit on the place (render it once over
   `sources/map-labels.png` when in doubt). If ship printed `WARNING: no designed cover`, that post uses a frame: name it
   in the summary and add a layout before the next video of that kind. Long videos: post.json needs a `thumb` spec
   (layouts `ytmap`, `ytskins`; image paths relative to brands/tiendabad) or make_long.py refuses.

## Schedule (America/Mexico_City)

| Run | When | Posts |
|---|---|---|
| **SHOP** | 6:05 PM daily (00:05 UTC), right after the shop resets | Today's shop video about 15 min later, all 5 networks (TikTok from Nov 20, rule 10) |
| **SHOP safety** | 7:47 PM daily | The SHOP run again; it ends at step 3 if the shop video is already scheduled |
| **DAY** | 11:07 AM daily | **1:00 PM** today's current short (made that morning) and **8:30 PM** evergreen (kept 7 days ahead) |
| **LONG** | 5:13 AM Mon, Wed, Sat | One long YouTube video at **3:00 PM** |
| **PIRATA** | 1:22 PM daily until Dec 5 (after Firecrawl's daily credits refresh at 1:12 PM) | 3 extra Tienda Pirata shorts: **3:45 PM**, **5:15 PM**, **7:30 PM** (no TikTok) |
| **PIRATA safety** | 3:07 PM daily until Dec 5 | The PIRATA run again; it ends at its step 2 if all three are scheduled, else makes the missing ones still at least 20 min away |

3 shorts a day on Instagram, Facebook, YouTube and Threads (1:00 PM, about 6:25 PM, 8:30 PM) plus 3 long YouTube videos a
week, and until the treasure hunt ends (December 5) 3 more Tienda Pirata shorts a day (PIRATA run). TikTok: nothing
Nov 17-19, then the 1:00 PM short and the shop video only (rule 10).

## Setup (start of every run)

1. `git pull origin claude/project-automation-setup-ms0f8e`
2. `bash brands/tiendabad/auto/setup.sh` (installs what's missing; hosting needs the R2 key pair in the
   environment plus TB_R2_BUCKET / TB_R2_ACCOUNT_ID or the owner's BrandPros checkout; if setup says STOP, post
   nothing and say so).

## SHOP run

3. D = `date -u +%F`. **Already posted?** getScheduledPosts (brandId 7065085, timezone America/Mexico_City, D-1 12:00
   to D 23:59): if every network the shop goes to (rule 10: no TikTok on a video posted Nov 17-19 CDMX) already has a
   post whose text starts `Esta es la tienda de objetos de hoy, <día> de <mes>` for D (posts made before Nov 30 start
   `#EpicPartner Esta es…`), stop and log "shop
   already posted". Otherwise `python3 brands/tiendabad/auto/shop_daily.py build D`
   (it waits up to 25 min for the shop to turn over).
4. Open `brands/tiendabad/shop/D/qa/review-sheet.png` and look hard: frame 1 shows the date and three items at once,
   real items on every tile, prices and names readable, nothing cut off or overlapping, the code card at the end.
   Read the voice lines it printed: the first is "Esta es la tienda de objetos de hoy, <día> de <mes>." and they all
   make sense spoken. Write `brands/tiendabad/shop/D/review.json`: `{"status": "PASS", "notes": "..."}` or FAIL with
   the reason (then skip to step 9).
5. `python3 brands/tiendabad/auto/shop_daily.py ship D`. If it prints STOP, post nothing; go to step 9. Look at
   `brands/tiendabad/shop/D/out/cover.jpg` (rule 11) before step 6.
6. Read `brands/tiendabad/shop/D/posts.json`. For each entry in `calls` not already scheduled (match its `match` text
   against getScheduledPosts), call createScheduledPost with that entry's `blogId`, `date` and `info` exactly as
   given (info as a JSON string). If Metricool answers VIDEO_THUMBNAIL_NOT_APPLICABLE, retry that call without
   `videoThumbnailUrl`. If it says "Failed to normalize media", run `python3 brands/_shared/store.py link shop-D/video.mp4`,
   swap the link in, retry once.
7. getScheduledPosts again: confirm the new posts, draft false, at the time ship printed.
8. `python3 brands/tiendabad/auto/shop_daily.py done D`
9. Append one line to `brands/tiendabad/auto/log.md`, commit `brands/tiendabad/shop brands/tiendabad/auto/log.md`
   ("Tienda D"), push (rule 9). Summary: the post time and networks, or exactly what stopped it.

## DAY run

3. `python3 brands/tiendabad/auto/fetch_sources.py` (prints places and news tiles added or removed).
4. **1:00 PM current short, every day** (if today's 1:00 PM slot is empty). Pick, in order:
   a. a planned series post for today (below);
   b. a news tile added since yesterday, explained with `TPL.news` (quote the tile, say what it means);
   c. a current-season place on the map with `new_where.py` (a place never used in the ledger).
   Never fill a 1:00 PM slot for a later day.
5. **Keep the 8:30 PM evergreen slot 7 days ahead**, at most 2 new shorts per run, earliest empty day first:
   two "¿Dónde está…?" (`python3 brands/tiendabad/auto/new_where.py <folder> "<lugar de map.json>"`, a place never in
   the ledger) for every one "Adivina la temporada" (`python3 brands/tiendabad/auto/new_guess.py <folder> auto`: three
   outfits from today's shop that are not in the ledger; ship it with `--sources <folder>/sources`).
6. For each short: folder `brands/tiendabad/video/auto/<D>-<slug>/`, then
   `python3 brands/tiendabad/auto/make_short.py build <folder>`, open `<folder>/qa/review-sheet.png` and judge it like
   a fan scrolling (frame 1 stops you; every word readable on a phone; nothing overlapping or cut off; fix and
   rebuild up to 3 times), write `<folder>/review.json`, then
   `python3 brands/tiendabad/auto/make_short.py ship <folder> --at "<D> 13:00"` (or 20:30) with `--sources <dir>` when
   the facts come from a series folder. On STOP read `<folder>/qa/qa-log.md`, fix, retry (up to 3 times), else skip.
7. Schedule posts.json exactly as in SHOP 6–7, then `python3 brands/tiendabad/auto/make_short.py done <folder>`.
8. Add each posted topic to `brands/tiendabad/auto/ledger.json`; never repeat a topic. An "Adivina la temporada" entry
   also lists its outfits in `"ids"` (new_guess.py prints them), which is how the next quiz skips them.
9. Check yesterday: getScheduledPosts for D-1; any network not PUBLISHED goes in the summary with its detailedStatus.
   **TikTok views (from Nov 21 until the owner says the account is fixed):** getAnalyticsDataByMetrics (brandId 7065085,
   metrics TKPO02 date, TKPO05 description, TKPO07 views) for D-3 to D. Put each TikTok post since Nov 20 and its views in
   the summary. If posts more than a day old are still at 0-1 views, say plainly that TikTok is still holding the account
   back, and that the fixes are on the owner's side (rule 10): the Account status page in the TikTok app (appeal anything
   listed there), or a fresh TikTok account connected to this Metricool brand.
10. Log line, commit `brands/tiendabad/video/auto brands/tiendabad/auto brands/tiendabad/sources` (the JSON files; the map images stay out), push, summary.

### Already queued: the Tienda Pirata series (made 2026-11-09, leave these posts alone)

Facts from `video/auto/pirata-sources/` (press reports quoting Epic's Fortnite Status post of Nov 7, 2026), built with
`TPL.guide` and scheduled on all networks: Nov 10, 11, 12 and 13 at 1:00 PM (probabilidades, escuadrón, lo que no
incluye, mitos) and Sat Nov 14 at 11:00 AM (Horas del Tesoro: 1–3 PM and 8–10 PM CDMX, ×1.5). On those days the
1:00 PM slot is taken, so the DAY run only does the evergreen slot. If the in-game news or fetch_sources shows the
Treasure Hours schedule or the Pirate Shop rules changed, set the affected queued posts to draft (Facts change).
Extra pirate posts on Nov 10 (the owner asked for more that day): 10:30 AM "las 5 fechas" countdown (TPL.top),
4:00 PM "¿Qué cofres cuentan?" and 10:00 PM "Los 3 niveles de tesoro" (TPL.guide), facts from
`video/auto/pirata-sources-2026-11-10/` (the five articles re-fetched live on Nov 10, passages copied verbatim, plus Epic's
shop data for the One Piece leave date). The Big Lead lists the 2026 activation window as ending Dec 16; VGC (citing Epic)
says Dec 15: always use Dec 15. To make more pirate posts later, refresh the sources first (they must be under 24 h old when shipping), from the
BAD ROYALE branch's `brand/badroyale/video/auto/pirate-shop-sources/` (read only), or skip.

## PIRATA run (daily 1:22 PM, until December 5)

**Ended.** The series ran Nov 11 to Dec 5, 2026; the Dec 6 run posted nothing and turned off both scheduled tasks
("LA TIENDITA BAD · PIRATA" and "LA TIENDITA BAD · PIRATA safety"). The section below stays as the record.

The owner (2026-11-11): *"make about 3 extra videos for today and everyday until it gets removed"* about the Pirate Shop
token. The hunt ends December 5 (VGC citing Epic); the series ends then, or earlier if Epic removes the Pirate Shop.

| Post | Mode (new_pirata.py) | Video |
|---|---|---|
| 3:45 PM | `sevan` | What leaves today's shop at the 6 PM reset, "con la Tienda Pirata, 0 pavos" (TPL.drop) |
| 5:15 PM | `caros` | The 5 most expensive listings **new** in today's shop, ties named (TPL.top): the big collab bundles stay for weeks, so the overall top 5 repeated day after day; a listing whose skins come in a pricier one counts once; fewer than 5 new: the overall top 5 |
| 7:30 PM | `cuenta` | "Quedan N días" + the dato del día; Fridays and Saturdays: the Horas del Tesoro (TPL.guide) |

sevan and caros are about the shop that is live until 6 PM, so they are built and posted before the reset. Each dato is
used once (the script keeps the order); the last two days say "mañana / hoy es el último día".

**Dec 4-5 (2026-12-02):** Epic's in-game news tile "Final Treasure Hours This Saturday" (in English even in the es-419 feed)
replaces VICE's Dec 5 rows: the final Treasure Hours are Sat Dec 5, 11:20 AM-1:20 PM ET = 10:20 AM-12:20 PM CDMX, ending as the
chapter finale starts (pre-show 12:20, event 1:00 PM CDMX), with Pirate Shop Access x10. Friday's `cuenta` (Dec 4) now announces
them from that tile (`sources/news.json`; STOP if the tile is gone or changed). On Dec 5 `new_pirata.py` stops for every mode: the
hunt's last window closes before the 3:45, 5:15 and 7:30 PM slots, so "¿y si hoy te sale?" / "hoy es el último día" would be said
after it is over. That run posts nothing and says so, unless the owner chooses otherwise (skip, a wrap-up, or an earlier time).

1. Setup (above). D = `TZ=America/Mexico_City date +%F`. After 2026-12-05: post nothing, disable the scheduled task
   "LA TIENDITA BAD · PIRATA" and "LA TIENDITA BAD · PIRATA safety" (update_trigger, enabled false) and tell the owner the
   series is over.
2. getScheduledPosts for D 15:00 to 20:00: skip a mode whose post is already there, matched on the YouTube title, any
   letter case (these posts have no TikTok copy, rule 10): sevan "Se va HOY de la tienda", caros "más caro de la tienda",
   cuenta "Tienda Pirata". If all three are there, stop: log "pirata already posted" and end the run (no source fetch).
3. **Fresh sources** (the checklist refuses sources older than 24 h). Firecrawl's daily MCP credits refresh at about 19:12 UTC
   (1:12 PM CDMX), which is why this run starts at 1:22 PM (owner, 2026-11-18: "make sure you post every needed video"; at
   12:17 the fetch failed every day and the posts hung on a follow-up that a session restart once delayed past two slots).
   If Firecrawl still refuses, post nothing from this run and say so: the PIRATA safety run at 3:07 PM tries again. The
   press sites can't be reached without Firecrawl from here. Re-fetch with Firecrawl (`maxAge: 0`, markdown,
   onlyMainContent) the three articles in the latest `video/auto/pirata-sources-<date>/manifest.json`. Every passage in that
   folder's JSON files must still be on the page word for word (link and bold markup aside). Save them, same file names
   and passages, with today's fetch time, in `video/auto/pirata-sources-D/` plus a manifest. If a passage changed or is
   gone, or a page now says the Pirate Shop was removed or the hunt ended early: post nothing, apply "Facts change" to the
   queued pirate posts, and tell the owner.
4. For each mode: `python3 brands/tiendabad/auto/new_pirata.py video/auto/D-pirata-<mode> <mode> video/auto/pirata-sources-D`,
   then make_short.py build. Look at the review sheet **and** at stills past it (the sheet stops early on a 40 s
   countdown): nothing overlaps, captions stay on one line clear of the gold coin, the top title clears for the closing
   question. review.json, then ship with `--at "D 15:45"` / `"D 17:15"` / `"D 19:30"` and `--sources <folder>/sources`,
   schedule posts.json as in SHOP 6–7, and done.
5. Ledger: one entry per video (format "Tienda Pirata diaria", the topic new_pirata.py printed). Log line, commit
   `brands/tiendabad/video/auto brands/tiendabad/auto`, push, summary.

### PIRATA safety run (daily 3:07 PM, until December 5)

The backstop for the PIRATA run (a missed or failed run, or a fetch Firecrawl refused). Setup, then PIRATA step 2: if all
three posts are scheduled, log "pirata already posted" and stop. Otherwise do steps 3-5 for each missing mode whose post time
is still at least 20 minutes away; skip (and name in the summary) any mode whose slot is closer or past. sevan and caros are
about the shop that ends at 6 PM, so they never post after it. The session runs one turn at a time, so the PIRATA run has
always finished before this one starts; reuse its sources folder for D if it wrote one (it is under 24 h old).

## Facts change: pull outdated posts

If fetch_sources.py reports `news_removed` or `places_removed`, check the next 7 days of posts against the ledger:
a post whose fact is gone goes back to draft with updateScheduledPost (same content, `"draft": true`) and its slot
is refilled.

A map update also changes the labeled map every queued "¿Dónde está?" shows in its wide shot (2026-11-12: Fuerte
Fortuna and Bahía Botín left, Playa de Buggy came in). For each queued one whose place is still on the map: check that
the direction and nearest place it says still hold (new_where.py prints them for the new map), rebuild it in its own
folder (`make_short.py build` takes the fresh `sources/map-labels.png`), review, ship at its time, and swap the new
video into its queued posts with updateScheduledPost (same caption, time and settings, only `media` and
`videoThumbnailUrl` change), then `done`. A place that just arrived is the most timely "¿Dónde está?": it can take
that night's 8:30 PM slot, and the post it replaces goes to draft and moves to the next free evergreen day (update
its date, media and `"draft": false` once its rebuild passes).

## LONG run (Mon, Wed, Sat; posts 3:00 PM)

Mon "La tienda de la semana" (from `shop/archive/`), Wed a map tour or "todos los X del mapa" (map.json), Sat the
week's news and the Tienda Pirata guide while the season runs. 4–10 minutes, 1920x1080, YouTube only
(`make_long.py`, once it is in this folder; until then skip and say so).

**Quiz videos** (2026-12-23): the countdown is one phrase per number ("Cinco…" … "Uno…"), and the question, each
number and the answer carry `"take_end": true` (vo.py). In one long take the voice ran "…uno" into "¡Es …!" and left
3.5–4.7 s, not the five seconds the intro promised. On the build, check that every round leaves at least the time the
script promises (question end → answer start). A recap of many places visits the regions one at a time: 15 rings
on the whole-island view overlap into one red cluster.

**Thumbnail, every long video** (owner, 2026-11-19: "very important for our channels growth and engagement"):
- post.json carries the spec, `thumb` (rule 11). Start from the closest of the five in `video/long/*/post.json`:
  `ytmap` for map videos, `ytskins` with three in-game renders for the shop and the news. Two to four huge words
  that say what the video is, a short tag, the real subject; nothing the video doesn't show.
- `make_long.py ship` renders it, refuses anything but a 1280x720 JPG under 2 MB, and writes `qa/thumb-small.png`
  at the size YouTube's home feed shows it. Look at both: the big words must read in the small one.
- The YouTube post always carries `videoThumbnailUrl`. Never schedule a long video without it: once a video is
  live, Metricool can't change its thumbnail (2026-11-19: "This post is already published and can no longer be
  edited"). If Metricool refuses the thumbnail, get a fresh link and retry once; if it still refuses, schedule
  nothing and tell the owner.
- After scheduling, getScheduledPosts must show a `videoThumbnailUrl` on the YouTube post before `done`.
- YouTube can still refuse the image when the video goes live: the post then reads "published with some warnings:
  Could not upload video thumbnail" (seen on a Short on 2026-11-19). Only YouTube Studio can fix a live video, so the
  first run that sees it on a long video (DAY run step 9 at the latest) sends the owner `out/thumb.jpg` and the
  video's Studio link (`https://studio.youtube.com/video/<id>/edit`) right away.

## If something breaks

- A script fails: read its error, fix the cause if it is in brands/ (a bug, a missing allowlist word for a real
  name), commit the fix, try once more. Never weaken a check to get a post through.
- fortnite-api.com is down: skip what needs it; the next run tries again.
- Metricool rejects a call: retry once if the error is about media; otherwise skip that network and report it.

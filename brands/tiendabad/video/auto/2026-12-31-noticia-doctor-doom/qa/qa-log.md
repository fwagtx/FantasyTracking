# Pre-post check: latienditabad-2026-12-31-noticia-doctor-doom.mp4

Checked 2026-12-31T17:42:38Z · **READY TO POST**

## 1. Facts: PASS
7/7 claims verified against saved official data
- Noticia del juego: «Atuendo Doctor Doom» (cita textual) · PASS · matched in news.json
- Salió en español en el juego (feed es-419) · PASS · matched in manifest.json
- Noticia nueva hoy: el feed del 31 de diciembre (no estaba en el del 30) · PASS · matched in news.json; fetch_sources.py lists the tile under news_added against the Dec 30 feed; it is in no earlier news.json in the repository's history
- Doctor Doom regresó: está otra vez en la tienda de objetos · PASS · matched in news.json
- Hoy hay dos en la tienda: Doom (Capítulo 5, Temporada 4) y Doctor Doom (Avengers: Doomsday) · PASS · matched in shop-doom.json; the generator asserted these are the only two outfits with Doom in their name in the Dec 31 shop
- 1500 pavos cada uno · PASS · matched in shop-doom.json; asserted per outfit: its own shop entry (outfit with its back bling) costs 1500, not discounted
- Se van el 1 de enero a las 6 PM (CDMX) · PASS · matched in shop-doom.json; asserted for every entry of both outfits; 23:59:59 UTC is 5:59 PM CDMX, so they leave at the 6 PM reset

## 2. Spelling and grammar: PASS
37 distinct words checked; code written as BAD in all 2 mentions

## 3. Frames: PASS
No black frames, no frozen stretches over 1.5 s. Contact sheet (1 frame/s) reviewed by eye: contact-sheet.png

## 4. Audio: PASS
Integrated -14.1 LUFS, true peak -2.9 dBTP, no clipping, no silence gaps. All sound is original synthesis (no game rips, no copyrighted music). No voiceover in this cut.

## 5. Specs and safe zones: PASS
1080x1920 h264 60 fps, aac 48000 Hz, 29.4s. Fits TikTok, Reels, Shorts, X, Facebook, Threads. Every on-screen text box sampled 4x/s stays out of the top bar, bottom caption area and button column.

## 6. Disclosure and wording: PASS
#EpicPartner is the last word of the caption and on screen in every sampled frame from 0.0s. No discount, giveaway, endorsement or filler-CTA wording.

## 7. Would a fan stop scrolling? Made by a person?: PASS
Noticia del juego for today's 1:00 PM: the tile 'Atuendo Doctor Doom' is new in the es-419 feed fetched today (17:13 UTC; fetch_sources lists it under news_added, and no earlier news.json in the repository has it), quoted word for word: '¡Nadie se interpondrá en el camino de Doom! El atuendo Doctor Doom regresó a la tienda de objetos.' What it means, from today's shop (sources/shop-doom.json, a verbatim excerpt of every entry with 'Doom' in an item name, fetched 17:11 UTC): two Doom outfits are in the shop, Doom (Introducido en Capítulo 5, Temporada 4) and Doctor Doom (Avengers: Doomsday) (Capítulo 8, Temporada 1); each one's own offer (outfit with its back bling) costs 1500, not discounted; every entry of both leaves 2027-01-01T23:59:59Z = the 6 PM CDMX reset on Jan 1. The generator asserted all of it (it first matched 'Cíclope (Avengers: Doomsday)' through 'Doomsday', so the outfit match is a whole word). The script holds whichever Doom outfit the tile means. First render had four toasts and the fourth ran into the captions, so the 'REGRESÓ' toast was dropped (the quote already says it; the 'O sea' line now plays over the quoted tile), three toasts as in the template. Rebuilt: 29.4 s; review sheet (8 frames) plus 6 stills checked: kicker and tile title with the hook, the quote, the explanation over the tile, each toast landing on its line (hoy hay dos, 1500 pavos, se van 1 de enero 6 PM CDMX), clear of the captions, the code card (no price) and the thanks card to the last frame; #EpicPartner and the logo on every frame. Voice: 'Doom' said 'Dum', 'Avengers: Doomsday' 'Avényers: Dúmsdei' (say.py spellings from Dec 19), numbers spelled out; every join in silence; median 16.2 letters/s, all lines within 20%.

## 8. Owner approval: PASS
Standing approval for autopilot (owner, 2026-10-28): posts when checks 1-7 all PASS.

## Caption
```
Noticia nueva en Fortnite: ¡el atuendo Doctor Doom regresó a la tienda de objetos! 🦹
Hoy hay dos: Doom (Capítulo 5, Temporada 4) y Doctor Doom (Avengers: Doomsday), a 1500 pavos cada uno, hasta el 1 de enero ⏳
¿Cuál te gusta más? 👇
Usa el código BAD en la tienda de objetos 💛
#fortnite #noticiasfortnite #fortniteespañol #EpicPartner
```
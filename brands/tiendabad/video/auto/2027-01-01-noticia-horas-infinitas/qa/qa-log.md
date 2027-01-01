# Pre-post check: latienditabad-2027-01-01-noticia-horas-infinitas.mp4

Checked 2027-01-01T17:34:13Z · **READY TO POST**

## 1. Facts: PASS
9/9 claims verified against saved official data
- Noticia del juego: «Horas infinitas este sábado» (cita textual) · PASS · matched in news.json
- Salió en español en el juego (feed es-419) · PASS · matched in manifest.json
- Noticia nueva hoy: el feed del 1 de enero (no estaba en el del 31 de diciembre) · PASS · matched in news.json; fetch_sources.py lists the tile under news_added against the Dec 31 feed; its title and id are in no earlier news.json in the repository's history
- Las Horas infinitas llegan a Batalla campal y Batalla campal en primera persona este sábado · PASS · matched in news.json
- Sábado 2 de enero · PASS · matched in news.json; the tile is new in the Fri Jan 1, 2027 feed, so 'este sábado' is Sat Jan 2; the English copy says 'this Saturday' too
- De 1 a 3 PM y de 8 a 10 PM, hora de México · PASS · matched in news.json; only the Mexico times are used and the times are left out of the on-screen quote: the tile's Argentina time for the second window ('22:00 a 1:00 AR') is three hours long and doesn't match its own '20:00 a 22:00 MX' (that is 23:00-1:00 AR); the English copy (news-en.json) confirms the Mexico times
- El mismo aviso en inglés: de 2 a 4 PM y de 9 a 11 PM ET (1 a 3 PM y 8 a 10 PM en México) · PASS · matched in news-en.json; ET (UTC-5) is one hour ahead of Mexico City (UTC-6)
- En esos horarios empiezas la partida con tres granadas de choque · PASS · matched in news.json; the English copy: 'Drop in with three Shockwaves'
- Salen más variantes de espíritu congelado en todos los cofres · PASS · matched in news.json; 'tasas de aparición aumentadas' = they turn up more often; the English copy: 'boosted rates of Frozen Sprite variants in all chests'

## 2. Spelling and grammar: PASS
35 distinct words checked; code written as BAD in all 2 mentions

## 3. Frames: PASS
No black frames, no frozen stretches over 1.5 s. Contact sheet (1 frame/s) reviewed by eye: contact-sheet.png

## 4. Audio: PASS
Integrated -14.0 LUFS, true peak -2.9 dBTP, no clipping, no silence gaps. All sound is original synthesis (no game rips, no copyrighted music). No voiceover in this cut.

## 5. Specs and safe zones: PASS
1080x1920 h264 60 fps, aac 48000 Hz, 37.5s. Fits TikTok, Reels, Shorts, X, Facebook, Threads. Every on-screen text box sampled 4x/s stays out of the top bar, bottom caption area and button column.

## 6. Disclosure and wording: PASS
#EpicPartner is the last word of the caption and on screen in every sampled frame from 0.0s. No discount, giveaway, endorsement or filler-CTA wording.

## 7. Would a fan stop scrolling? Made by a person?: PASS
1 PM news short on today's new es-419 tile 'Horas infinitas este sábado' (in Spanish). Review sheet plus full-size frames at the full quote panel, the last toast, the code card and the thanks: frame 1 shows the panel 'NOTICIAS DEL JUEGO / HORAS INFINITAS ESTE SÁBADO' with the hook '¡3 GRANADAS DE CHOQUE!' (rebuilt once: the first hook, '¡HORAS INFINITAS ESTE SÁBADO!', repeated the tile title word for word, on frame 1 and on the designed cover); each quoted part appears on its voice line (the first ends in '…' where the times are left out) and the full panel ends well above the captions; the three toasts (SÁBADO 2 DE ENERO · HORA DE MÉXICO 1 a 3 PM y 8 a 10 PM, EMPIEZAS CON 3 granadas de choque, EN TODOS LOS COFRES más variantes de espíritu congelado) are readable and apart; captions on one line; #EpicPartner on every frame; code card with no price. Facts: only the Mexico times are used and the times stay out of the on-screen quote, because the tile's second Argentina window ('22:00 a 1:00 AR', three hours) doesn't match its own '20:00 a 22:00 MX' (that is 23:00-1:00 AR); the English feed's copy of the tile (saved as sources/news-en.json: 'this Saturday, 2-4 PM ET and 9-11 PM ET') confirms 1-3 PM and 8-10 PM in Mexico. The tile is new in the Fri Jan 1 feed, so 'este sábado' is Jan 2; its title and id are in no earlier feed in the repository. Voice: every boundary in silence, all lines 15.8-17.0 letters/s (median 16.2). 37.5 s.

## 8. Owner approval: PASS
Standing approval for autopilot (owner, 2026-10-28): posts when checks 1-7 all PASS.

## Caption
```
Noticia nueva en Fortnite: Horas infinitas este sábado 2 de enero en Batalla campal y Batalla campal en primera persona, de 1 a 3 PM y de 8 a 10 PM, hora de México ⏰ Empiezas con tres granadas de choque y salen más variantes de espíritu congelado en todos los cofres
¿Vas a jugar el sábado? 👇
Usa el código BAD en la tienda de objetos 💛
#fortnite #noticiasfortnite #fortniteespañol #EpicPartner
```
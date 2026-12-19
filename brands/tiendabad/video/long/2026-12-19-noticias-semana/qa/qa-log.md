# Pre-post check: latienditabad-2026-12-19-noticias-semana.mp4

Checked 2026-12-19T12:31:10Z · **READY TO POST**

## 1. Facts: PASS
29/29 claims verified against saved official data
- La noticia 'Double XP and Infinite Hours' está en el feed en español, en inglés · PASS · matched in news.json
- XP doble en Batalla campal, Batalla campal en primera persona y Recarga, del sábado 8 AM al domingo 8 AM, hora CDMX · PASS · matched in news-en.json; ET (Eastern Time) is UTC-5 in December and Mexico City UTC-6, so 9 AM ET = 8 AM, 2-4 PM ET = 1-3 PM and 9-11 PM ET = 8-10 PM CDMX; the tile was added to the feed on Friday Dec 18, so 'Saturday' is today, Dec 19, and the video goes out at 3 PM, after it started
- Luego, Horas Infinitas en Batalla campal y en primera persona, de 1 a 3 PM y de 8 a 10 PM hora CDMX, con tres ondas de choque y más probabilidad de variantes de espíritus infinitos en todos los cofres · PASS · matched in news-en.json; ET (Eastern Time) is UTC-5 in December and Mexico City UTC-6, so 9 AM ET = 8 AM, 2-4 PM ET = 1-3 PM and 9-11 PM ET = 8-10 PM CDMX; 'Then' is kept as 'Luego': the tile names no day for the Infinite Hours, so the video names none
- Un infinito: ganas una partida, invades otra en curso con el mismo equipamiento, y cada victoria sube tu nivel de infinito · PASS · matched in news.json
- Mjolnir, el martillo de Thor, está desbloqueado y te espera en el continente (la noticia en inglés; en español el texto es '-') · PASS · matched in news-en.json
- Noticia del juego, palabra por palabra: Atuendos de Drake · PASS · matched in news.json
- Drake 1800, The Boy 1500 y Drizzy 1500, hasta el 26 de diciembre · PASS · matched in shop.json
- Lote Drake: 2400 en vez de 3600; Lote The Boy y Drizzy: 2800 en vez de 5300 · PASS · matched in shop.json
- El mapa tiene nieve en el norte y en el sur de la isla · PASS · visual check against map-labels.png: the official labeled map (fetched today, identical to the copy the video shows): snow over the north (Cumbre Comunicada, Aguas Afligidas) and the south (Apartamentos Apetitosos, Cráter Campocorto, Cuestas Campanilla, Burdies); the west coast stays green; last week's map (the Dec 12 video) had none
- Lugar nuevo con nombre: Cabaña de Cascadisparos, en el noreste de la isla, cerca de Aguas Afligidas · PASS · matched in map.json; new_where.py's rule (the '¿Dónde está?' shorts): map px (1107.3, 734.7), northeast of the center of the named places; nearest named place Aguas Afligidas, 188 map px
- Cascadisparos: atuendo del Capítulo 1, Temporada 1, del conjunto Cascanueces · PASS · matched in cosmetics.json
- Cascadisparos está en la sección del Festival de invierno, hoy es su último día (hasta las 6 PM CDMX): 2000 con su mochila; Lote Cascanueces, con Cascabella, 2800 en vez de 5100 · PASS · matched in shop.json; outDate 2026-12-19T23:59:59.999Z = 5:59 PM CDMX (UTC-6), when the shop turns over at 6 PM; Cascapájaro is a backpack
- El mapa tiene 15 lugares con nombre · PASS · matched in map.json; 15 pois with a .POI. id (the Dec 12 and Dec 16 videos counted 14; Cabaña de Cascadisparos is the new one)
- La tienda tiene una sección del Festival de invierno · PASS · matched in shop.json
- Tuff y Rudy llegaron por primera vez esta semana; son del conjunto Escuadrón del Festival de invierno, y sus descripciones dicen así · PASS · matched in cosmetics.json; both shopHistory lists are 2026-12-18, 2026-12-19 only
- Tuff y Rudy: 1200 cada uno; su lote, 1800 en vez de 3400, hasta el 24 de diciembre · PASS · matched in shop.json
- Copito de avenieve, Árbol de Guffidad y Bola de nieve no estaban desde el invierno pasado · PASS · matched in cosmetics.json; last shopHistory date before this week: Copito de avenieve 2025-12-18, Árbol de Guffidad 2025-12-28, Bola de nieve 2026-01-06; back 2026-12-18, 2026-12-18 and 2026-12-19
- Copito de avenieve volvió después de 365 días · PASS · matched in cosmetics.json; Copito de avenieve's shopHistory: ... 2025-12-18, then 2026-12-18; Dec 18, 2025 to Dec 18, 2026 is 365 days
- Copito de avenieve 1200 y Árbol de Guffidad 1200, hasta el 20 de diciembre; Bola de nieve 1500, hasta el 21 · PASS · matched in shop.json
- Pulgoso volvió hoy · PASS · matched in cosmetics.json; Pulgoso's shopHistory: ... 2026-11-27, then 2026-12-19
- Pulgoso 1500 con su mochila; Lote Pandilla gruñona 1800 en vez de 2900, hasta el 21 de diciembre · PASS · matched in shop.json
- Doctor Doom y Cíclope (Avengers: Doomsday) llegaron por primera vez esta semana, en la sección de Marvel; sus descripciones · PASS · matched in cosmetics.json; both shopHistory lists are 2026-12-18, 2026-12-19 only
- Doctor Doom y Cíclope (Avengers: Doomsday): 1500 cada uno, en la sección de Marvel; su lote, 2400 en vez de 4600, hasta el 1 de enero · PASS · matched in shop.json; outDate 2027-01-01T23:59:59.999Z: through Jan 1 (5:59 PM CDMX)
- Dune: Parte tres llegó por primera vez en la tienda de hoy, con su propia sección: Chani (Dune 3) y Paul Atreides (con capa); sus descripciones · PASS · matched in cosmetics.json; both shopHistory lists are 2026-12-19 only
- Chani y Paul Atreides: 1500 cada uno; Lote Dune: Parte tres, 2400 en vez de 4300, hasta el 1 de enero · PASS · matched in shop.json
- Snow Miku volvió hoy después de 157 días; su descripción · PASS · matched in cosmetics.json; Snow Miku's shopHistory: ... 2026-07-15, then 2026-12-19; Jul 15 to Dec 19, 2026 is 157 days
- Snow Miku 1500; su lote, 2200 en vez de 3300, hasta el 23 de diciembre · PASS · matched in shop.json
- MrBeast y MrBeast6000 no estaban en la tienda desde junio de 2024: 918 días; la descripción de MrBeast · PASS · matched in cosmetics.json; both shopHistory lists: ... 2024-06-11, 2024-06-12, then 2026-12-17, 2026-12-18, 2026-12-19; Jun 12, 2024 to Dec 17, 2026 is 918 days
- MrBeast 1200 y MrBeast6000 1500, hasta el 21 de diciembre; Lote MrBeast 1800 en vez de 2800, Lote MrBeast6000 2200 en vez de 3100 · PASS · matched in shop.json

## 2. Spelling and grammar: PASS
129 distinct words checked; code written as BAD in all 3 mentions

## 3. Frames: PASS
No black frames, no frozen stretches over 1.5 s. Contact sheet (1 frame/s) reviewed by eye: contact-sheet.png

## 4. Audio: PASS
Integrated -14.1 LUFS, true peak -1.8 dBTP, no clipping, no silence gaps. All sound is original synthesis (no game rips, no copyrighted music). No voiceover in this cut.

## 5. Specs and safe zones: PASS
1920x1080 h264 30 fps, aac 48000 Hz, 278.7s. Long YouTube video; every on-screen text box sampled 4x/s stays inside the title-safe area.

## 6. Disclosure and wording: PASS
#EpicPartner is the last word of the caption and on screen in every sampled frame from 0.0s. No discount, giveaway, endorsement or filler-CTA wording.

## 7. Would a fan stop scrolling? Made by a person?: PASS
Saturday week's-news video (19 dic), 4:39, 1920x1080 30 fps, 6 chapters (the 6 s mid-roll code card gives way, under 12 s), 45 segments, 56 voice phrases. Checked one frame of every segment, taken from the final mp4 itself (the 12-frame review sheet plus sheets of 12 at each segment start and at the end of every quote, map and items segment), on both renders, and the cabin pin full size. First render: two stat labels wrapped badly ('BATALLA CAMPAL · PRIMERA PERSONA ·' / 'RECARGA', and 'COFRES' alone on a line), one too ('LOTE AVENGERS: DOOMSDAY, EN VEZ DE' / '4600'), the quote title 'ESCUADRÓN DEL FESTIVAL DE / INVIERNO', the Marvel card names (full item names) shrank to unreadable, the Pulgoso card showed 1500 while the voice gave only the lote's 1800, and two descriptions sat on screen as unquoted stat labels; fixed (labels of 36 characters or less, quote title 'Tuff y Rudy', card names Doctor Doom, Cíclope, Chani, Paul Atreides, the voice now gives Pulgoso's 1500 with his backpack and the lote, Snow Miku's and MrBeast's descriptions as quotes, and a 1200 · 1500 stat for MrBeast's prices), re-rendered and every changed segment re-checked; voice speed even across all 56 phrases (19-25 characters per second) on both. On screen matches the voice and the sources: Double XP and Infinite Hours quoted in English (in English in the es-419 feed too) with 9 AM ET = 8 AM, 2-4 PM ET = 1-3 PM and 9-11 PM ET = 8-10 PM CDMX, 'Then' kept as 'Luego' with no day named; the infinito recap and Mjolnir from the feed; Atuendos de Drake word for word, Drake 1800, The Boy and Drizzy 1500, lotes 2400/3600 and 2800/5300 until Dec 26; the map with snow in the north and south, Cabaña de Cascadisparos northeast near Aguas Afligidas (pin on the official spot), 15 named places; Cascadisparos (Chapter 1 Season 1) on his last day until 6 PM CDMX, 2000 with his backpack, Lote Cascanueces 2800/5100; the shop with the game's own descriptions: Tuff and Rudy new this week, 1200 each, lote 1800/3400 until Dec 24; Copito de avenieve 365 days, Árbol de Guffidad and Bola de nieve back from last winter; Pulgoso 1500, Lote Pandilla gruñona 1800/2900; Doctor Doom and Cíclope (Avengers: Doomsday) new in Marvel, 1500 each, lote 2400/4600 until Jan 1; Dune: Parte tres new today, Chani and Paul Atreides 1500 each, lote 2400/4300 until Jan 1; Snow Miku after 157 days, 1500, lote 2200/3300 until Dec 23; MrBeast and MrBeast6000 after 918 days, 1200 and 1500, lotes 1800/2800 and 2200/3100 until Dec 21. #EpicPartner shows in every frame and on both code cards; the code is never next to a price; no banned wording. New voice names in say.py, checked with the phonemizer: MrBeast, MrBeast6000, Doctor Doom, Avengers: Doomsday, Paul Atreides, Dune, Tuff, Mjolnir, Hokkaido.

## 8. Owner approval: PASS
Standing approval for autopilot (owner, 2026-10-28): posts when checks 1-7 all PASS.

## Caption
```
Las noticias de Fortnite de la semana ⚡ XP doble este fin de semana y las Horas Infinitas (hora CDMX), los atuendos de Drake, el mapa con nieve y la Cabaña de Cascadisparos, y la tienda: el Festival de invierno, Doctor Doom, Dune, Snow Miku y MrBeast.
¿Qué te gustó más? 👇
Usa el código BAD en la tienda de objetos 💛
#Fortnite #NoticiasFortnite #FortniteEspañol #EpicPartner
```
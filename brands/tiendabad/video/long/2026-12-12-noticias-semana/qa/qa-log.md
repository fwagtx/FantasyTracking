# Pre-post check: latienditabad-2026-12-12-noticias-semana.mp4

Checked 2026-12-12T12:50:46Z · **READY TO POST**

## 1. Facts: PASS
28/28 claims verified against saved official data
- Noticia del juego, palabra por palabra: Una nueva era comienza ahora · PASS · matched in news.json
- Hay un continente desconocido por explorar y un modo por tiempo limitado: Batalla campal en primera persona · PASS · matched in news.json
- Noticia del juego, palabra por palabra: Gana para convertirte en un infinito · PASS · matched in news.json
- Una victoria te convierte en infinito; invades una partida en curso con el mismo equipamiento y un poco más de escudo; cada victoria sube tu nivel de infinito; tu racha sigue donde la dejaste · PASS · matched in news.json; 'un poco más de escudo' says 'escudos ligeramente aumentados'
- La noticia de las Horas Infinitas está en inglés en el feed en español; el video la muestra en inglés y la voz la traduce · PASS · matched in news.json
- Horas Infinitas hoy, sábado 12 de diciembre: de 1 a 3 PM y de 8 a 10 PM, hora de la Ciudad de México · PASS · matched in news.json; the tile is in today's feed and today is Saturday, December 12, 2026 ('this Saturday'); ET is UTC-5 and Mexico City UTC-6 in December (no daylight saving in either), so 2-4 PM ET = 1-3 PM CDMX and 9-11 PM ET = 8-10 PM CDMX. The video posts at 3:00 PM CDMX, when the first round has just ended, so the voice says it 'fue' 1-3 PM and the second is tonight 8-10 PM
- Caza infinitos; variantes de espíritus que vuelven de la bóveda en Batalla campal y en Batalla campal en primera persona; subfusil Infinite Stampede; progreso doble de infinito · PASS · matched in news.json; translation: Sprite = espíritu (es-419), unvaulted = que vuelven de la bóveda, SMG = subfusil, First Person Battle Royale = Batalla campal en primera persona (the es-419 name in 'Una nueva era comienza ahora')
- Noticia del juego, palabra por palabra: Botín digno de un héroe (Rompetormentas de Thor, cartas de Gambito, visor de Cíclope) · PASS · matched in news.json
- Hay otra noticia de Thor que en el feed en español todavía no tiene texto · PASS · matched in news.json; the es-419 tile with title, tab title and body '-' uses the same image (7b068a8e…) and tile image (cd28484e…) as 'The Hammer Is Down' in the English feed, third in both feeds
- En inglés: The Hammer Is Down. ¡Empuña el poder de Thor! Mjolnir está desbloqueado y te espera en el continente. Encuéntralo para traer el trueno. · PASS · matched in news-en.json; translated by the voice; 'el martillo de Thor' is the tile's own 'The Hammer' + 'the power of Thor! Mjolnir'
- Gambito volvió a la tienda (sección Marvel) y se queda hasta el 14 de diciembre, 1500 pavos · PASS · matched in shop.json; outDate 2026-12-14T23:59:59.999Z is the 6 PM CDMX reset of Dec 14
- Gambito no estaba en la tienda desde el 10 de agosto de 2026 (volvió el 11 de diciembre) · PASS · matched in cosmetics.json; Gambito's shopHistory ends ... 2026-08-09, 2026-08-10, then 2026-12-11, 2026-12-12
- El mapa tiene 14 lugares con nombre; Cumbre Comunicada es el del norte y Cuestas Campanilla el del sur · PASS · matched in map.json; the 14 Athena.Location.POI.Generic entries; by map y, Cumbre Comunicada (y -113174) is the northernmost and Cuestas Campanilla (y 85169) the southernmost
- Seis lugares se llaman Bóveda infinita y ocho Ruinas infinitas · PASS · matched in map.json
- Las bóvedas infinitas están cerca de Arrecife arruinado, Campos Calcinados, Cuestas Campanilla, Cráter Campocorto, Mirador Mural y Cumbre Comunicada · PASS · matched in map.json; nearest named place to each vault by map coordinates (new_where.py's rule): 24 -> Mirador Mural; 25 -> Cráter Campocorto; 27 -> Campos Calcinados; 26 -> Cuestas Campanilla; 23 -> Cumbre Comunicada; 28 -> Arrecife arruinado
- Sección de Marvel hasta el 14 de diciembre: Gambito, Shang-Chi y Kate Bishop por 1500 cada uno; Capitán América - Sam Wilson por 2000 · PASS · matched in shop.json; each offer's outfit with its own extras at that price; the four offers are in the 'Marvel' section, in since 2026-12-11
- Shang-Chi no estaba en la tienda desde octubre de 2024: 785 días · PASS · matched in cosmetics.json; Shang-Chi's shopHistory: ... 2024-10-16, 2024-10-17, then 2026-12-11, 2026-12-12; Oct 17, 2024 to Dec 11, 2026 is 785 days
- Volvieron cuatro atuendos de Marvel: Kate Bishop (desde abril de 2026), Capitán América - Sam Wilson (desde julio), Gambito y Shang-Chi · PASS · matched in cosmetics.json; every one of the four has an earlier shopHistory date before its 2026-12-11 return
- Lote Shang-Chi: 1800 pavos en vez de 2300 · PASS · matched in shop.json
- Kate Bishop no estaba desde abril (2026), Capitán América - Sam Wilson desde julio y Gambito desde agosto · PASS · matched in cosmetics.json; last shopHistory date before the 2026-12-11 return: Kate Bishop 2026-04-16, Capitán América - Sam Wilson (MCU) 2026-07-06, Gambito 2026-08-10
- Post Malone llegó por primera vez esta semana y sigue hasta el 27 de diciembre; su atuendo cuesta 1800 · PASS · matched in shop.json; cosmetics.json: Character_HotRanchPit's shopHistory is only 2026-12-11 and 2026-12-12 ('Introducido en Capítulo 8, Temporada 1.')
- Post Malone y Young Stoney: en la tienda solo desde el 11 de diciembre · PASS · matched in cosmetics.json; both shopHistory lists are 2026-12-11, 2026-12-12 only
- Lote Post Malone (Post Malone y Young Stoney): 3200 en vez de 6200 · PASS · matched in shop.json
- Hoy volvieron las Tortugas Ninja (Leonardo, Miguel Ángel, Donatello y Rafael) después de 376 días · PASS · matched in cosmetics.json; each turtle's shopHistory ends 2025-11-29, 2025-11-30, 2025-12-01, then 2026-12-12; Dec 1, 2025 to Dec 12, 2026 is 376 days
- Lote Tortugas Ninja: 3400 en vez de 6400, nuevo en la tienda de hoy, hasta el 16 de diciembre · PASS · matched in shop.json; inDate 2026-12-12 (today's shop); outDate 2026-12-16T23:59:59.999Z is the 6 PM CDMX reset of Dec 16
- Sus adversarios (Androide de Krang, Bebop y Rocksteady) volvieron después de 447 días · PASS · matched in cosmetics.json; each one's shopHistory ends 2025-09-19, 2025-09-20, 2025-09-21, then 2026-12-12; Sep 21, 2025 to Dec 12, 2026 is 447 days
- Lote Adversarios de las tortugas: 3200 en vez de 8900 (ahorras 5700), hasta el 16 de diciembre · PASS · matched in shop.json; 8900 - 3200 = 5700
- Por separado: Androide de Krang 1600, Bebop 1200 y Rocksteady 1200 · PASS · matched in shop.json; the three single-outfit offers in the 'Tortugas Ninja' section, in today's shop until Dec 16

## 2. Spelling and grammar: PASS
138 distinct words checked; code written as BAD in all 3 mentions

## 3. Frames: PASS
No black frames, no frozen stretches over 1.5 s. Contact sheet (1 frame/s) reviewed by eye: contact-sheet.png

## 4. Audio: PASS
Integrated -14.1 LUFS, true peak -1.5 dBTP, no clipping, no silence gaps. All sound is original synthesis (no game rips, no copyrighted music). No voiceover in this cut.

## 5. Specs and safe zones: PASS
1920x1080 h264 30 fps, aac 48000 Hz, 252.8s. Long YouTube video; every on-screen text box sampled 4x/s stays inside the title-safe area.

## 6. Disclosure and wording: PASS
#EpicPartner is the last word of the caption and on screen in every sampled frame from 0.0s. No discount, giveaway, endorsement or filler-CTA wording.

## 7. Would a fan stop scrolling? Made by a person?: PASS
Saturday week's-news video (12 dic), 4:13, 1920x1080 30 fps, 8 chapters, 40 segments, 55 voice phrases. Checked one frame of every segment, taken from the final mp4 itself (sheets of 10), on all three renders. First render: labels and titles that left a word alone on a line, '9-11 PM ET' breaking at the hyphen, the last ruin pins appearing after the voice named them, and the closing card's second line being only 'MÁS?': fixed with no-break spaces, a word joiner after the hyphens, pins timed to the voice words, and new title lines; re-rendered and every segment re-checked. Second render: one label ended its first line with a bullet ('BATALLA CAMPAL · / POR TIEMPO LIMITADO'); the bullet was removed so it reads as one phrase; third render re-checked (voice timings identical, only that label changed). On screen matches the voice and the sources: Una nueva era comienza ahora (continente desconocido, infinitos, Batalla campal en primera persona por tiempo limitado), Gana para convertirte en un infinito (gana, invade, sube de nivel, tu racha sigue), Infinite Hours This Saturday quoted in English with 2-4 PM ET and 9-11 PM ET = 1-3 PM (already over at 3 PM, so the voice says 'fue') and 8-10 PM CDMX tonight, double Infinite progress, Sprite variants = espíritus, Botín digno de un héroe (Rompetormentas de Thor, cartas de Gambito, visor de Cíclope), The Hammer Is Down quoted in English (the es-419 tile is '-', same images), map: 14 named places, Cumbre Comunicada north and Cuestas Campanilla south, 6 Bóveda infinita pins at their nearest named places and 8 Ruinas infinitas pins, all inside the map and timed to the voice; shop: Marvel until 14 dic (Gambito, Shang-Chi, Kate Bishop 1500, Sam Wilson 2000; Shang-Chi back after 785 days, lote 1800 vs 2300; Kate Bishop, Sam Wilson and Gambito away since April, July and August), Post Malone 1800 and Young Stoney until 27 dic (lote 3200 vs 6200), Tortugas Ninja back after 376 days (lote 3400 vs 6400), adversaries after 447 days (Krang 1600, Bebop 1200, Rocksteady 1200; lote 3200 vs 8900, saves 5700, until 16 dic). 28 claims match the sources (pre-checked with the same matching as the QA facts check). #EpicPartner on screen in every frame; code BAD cards say Tienda de objetos -> Apoya a un creador, never next to a price, never 'free' or a discount. Subtitles one line each, inside title-safe. Voice: ef_dora es-419; names respelled and phoneme-checked (Márvel, Post Malón, Tortugas Nínlla, Ínfinit Stampíd, Miólnir, Kéit Bíchop, Sam Wílson, Yang Stóuni, Bíbop, Rócstedi, Donatelo).

## 8. Owner approval: PASS
Standing approval for autopilot (owner, 2026-10-28): posts when checks 1-7 all PASS.

## Caption
```
Las noticias de Fortnite de la semana ⚡ La nueva era, los infinitos, las Horas Infinitas de hoy (hora CDMX), las armas de Marvel y Mjolnir, lo infinito del mapa y la tienda: Marvel, Post Malone y las Tortugas Ninja.
¿Qué te gustó más? 👇
Usa el código BAD en la tienda de objetos 💛
#Fortnite #NoticiasFortnite #FortniteEspañol #EpicPartner
```
# Pre-post check: latienditabad-2026-12-02-mapa-en-ingles.mp4

Checked 2026-12-02T12:42:14Z · **READY TO POST**

## 1. Facts: PASS
37/37 claims verified against saved official data
- 16 lugares en el mapa: 11 con nombre y 5 puntos de referencia · PASS · matched in map.json; 11 ids Athena.Location.POI.Generic.* (named places) and 5 ids Athena.Location.UnNamedPOI.Landmark.* (landmarks)
- Se llaman igual en inglés y en español: Arlong Park, Loguetown, The $.$. Rocky, Baratie, Henry · PASS · matched in map_en.json; the same ids carry the same names in map.json (es-419): "id": "Athena.Location.POI.Generic.01", "name": "Arlong Park"; "id": "Athena.Location.POI.Generic.08", "name": "Loguetown"; "id": "Athena.Location.POI.Generic.02", "name": "The $.$. Rocky"; "id": "Athena.Location.UnNamedPOI.Landmark.05", "name": "Baratie"; "id": "Athena.Location.UnNamedPOI.Landmark.03", "name": "Henry"
- Resort Relajado se llama Rubber Resort en inglés · PASS · matched in map_en.json; same id in map.json (es-419): "id": "Athena.Location.POI.Generic.10", "name": "Resort Relajado"
- El cofre se llama The Chest en inglés · PASS · matched in map_en.json; same id in map.json (es-419): "id": "Athena.Location.POI.Generic.13", "name": "El cofre"
- Playa de Buggy se llama Buggy's Beachhead en inglés · PASS · matched in map_en.json; same id in map.json (es-419): "id": "Athena.Location.POI.Generic.09", "name": "Playa de Buggy"
- Caverna Condenada se llama Cursed Cavern en inglés · PASS · matched in map_en.json; same id in map.json (es-419): "id": "Athena.Location.POI.Generic.04", "name": "Caverna Condenada"
- La calavera salada se llama The Salty Skull en inglés · PASS · matched in map_en.json; same id in map.json (es-419): "id": "Athena.Location.UnNamedPOI.Landmark.04", "name": "La calavera salada"
- Bahía Bulliciosa se llama Busy Bay en inglés · PASS · matched in map_en.json; same id in map.json (es-419): "id": "Athena.Location.POI.Generic.03", "name": "Bahía Bulliciosa"
- Puerto Pirata se llama Plunder Port en inglés · PASS · matched in map_en.json; same id in map.json (es-419): "id": "Athena.Location.POI.Generic.11", "name": "Puerto Pirata"
- Bosque de mandarinas de Nami se llama Nami's Tangerine Grove en inglés · PASS · matched in map_en.json; same id in map.json (es-419): "id": "Athena.Location.UnNamedPOI.Landmark.07", "name": "Bosque de mandarinas de Nami"
- Villa Molino se llama Windmill Village en inglés · PASS · matched in map_en.json; same id in map.json (es-419): "id": "Athena.Location.POI.Generic.05", "name": "Villa Molino"
- Campo de batalla del gigante se llama Giant's Battlefield en inglés · PASS · matched in map_en.json; same id in map.json (es-419): "id": "Athena.Location.UnNamedPOI.Landmark.01", "name": "Campo de batalla del gigante"
- Frontera Farol se llama Lantern Landing en inglés · PASS · matched in map_en.json; same id in map.json (es-419): "id": "Athena.Location.POI.Generic.07", "name": "Frontera Farol"
- Resort Relajado en el mapa: en el norte de la isla · PASS · matched in map.json; map pixels 818, 718 (px() of new_where.py); direction from the centre of the 11 named places, as the '¿Dónde está?' shorts
- El cofre en el mapa: en el noroeste de la isla · PASS · matched in map.json; map pixels 762, 875 (px() of new_where.py); direction from the centre of the 11 named places, as the '¿Dónde está?' shorts
- Playa de Buggy en el mapa: en el norte de la isla · PASS · matched in map.json; map pixels 1031, 851 (px() of new_where.py); direction from the centre of the 11 named places, as the '¿Dónde está?' shorts
- Caverna Condenada en el mapa: en el este de la isla · PASS · matched in map.json; map pixels 1184, 1148 (px() of new_where.py); direction from the centre of the 11 named places, as the '¿Dónde está?' shorts
- La calavera salada en el mapa: en el este de la isla · PASS · matched in map.json; map pixels 1206, 1224 (px() of new_where.py); direction from the centre of the 11 named places, as the '¿Dónde está?' shorts
- Bahía Bulliciosa en el mapa: en el sureste de la isla · PASS · matched in map.json; map pixels 1388, 1482 (px() of new_where.py); direction from the centre of the 11 named places, as the '¿Dónde está?' shorts
- Puerto Pirata en el mapa: en el sur de la isla · PASS · matched in map.json; map pixels 1150, 1606 (px() of new_where.py); direction from the centre of the 11 named places, as the '¿Dónde está?' shorts
- Bosque de mandarinas de Nami en el mapa: en el suroeste de la isla · PASS · matched in map.json; map pixels 710, 1561 (px() of new_where.py); direction from the centre of the 11 named places, as the '¿Dónde está?' shorts
- Villa Molino en el mapa: en el suroeste de la isla · PASS · matched in map.json; map pixels 754, 1438 (px() of new_where.py); direction from the centre of the 11 named places, as the '¿Dónde está?' shorts
- Campo de batalla del gigante en el mapa: cerca del centro de la isla · PASS · matched in map.json; map pixels 953, 1243 (px() of new_where.py); direction from the centre of the 11 named places, as the '¿Dónde está?' shorts
- Frontera Farol en el mapa: cerca del centro de la isla · PASS · matched in map.json; map pixels 899, 1050 (px() of new_where.py); direction from the centre of the 11 named places, as the '¿Dónde está?' shorts
- Son los nombres oficiales, los que salen en el juego en inglés · PASS · matched in map_en.json; fortnite-api.com /v1/map?language=en, the mirror of Epic's own map data (the same source as every map video), fetched today
- Noticia del juego: Frutas del diablo por toda la isla ('Come la fruta Goma Goma para estirar tus habilidades como Luffy') · PASS · matched in news.json
- La guía de VGC sobre la Tienda Pirata (en inglés): algunos jugadores se van directo a Lantern Landing al empezar, porque hay muchos cofres en poco espacio · PASS · matched in vgc-guide.json
- Lantern Landing es Frontera Farol · PASS · matched in map_en.json; same id in map.json (es-419): "id": "Athena.Location.POI.Generic.07", "name": "Frontera Farol"
- Pero muchos otros jugadores van para allá: más fácil que te eliminen rápido · PASS · matched in vgc-guide.json
- Hoy, en las noticias del juego en español, hay un aviso en inglés: Final Treasure Hours This Saturday · PASS · matched in news.json; news.json is the es-419 feed (https://fortnite-api.com/v2/news/br?language=es-419) and this tile's title and body are in English there
- Este sábado, de 11:20 a 1:20 hora del este (ET), terminando con el final del capítulo: Tienda Pirata ×10 y skins doradas ×20 · PASS · matched in news.json
- En hora de México: sábado 5 de diciembre, de 10:20 AM a 12:20 PM · PASS · matched in news.json; the tile is live on Wed 2026-12-02 (feed date 2026-12-02T02:59:10Z), so 'this Saturday' is Dec 5; ET in December is UTC-5 and Mexico City UTC-6, so 11:20 AM - 1:20 PM ET is 10:20 AM - 12:20 PM CDMX; the Spanish tile 'Sábado 5/12: Evento de final de capítulo' in the same feed has the finale's pre-show at 12:20 PM CDMX, where these Treasure Hours end
- Dónde están los cinco que se llaman igual: Arlong Park (oeste), Loguetown (sur), The $.$. Rocky (este), Baratie y Henry (sureste) · PASS · matched in map.json; Arlong Park: en el oeste de la isla (635, 1123); Loguetown: en el sur de la isla (989, 1382); The $.$. Rocky: en el este de la isla (1416, 1217); Baratie: en el sureste de la isla (1411, 1477); Henry: en el sureste de la isla (1203, 1500)
- Últimas Horas del Tesoro: vehículos dorados ×10 · PASS · matched in news.json
- El final del capítulo arranca con una aventura preliminar a las 12:20 (hora de México), justo cuando terminan las Horas del Tesoro · PASS · matched in news.json; 1:20 PM ET (end of the Treasure Hours) is 12:20 PM CDMX
- Noticia del juego: Únete al evento de final Sin tiempo antes de que empiece a las 13:00 MX y 16:00 AR para recibir 1 de los 5 atuendos de capitanes dorados que todavía no hayas obtenido. · PASS · matched in news.json
- Son las últimas Horas del Tesoro; la búsqueda termina el 5 de diciembre · PASS · matched in vgc-guide.json; 'the final Treasure Hours' (news.json, tile 13fc7470343d3ab0cfc99a28af2867ae)

## 2. Spelling and grammar: PASS
203 distinct words checked; code written as BAD in all 3 mentions

## 3. Frames: PASS
No black frames, no frozen stretches over 1.5 s. Contact sheet (1 frame/s) reviewed by eye: contact-sheet.png

## 4. Audio: PASS
Integrated -14.2 LUFS, true peak -2.1 dBTP, no clipping, no silence gaps. All sound is original synthesis (no game rips, no copyrighted music). No voiceover in this cut.

## 5. Specs and safe zones: PASS
1920x1080 h264 30 fps, aac 48000 Hz, 258.7s. Long YouTube video; every on-screen text box sampled 4x/s stays inside the title-safe area.

## 6. Disclosure and wording: PASS
#EpicPartner is the last word of the caption and on screen in every sampled frame from 0.0s. No discount, giveaway, endorsement or filler-CTA wording.

## 7. Would a fan stop scrolling? Made by a person?: PASS
4:19, 1920x1080, 11 chapters. One frame of all 64 segments checked (review sheet plus 52 frames), then the fixed ones again after the last build. Intro (El mapa en inglés; 16 lugares: 11 con nombre y 5 puntos de referencia); the five same-name places on one map with all five labels clear of each other, the pins and the name card; the 11 others as a loop round the island (norte, este, sur, suroeste, centro), each a map with its pin, the English name on the map and the Spanish name on the card, then a stat with the English name and what it means (word = meaning pairs no longer split across lines); the Goma Goma news quote verbatim; the VGC Lantern Landing tip (English guide, paraphrased in Spanish, no fake quote marks); Epic's tile 'Final Treasure Hours This Saturday' quoted verbatim in English (it is in English in the es-419 feed) and translated: Sat Dec 5, 10:20 AM-12:20 PM CDMX, Tienda Pirata x10, gold outfits x20, gold vehicles x10; Epic's Spanish finale tile quoted verbatim (pre-show 12:20, Sin tiempo at 13:00 MX); a quiz of all 11 names with their pronunciation; code card mid-roll and at the end; #EpicPartner in every frame. Voice: every English name respelled for Kokoro es-419 and checked with phon.py (whole words only, so 'caverna' stays Spanish; 'Tánllerin' so tangerine is not read with ñ). 37 claims, all matching their sources. The first render (3:19) was under 4 minutes; the second added the quiz, the finale and the same-name locations; a third fixed split label pairs, a 1.4 s map flash and short quiz answers.

## 8. Owner approval: PASS
Standing approval for autopilot (owner, 2026-10-28): posts when checks 1-7 all PASS.

## Caption
```
El mapa de Fortnite en inglés 🗺️ Los 16 lugares con su nombre oficial en inglés: dónde está cada uno, qué significa y cómo se dice (Frontera Farol = Lantern Landing, Puerto Pirata = Plunder Port, Resort Relajado = Rubber Resort…), y el aviso en inglés de las últimas Horas del Tesoro.
¿Cuántos te sabías? 👇
Usa el código BAD en la tienda de objetos 💛
#Fortnite #MapaFortnite #FortniteEspañol #EpicPartner
```
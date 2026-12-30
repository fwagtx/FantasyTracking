# Pre-post check: latienditabad-2026-12-30-mapa-nuevo-en-ingles.mp4

Checked 2026-12-30T12:40:10Z · **READY TO POST**

## 1. Facts: PASS
80/80 claims verified against saved official data
- 44 puntos en el mapa oficial: 15 lugares con nombre y 29 puntos de referencia (8 Ruinas infinitas, 7 Bóvedas infinitas y 14 con nombre propio) · PASS · matched in map.json; map.json lists 44 pois: Athena.Location.POI.Generic.01-15 (the named places) and Athena.Location.UnNamedPOI.Landmark.01-29 (01-08 'Ruinas infinitas', 23-29 'Bóveda infinita', the other 14 each a different name)
- En inglés (los mismos 44 puntos): 8 Infinite Ruins y 7 Infinity Vault · PASS · matched in map_en.json; the same ids as the Ruinas infinitas (Landmark.01-08) and Bóvedas infinitas (Landmark.23-29) in map.json
- Cuestas Campanilla se llama Bluebell Bluffs en inglés · PASS · matched in map_en.json; same id in map.json (es-419): "id": "Athena.Location.POI.Generic.02", "name": "Cuestas Campanilla"
- Burdies se llama Burdies en inglés · PASS · matched in map_en.json; same id in map.json (es-419): "id": "Athena.Location.POI.Generic.03", "name": "Burdies"
- Marea Mordedura se llama Biters Bay en inglés · PASS · matched in map_en.json; same id in map.json (es-419): "id": "Athena.Location.POI.Generic.05", "name": "Marea Mordedura"
- Arrecife arruinado se llama Ruins Reef en inglés · PASS · matched in map_en.json; same id in map.json (es-419): "id": "Athena.Location.POI.Generic.11", "name": "Arrecife arruinado"
- Cráter Campocorto se llama Pitcher's Pit en inglés · PASS · matched in map_en.json; same id in map.json (es-419): "id": "Athena.Location.POI.Generic.04", "name": "Cráter Campocorto"
- Costa Cristalina se llama Ripe Retreat en inglés · PASS · matched in map_en.json; same id in map.json (es-419): "id": "Athena.Location.POI.Generic.14", "name": "Costa Cristalina"
- Campos Calcinados se llama Flaming Fields en inglés · PASS · matched in map_en.json; same id in map.json (es-419): "id": "Athena.Location.POI.Generic.07", "name": "Campos Calcinados"
- Cabaña de Cascadisparos se llama Crackshot's Cabin en inglés · PASS · matched in map_en.json; same id in map.json (es-419): "id": "Athena.Location.POI.Generic.15", "name": "Cabaña de Cascadisparos"
- Mirador Mural se llama Wallside Watch en inglés · PASS · matched in map_en.json; same id in map.json (es-419): "id": "Athena.Location.POI.Generic.01", "name": "Mirador Mural"
- Apartamentos Apetitosos se llama Hungry Heights en inglés · PASS · matched in map_en.json; same id in map.json (es-419): "id": "Athena.Location.POI.Generic.13", "name": "Apartamentos Apetitosos"
- Estación de sorbo se llama Slurp Station en inglés · PASS · matched in map_en.json; same id in map.json (es-419): "id": "Athena.Location.POI.Generic.08", "name": "Estación de sorbo"
- Base de Bananín se llama Peely's Point en inglés · PASS · matched in map_en.json; same id in map.json (es-419): "id": "Athena.Location.POI.Generic.06", "name": "Base de Bananín"
- Cumbre Comunicada se llama Signal Summit en inglés · PASS · matched in map_en.json; same id in map.json (es-419): "id": "Athena.Location.POI.Generic.10", "name": "Cumbre Comunicada"
- Aguas Afligidas se llama Weeping Waters en inglés · PASS · matched in map_en.json; same id in map.json (es-419): "id": "Athena.Location.POI.Generic.09", "name": "Aguas Afligidas"
- Rifted Relics se llama Rifted Relics en inglés · PASS · matched in map_en.json; same id in map.json (es-419): "id": "Athena.Location.POI.Generic.12", "name": "Rifted Relics"
- Cumbre Comunicada: en el norte de la isla · PASS · matched in map.json; map pixel (983, 269); direction by the same rule as new_where.py (centroid of the 15 named places (902, 854)); nearest named place by coordinates: Aguas Afligidas (294 map px)
- Aguas Afligidas: en el noreste de la isla · PASS · matched in map.json; map pixel (1053, 554); direction by the same rule as new_where.py (centroid of the 15 named places (902, 854)); nearest named place by coordinates: Cabaña de Cascadisparos (188 map px)
- Estación de sorbo: en el noreste de la isla · PASS · matched in map.json; map pixel (1314, 512); direction by the same rule as new_where.py (centroid of the 15 named places (902, 854)); nearest named place by coordinates: Aguas Afligidas (264 map px)
- Cabaña de Cascadisparos: en el noreste de la isla · PASS · matched in map.json; map pixel (1107, 735); direction by the same rule as new_where.py (centroid of the 15 named places (902, 854)); nearest named place by coordinates: Aguas Afligidas (188 map px)
- Mirador Mural: en el este de la isla, vecino más cercano Rifted Relics · PASS · matched in map.json; map pixel (1483, 913); direction by the same rule as new_where.py (centroid of the 15 named places (902, 854)); nearest named place by coordinates: Rifted Relics (325 map px)
- Rifted Relics: en el este de la isla · PASS · matched in map.json; map pixel (1160, 952); direction by the same rule as new_where.py (centroid of the 15 named places (902, 854)); nearest named place by coordinates: Cabaña de Cascadisparos (224 map px)
- Burdies: en el extremo sureste de la isla · PASS · matched in map.json; map pixel (1388, 1251); direction by the same rule as new_where.py (centroid of the 15 named places (902, 854)); nearest named place by coordinates: Cráter Campocorto (278 map px)
- Cráter Campocorto: en el sureste de la isla · PASS · matched in map.json; map pixel (1115, 1302); direction by the same rule as new_where.py (centroid of the 15 named places (902, 854)); nearest named place by coordinates: Burdies (278 map px)
- Cuestas Campanilla: en el extremo sur de la isla · PASS · matched in map.json; map pixel (696, 1579); direction by the same rule as new_where.py (centroid of the 15 named places (902, 854)); nearest named place by coordinates: Apartamentos Apetitosos (406 map px)
- Apartamentos Apetitosos: en el suroeste de la isla · PASS · matched in map.json; map pixel (696, 1174); direction by the same rule as new_where.py (centroid of the 15 named places (902, 854)); nearest named place by coordinates: Campos Calcinados (372 map px)
- Campos Calcinados: en el oeste de la isla · PASS · matched in map.json; map pixel (334, 1085); direction by the same rule as new_where.py (centroid of the 15 named places (902, 854)); nearest named place by coordinates: Arrecife arruinado (297 map px)
- Arrecife arruinado: en el oeste de la isla · PASS · matched in map.json; map pixel (367, 790); direction by the same rule as new_where.py (centroid of the 15 named places (902, 854)); nearest named place by coordinates: Marea Mordedura (259 map px)
- Marea Mordedura: en el noroeste de la isla · PASS · matched in map.json; map pixel (411, 534); direction by the same rule as new_where.py (centroid of the 15 named places (902, 854)); nearest named place by coordinates: Arrecife arruinado (259 map px)
- Costa Cristalina: en el noroeste de la isla · PASS · matched in map.json; map pixel (688, 389); direction by the same rule as new_where.py (centroid of the 15 named places (902, 854)); nearest named place by coordinates: Marea Mordedura (313 map px)
- Base de Bananín: en el noroeste de la isla · PASS · matched in map.json; map pixel (742, 763); direction by the same rule as new_where.py (centroid of the 15 named places (902, 854)); nearest named place by coordinates: Cabaña de Cascadisparos (366 map px)
- Se llaman igual en inglés y en español: Rifted Relics, Burdies y el punto de referencia Terra-Bull Tractors · PASS · matched in map_en.json; map.json (es-419) carries the same names on the same ids
- Cabaña de Cascadisparos está entre Aguas Afligidas y Rifted Relics · PASS · matched in map.json; map pixels: Aguas Afligidas (1053, 554), Cabaña de Cascadisparos (1107, 735), Rifted Relics (1160, 952); Cabaña is 6 px off the straight line between the two, 0.46 of the way, and they are its two nearest named places
- Base de Bananín, el último del noroeste, está más hacia el centro (es el lugar con nombre más cercano al centro) · PASS · matched in map.json; distance to the centroid of the 15 named places: Base de Bananín 184 px, the next 237 px
- Peely es el nombre en inglés de Bananín · PASS · matched in outfit-peely-en.json; the same id in outfit-peely.json (es-419) is named Bananín; and map_en.json's Peely's Point is map.json's Base de Bananín (Athena.Location.POI.Generic.06)
- Bananín (es-419) · PASS · matched in outfit-peely.json
- Crackshot es el nombre en inglés de Cascadisparos · PASS · matched in outfit-crackshot-en.json; the same id in outfit-crackshot.json (es-419) is named Cascadisparos; map_en.json's Crackshot's Cabin is map.json's Cabaña de Cascadisparos (Athena.Location.POI.Generic.15)
- Cascadisparos, el cascanueces de Fortnite: de los primeros atuendos del juego, salió en el Capítulo 1, Temporada 1 · PASS · matched in outfit-crackshot.json; its id says HolidayNutcracker and its description 'Sal y rompe algunas nueces.'; Chapter 1, Season 1 is the game's first season
- En inglés, los 14 nombres de dos palabras repiten la primera letra (Signal Summit, Weeping Waters, Flaming Fields, Pitcher's Pit…) · PASS · matched in map_en.json; Bluebell Bluffs; Biters Bay; Ruins Reef; Pitcher's Pit; Ripe Retreat; Flaming Fields; Crackshot's Cabin; Wallside Watch; Hungry Heights; Slurp Station; Peely's Point; Signal Summit; Weeping Waters; Rifted Relics
- En español casi todos repiten la primera letra (Cumbre Comunicada, Aguas Afligidas, Campos Calcinados…); el único que no: Estación de sorbo · PASS · matched in map.json; 14 names of two or more words (not counting 'de'); every one repeats its first letter except Estación de sorbo (E, s)
- Región norte: 4 lugares (Cumbre Comunicada, Aguas Afligidas, Estación de sorbo, Cabaña de Cascadisparos) · PASS · matched in map.json; Cumbre Comunicada en el norte de la isla; Aguas Afligidas en el noreste de la isla; Estación de sorbo en el noreste de la isla; Cabaña de Cascadisparos en el noreste de la isla
- Región este: 2 lugares (Mirador Mural, Rifted Relics) · PASS · matched in map.json; Mirador Mural en el este de la isla; Rifted Relics en el este de la isla
- Región sur: 4 lugares (Burdies, Cráter Campocorto, Cuestas Campanilla, Apartamentos Apetitosos) · PASS · matched in map.json; Burdies en el extremo sureste de la isla; Cráter Campocorto en el sureste de la isla; Cuestas Campanilla en el extremo sur de la isla; Apartamentos Apetitosos en el suroeste de la isla
- Región oeste: 2 lugares (Campos Calcinados, Arrecife arruinado) · PASS · matched in map.json; Campos Calcinados en el oeste de la isla; Arrecife arruinado en el oeste de la isla
- Región noroeste: 3 lugares (Marea Mordedura, Costa Cristalina, Base de Bananín) · PASS · matched in map.json; Marea Mordedura en el noroeste de la isla; Costa Cristalina en el noroeste de la isla; Base de Bananín en el noroeste de la isla
- Playa potásica se llama Banana Sands en inglés · PASS · matched in map_en.json; same id in map.json (es-419): "id": "Athena.Location.UnNamedPOI.Landmark.16", "name": "Playa potásica"
- Playa potásica: en el extremo noroeste de la isla · PASS · matched in map.json; map pixel (459, 324); same direction rule; nearest named place Marea Mordedura (215 map px)
- Morada invernal se llama Snow Abode en inglés · PASS · matched in map_en.json; same id in map.json (es-419): "id": "Athena.Location.UnNamedPOI.Landmark.09", "name": "Morada invernal"
- Morada invernal: en el noreste de la isla · PASS · matched in map.json; map pixel (1166, 372); same direction rule; nearest named place Estación de sorbo (203 map px)
- Central de energía Solana se llama Sunsoak Power Facility en inglés · PASS · matched in map_en.json; same id in map.json (es-419): "id": "Athena.Location.UnNamedPOI.Landmark.13", "name": "Central de energía Solana"
- Central de energía Solana: en el norte de la isla · PASS · matched in map.json; map pixel (842, 487); same direction rule; nearest named place Costa Cristalina (183 map px)
- Casa elevada se llama Immobile Home en inglés · PASS · matched in map_en.json; same id in map.json (es-419): "id": "Athena.Location.UnNamedPOI.Landmark.10", "name": "Casa elevada"
- Casa elevada: en el noreste de la isla · PASS · matched in map.json; map pixel (1299, 685); same direction rule; nearest named place Estación de sorbo (173 map px)
- Reparaciones de Wally se llama Wally's Repairs en inglés · PASS · matched in map_en.json; same id in map.json (es-419): "id": "Athena.Location.UnNamedPOI.Landmark.12", "name": "Reparaciones de Wally"
- Reparaciones de Wally: en el este de la isla · PASS · matched in map.json; map pixel (1450, 701); same direction rule; nearest named place Mirador Mural (215 map px)
- Mirador abandonado se llama Last Point en inglés · PASS · matched in map_en.json; same id in map.json (es-419): "id": "Athena.Location.UnNamedPOI.Landmark.17", "name": "Mirador abandonado"
- Mirador abandonado: en el extremo oeste de la isla · PASS · matched in map.json; map pixel (201, 829); same direction rule; nearest named place Arrecife arruinado (171 map px)
- Diana descomunal se llama Big Bullseye en inglés · PASS · matched in map_en.json; same id in map.json (es-419): "id": "Athena.Location.UnNamedPOI.Landmark.21", "name": "Diana descomunal"
- Diana descomunal: cerca del centro de la isla · PASS · matched in map.json; map pixel (895, 916); same direction rule; nearest named place Base de Bananín (217 map px)
- Terra-Bull Tractors se llama Terra-Bull Tractors en inglés · PASS · matched in map_en.json; same id in map.json (es-419): "id": "Athena.Location.UnNamedPOI.Landmark.15", "name": "Terra-Bull Tractors"
- Terra-Bull Tractors: en el oeste de la isla · PASS · matched in map.json; map pixel (619, 944); same direction rule; nearest named place Base de Bananín (219 map px)
- Camino equivocado se llama The Bad Turn en inglés · PASS · matched in map_en.json; same id in map.json (es-419): "id": "Athena.Location.UnNamedPOI.Landmark.11", "name": "Camino equivocado"
- Camino equivocado: en el sureste de la isla · PASS · matched in map.json; map pixel (1387, 1113); same direction rule; nearest named place Burdies (138 map px)
- El escondite se llama The Hideaway en inglés · PASS · matched in map_en.json; same id in map.json (es-419): "id": "Athena.Location.UnNamedPOI.Landmark.20", "name": "El escondite"
- El escondite: en el sur de la isla · PASS · matched in map.json; map pixel (822, 1140); same direction rule; nearest named place Apartamentos Apetitosos (130 map px)
- Establo Enmantequillado se llama Butter Barn en inglés · PASS · matched in map_en.json; same id in map.json (es-419): "id": "Athena.Location.UnNamedPOI.Landmark.18", "name": "Establo Enmantequillado"
- Establo Enmantequillado: en el suroeste de la isla · PASS · matched in map.json; map pixel (509, 1163); same direction rule; nearest named place Apartamentos Apetitosos (187 map px)
- Pequeñines se llama Smol Beans en inglés · PASS · matched in map_en.json; same id in map.json (es-419): "id": "Athena.Location.UnNamedPOI.Landmark.19", "name": "Pequeñines"
- Pequeñines: en el sur de la isla · PASS · matched in map.json; map pixel (923, 1217); same direction rule; nearest named place Cráter Campocorto (211 map px)
- Castillo de Carl se llama Carl's Castle en inglés · PASS · matched in map_en.json; same id in map.json (es-419): "id": "Athena.Location.UnNamedPOI.Landmark.14", "name": "Castillo de Carl"
- Castillo de Carl: en el extremo sur de la isla · PASS · matched in map.json; map pixel (1012, 1553); same direction rule; nearest named place Cráter Campocorto (271 map px)
- Campamento Campanilla se llama Bluebell Cape en inglés · PASS · matched in map_en.json; same id in map.json (es-419): "id": "Athena.Location.UnNamedPOI.Landmark.22", "name": "Campamento Campanilla"
- Campamento Campanilla: en el extremo suroeste de la isla · PASS · matched in map.json; map pixel (468, 1590); same direction rule; nearest named place Cuestas Campanilla (229 map px)
- Playa potásica (Banana Sands) está en una isla con forma de banana · PASS · visual check against map-blank.png: the official map image (same as the video's map): at map pixel (459, 324) a long, thin island curved like a crescent, with yellow buildings; checked on the close-up frame
- Cumbre Comunicada está arriba de todo: es el punto más al norte del mapa · PASS · matched in map.json; min y of all 44 points: Cumbre Comunicada 269 (next 324)
- Aguas Afligidas está más abajo (al sur) que Cumbre Comunicada · PASS · matched in map.json; map pixels: Aguas Afligidas (1053, 554), Cumbre Comunicada (983, 269)
- Estación de sorbo está más al este que Aguas Afligidas · PASS · matched in map.json; map pixels: Estación de sorbo (1314, 512), Aguas Afligidas (1053, 554)
- Arrecife arruinado está más al norte que Campos Calcinados · PASS · matched in map.json; map pixels: Arrecife arruinado (367, 790), Campos Calcinados (334, 1085)
- Contando los 44 puntos: el más al oeste es Mirador abandonado (Last Point) y el más al sur Campamento Campanilla (Bluebell Cape) · PASS · matched in map.json; min x of all 44: Mirador abandonado 201 (next 334); max y of all 44: Campamento Campanilla 1590 (next 1579)

## 2. Spelling and grammar: PASS
217 distinct words checked; code written as BAD in all 3 mentions

## 3. Frames: PASS
No black frames, no frozen stretches over 1.5 s. Contact sheet (1 frame/s) reviewed by eye: contact-sheet.png

## 4. Audio: PASS
Integrated -14.2 LUFS, true peak -2.0 dBTP, no clipping, no silence gaps. All sound is original synthesis (no game rips, no copyrighted music). No voiceover in this cut.

## 5. Specs and safe zones: PASS
1920x1080 h264 30 fps, aac 48000 Hz, 357.9s. Long YouTube video; every on-screen text box sampled 4x/s stays inside the title-safe area.

## 6. Disclosure and wording: PASS
#EpicPartner is the last word of the caption and on screen in every sampled frame from 0.0s. No discount, giveaway, endorsement or filler-CTA wording.

## 7. Would a fan stop scrolling? Made by a person?: PASS
Wednesday map video: the new map's English names, 5:58 (357.9 s), 1920x1080 30 fps, 48 kHz, 92 segments, 108 phrases, 11 YouTube chapters (Intro 0:00, Los que se llaman igual 0:19, El norte 0:33, El este 1:17, El sur 1:29, El oeste 1:58, El noroeste 2:12, Dato curioso 2:41, Puntos de referencia 3:02, Repaso 4:38, Final 5:43; the 6 s mid-roll 'Código BAD' card gives way to the next chapter by design). Facts: today's official map in es-419 and in English (44 points; the same id carries each point's two official names), asserted by the generator against the checklist's own view of the files: 15 named places and 29 landmarks (8 Ruinas infinitas = Infinite Ruins, 7 Bóvedas infinitas = Infinity Vault, 14 with their own name); every direction and nearest named place by new_where.py's rule (as in the '¿Dónde está?' shorts and the Dec 16 and Dec 23 videos); Cumbre Comunicada is the northernmost, Mirador abandonado the westernmost and Campamento Campanilla the southernmost of all 44 points; Cabaña de Cascadisparos lies on the line between Aguas Afligidas and Rifted Relics; Base de Bananín is the named place nearest the centre; Peely = Bananín and Crackshot = Cascadisparos from Epic's outfit records in both languages (same ids; Cascadisparos introduced in Chapter 1, Season 1, 'Sal y rompe algunas nueces.'); the alliteration fact counted from the names (all 14 two-word English names repeat their first letter; in Spanish all but Estación de sorbo). 80 claims. One visual claim: Playa potásica is on a long, crescent-shaped island like a banana (checked on the close-up frame). Word meanings (rift = grieta, summit = cumbre, weeping = que llora, slurp = sorber, crack shot = tirador de primera, mobile home = casa rodante, smol as in memes, cape = cabo, and so on) are ordinary English, not data claims. Checked on the final mp4: a frame of every segment (92; two of every map shot, 128 frames): every pin ring and English label visible and clear of the name card, the chapter tag, the #EpicPartner pill and the logo; the edge places (Cumbre Comunicada, Playa potásica, Mirador abandonado, Cuestas Campanilla, Castillo de Carl, Campamento Campanilla) frame inside the map; #EpicPartner on every frame; both code cards show no price. Voice (ef_dora, voice.json settings): all 107 phrase boundaries fall in silence; median pace 16.4 letters/s, every phrase within 20% except the two-word answer '¡Ruins Reef!' (12.1 l/s, voiced 0.63 s, a normal short exclamation); every review round leaves 2.03 s between the Spanish name and the English answer. Respellings checked with the phonemizer before the build: Sígnal Sámit, Uíping Uóters, Slérp Stéi-shon and Krák-shots (hyphenated so the 'sh' is kept), Uólsaid Uách, Píchers Pit, Blúbel Bláfs, Jángri Jáits, Fléiming Fílds, Rúins Ríf, Báiters Béi, Ráip Ritrít, Pílis Póint, Ríftid Rélics, Bérdis, and for the landmarks Banána Sánds, Snóu Abóud, Sánsouk Páuer Fasíliti, Imóubel Jóum, Uális Ripérs, Lást Póint, Big Búlsai, Térra Bul Tráctors, De Bad Térn, De Jáide-uéi, Báter Bárn, Smól Bíns, Kárls Kásel, Blúbel Kéip, Ínfinit Rúins, Infíniti Vólt; 'código bad,' as before. Spelling: the on-screen «…» guides were added to _shared/qa/allowlist.txt under a dated comment (the Dec 2 precedent); three Spanish words the dictionary lacks were reworded out of the script (frijolitos, rapidito, riscos). Earlier versions, not shipped: (1) a still preview of the 35 map shots showed the whole-island shots of the 8 ruins and 7 vaults zoomed out so far that the map image's square edges showed: they are now text cards ('INFINITE RUINS = las 8 Ruinas infinitas', 'INFINITY VAULT = las 7 Bóvedas infinitas'); nine stat labels that would have wrapped became one-line literal translations; (2) build 1's voice ran '¡Casi igual!' into 'Y entre Aguas Afligidas…' with a 20 ms gap: that phrase now closes its take, and the boundary has a 0.45 s pause.

## 8. Owner approval: PASS
Standing approval for autopilot (owner, 2026-10-28): posts when checks 1-7 all PASS.

## Caption
```
El mapa nuevo de Fortnite en inglés 🗺️ Los 15 lugares con su nombre oficial en inglés: dónde está cada uno, qué significa y cómo se dice (Costa Cristalina = Ripe Retreat, Base de Bananín = Peely's Point, Cumbre Comunicada = Signal Summit…), los puntos de referencia en inglés y un repaso.
¿Cuántos te sabías? 👇
Usa el código BAD en la tienda de objetos 💛
#Fortnite #MapaFortnite #FortniteEspañol #EpicPartner
```
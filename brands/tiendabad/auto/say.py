"""How Kokoro es-419 should say names it would otherwise read letter by letter or with Spanish phonetics.

Shared by the daily shop video (shop/shop_pick.py) and the Tienda Pirata shorts (auto/new_pirata.py): a name the voice
gets wrong is fixed here once, for both. Keys are matched as plain text, so keep them to names, never Spanish words.
"""

SAY = {"A$AP Rocky": "Éisap Róqui",            # before "$": the voice read "ASAP" as "a-sáp"
       "$": "S", "Spider-Man": "Spáider Man", "Buggy": "Bugui", "Jason": "Yéison", "Like a G6": "Laik a yi six",
       "Volkswagen": "Folksvaguen", "Speedy": "Spidi", "Pierogi": "Pierogui", "Hatsune": "Jatsune", "Cyclone": "Saiclon",
       "Nike Air Force 1": "Naik Er Fors Uan",
       "Karol G": "Karol Yi",                  # the G would be read "je"
       "Noodle": "Núdel", "2D": "Tu Di",       # 2026-11-22: Lote Noodle y 2D (Gorillaz) would have been "No-o-dle y dos de"
       "Bandicoot": "Bándicut",                # 2026-11-22: Crash Bandicoot would have been "Ban-di-co-ot"
       "Spyro the Dragon": "Spáiro de Drágon", "Lachlan": "Láclan",   # 2026-11-22: Lote Crash Bandicoot y Spyro the Dragon, Lote Lachlan
       # 2026-11-23 (the week's shop): checked with Kokoro's phonemizer; left alone they came out as "Jak", "Jo-nes", "Elisabét",
       # "Gori-yás", "Ru-sél", "Overwátch", "De. Ba", "Tra-sér", "Jenji" (jota), "Te Kid", "Cowbói Bebóp", "Faye Valentíne",
       # "Spi-ke", "Mordécai", "Éidi", "Ludwíg", "One Pi-é-se", "San-ji" (jota)
       "Jack Sparrow": "Yak Spárrou", "Davy Jones": "Déivi Yons", "Elizabeth Swann": "Elísabet Suan",
       "Phineas": "Fíneas", "Dr. Doofenshmirtz": "Doctor Dúfenshmirtz", "Doofenshmirtz": "Dúfenshmirtz",
       "Gorillaz": "Gorílas", "Murdoc": "Múrdoc", "Russel": "Rásel",
       "Overwatch": "Óverguach", "D.Va": "Di Va", "Tracer": "Tréiser", "Genji": "Yen yi", "Widowmaker": "Uídou Méiker",
       "Ice Spice": "Ais Spais", "The Kid LAROI": "De Kid La Rói", "The Rogue LAROI": "De Róug La Rói",
       "Cowboy Bebop": "Cáuboi Bíbop", "Faye Valentine": "Féi Válentain", "Spike Spiegel": "Spáik Spíguel", "Mordecai": "Mórdecai",
       "Heidi": "Jáidi", "Ludwig": "Lúdvig", "One Piece": "Uan Pis", "Sanji": "San yi",
       "One Punch Man": "Uan Panch Man",       # 2026-11-23: Lote One Punch Man would have been "Óne Púnch Man"
       "Genos": "Yénos",                       # 2026-11-24: read with a jota ("Jénos"); the Japanese name is "Jenosu"
       "Persona 5 Royal": "Persona 5 Róial",   # 2026-11-25: "Royal" was read "ro-yál"; whole name keyed so "Battle Royale" stays as is
       "Panther (P5R)": "Pánter, de Persona 5 Róial",   # 2026-11-25: "(P5R)" was read "pe cinco erre"
       "Addison Rae": "Ádison Réi",            # 2026-11-25: was "ad-dí-son rá-e"
       "MrSavage": "Míster Sávich",            # 2026-11-25: was "eme-erre sa-vá-je"
       "Killian": "Kílian",                    # 2026-11-26: the "ll" was read as a y ("Ki-yian")
       "KizunaAI": "Kizuna Ai",                # 2026-11-26: "AI" was read "a-í" (like "ahí"); the name is "Kizuna Ai"
       "Bianca Belair": "Bianca Belér",        # 2026-11-26: "Belair" was read "be-láir"; it rhymes with "air"
       "Solo Leveling: ARISE": "Sólo Lévelin: Aráis",   # 2026-11-28: was "le-bé-ling: a-rí-se"; keyed before the bare name
       "Solo Leveling": "Sólo Lévelin",        # 2026-11-28: the anime/game name on its own
       "Jamila": "Yamíla",                     # 2026-11-28: read with a jota ("Ja-mí-la"); the name has an English J
       "Mercedes-Benz CLA": "Mercedes-Benz Ce Ele A",   # 2026-11-28: the model name was read as one syllable ("cla")
       "Hail To The King": "Jéil tu de King",  # 2026-11-28: read as Spanish ("ail to te king")
       "Daft Punk": "Daft Pank",               # 2026-11-28: "punk" was read with a Spanish u; in Spanish it is said "pank"
       "Hope": "Jóup", "Jonesy": "Yóunsi",     # 2026-11-29: read "o-pe" and "Jo-né-si" (Chapter 7 finale tile)
       "Cody Rhodes": "Kóudi Róuds",           # 2026-11-29: "Rhodes" was read "erre-ódes"
       "Sung Jinwoo": "Sung Yin-Wu", "Cha Hae-In": "Cha Jeín",   # 2026-11-29 (the Nov 28 long video had them locally): jota, "a-e-ín"
       "The Undertaker": "De Ánderteiker",     # 2026-11-29: was "te undertakér"
       "Stone Cold Steve Austin": "Stóun Cóuld Stív Óstin",   # 2026-11-29: was read with Spanish vowels ("estóne", "estébe")
       # 2026-11-30 (the week's shop): checked with Kokoro's phonemizer; left alone they came out as "Black Clo-BÉR", "No-É-ye",
       # "Flo-UÉRS", "Literatúre", "Jon Sena" (jota), "Rebelde e-re-e-eme", "Undertakér"
       "Black Clover": "Blak Clóuver", "Noelle": "Noél", "Ramona Flowers": "Ramona Fláuers",
       "Doki Doki Literature Club": "Dóki Dóki Líterachur Clab", "John Cena": "Yon Sína", "Rebelde REM": "Rebelde Rem",
       "Undertaker": "Ánderteiker",            # the outfit's own name; after "The Undertaker" so that one keeps its "De"
       "Lady Gaga": "Léidi Gaga",
       "Ninja": "Nínlla",                     # 2026-12-01: read with a jota ("NÍN-ja"); said "nín-ya" ("Ninya" comes out "niña")
       "Ironmouse": "Áiron Máus",              # 2026-12-01: was "i-ron-MÓU-se"
       "ALI-A": "Áli Éi", "Ali-A": "Áli Éi", "Ali-a": "Áli Éi",   # 2026-12-01: was "Ali-á"; all-caps and capitalized forms
       "Hoshimachi Suisei": "Joshimachi Suiséi",   # 2026-12-03: was "osimáchi SÚI-sei"; the Japanese h said as a jota, as Latin American fans do
       # 2026-12-04 (car bodies in the top 5): the all-caps model codes were turned into words ("GTD" -> "Gtd", "190E" -> "190e");
       # say them as fans do, letter by letter, and the 911 as "nueve once"
       "Ford Mustang GTD": "Ford Mústang Je Te De", "Porsche 911 GT3 RS": "Pórsche nueve once Je Te tres Erre Ese",
       "Mercedes-Benz 190E Evo II": "Mercedes Benz ciento noventa E, Evo dos",
       "Star Wars": "Estar Guars", "Slim Shady": "Eslim Shéidi",
       # 2026-12-07 (the week's shop, checked with the phonemizer): left alone they came out as "Dra-ke", "Dri-tsi", "Te Boi" (the Drake
       # outfits), "Ead-lok", "E-dron", "Anakin Ski-wal-kér", "Stri-kér", "Shai"
       "Drake": "Dréik", "Drizzy": "Drísi", "The Boy": "De Bói", "Headlock": "Jédlok", "Hedron": "Jédron",
       "Anakin Skywalker": "Ánakin Skáiuoker", "Stryker": "Stráiker", "Shay": "Shéi",
       "Marvel": "Márvel",                     # 2026-12-09: the voice stressed the last syllable ("mar-VÉL"); fans say "MÁR-vel"
       "Post Malone": "Post Malón",            # 2026-12-10: the voice read "ma-LÓ-ne" (three syllables)
       "Kung Fu Panda Bundle": "Kung Fu Panda Bándol",   # 2026-12-13: the es-419 shop left this name in English; "Bundle" was read "BÚN-dle"
       # 2026-12-14 (the week's shop, checked with the phonemizer): left alone they came out as "Kate Bi-SÓP", "Clé-ve-land", "Te-o-dóre",
       # "Je-lo Nei-bór" (jota), "Yóung Sto-ney", "Kó-fi Grá-ves", "Ty-pi-cál Gá-mer", "Lo-sér-fru-it", "Réd-guay", "efe-efe-ce" run
       # together, "Splín-ter", "Cá-sey Jo-nes", "O-néil", "Bé-bop", "Rock-sté-a-dy", "Ble-ach", "Shi-jo-ín", "Bla-ír"
       "Kate Bishop": "Kéit Bíshhop", "Cleveland Brown": "Clívland Bráun", "Theodore Peterson": "Tíodor Píterson",
       "Hello Neighbor": "Jelóu Néibor", "Young Stoney": "Yang Stóuni", "Kofi Graves": "Kófi Gréivs", "Typical Gamer": "Típical Guéimer",
       "Loserfruit": "Lúserfrut", "Rubí Redway": "Rubí Rédwei", "Bujía FFC": "Bujía efe efe ce", "Splinter": "Esplínter",
       "Casey Jones": "Kéisi Yóuns", "Abril O'Neil": "Abril O Níl", "Bebop": "Bíbop", "Rocksteady": "Rocstédi", "BLEACH": "Blích",
       "Yoruichi Shihoin": "Yoruichi Shijóin", "Blair": "Bler",
       # 2026-12-19 (the week's news video, checked with the phonemizer): left alone they came out as "eme-erre Be-ást", "Doctor Do-om",
       # "A-ben-jérs: Doomsdái" (jota), "Pa-úl", "Dú-ne", "Tuff" (Spanish u), "Eme-jolnír", "O-káido"
       "MrBeast6000": "Míster Bist seis mil", "MrBeast": "Míster Bist",   # the longer name first
       "Avengers: Doomsday": "Avényers: Dúmsdei", "Doctor Doom": "Doctor Dum", "Paul Atreides": "Pol Atréides", "Dune": "Diun",
       "Tuff": "Taf", "Mjolnir": "Miólnir", "Hokkaido": "Jokáido",
       "Tfue": "Tifiú",                        # 2026-12-20: Lote de Tfue would have been "Te-fué"
       # 2026-12-21 (the week's shop video, checked with the phonemizer): left alone they came out as "Petér Gríffin", "Glenn Cuagmíre",
       # "Lo-is", "Stéwie", "Bri-án", "Se-áfue", "Uíte Uidóu", "Kóji" (jota) and "Palalalapalito"
       "Peter Griffin": "Píter Grífin", "Lois Griffin": "Lóis Grífin", "Glenn Quagmire": "Glen Cuágmair", "Stewie": "Stiúi",
       "Brian": "Bráian", "Seafue": "Sifiú", "White Widow": "Uáit Uídou", "Kōji": "Kóyi",
       "Pa-La-La-La-Palito de pez": "Pa la la la Palito de pez",
       # 2026-12-26 (the week's news video, checked with the phonemizer): left alone they came out as "Og-uárts" (silent h), "Ulk",
       # "Te Pu-ni-sér", "eme jota", "Bru-se Ba-nér" and "Lá-pin"; Latin American fans say "Jógwarts" and "Jolk", as the dubs do
       "Hogwarts": "Jógwarts", "Hulk": "Jolk", "The Punisher": "De Pánicher", "MJ": "Em Yei", "Bruce Banner": "Brus Báner",
       "Lapin": "Lapín",
       # 2026-12-28 (the week's shop video, checked with the phonemizer): left alone they came out as "Stre-ét Fig-tér", "Skye" with
       # a y, "Gí-le", "Cám-mi", "Kim Ka", "Kar-dá-sian", "A-yan", "Chár-li-e", "Smí-ling Fri-énds", "Mur-dér Dró-nes", "Star-fí-re",
       # "Si-bórg", "Rá-ben", "Snow-bo-ar-dér", "Kíngdom E-árts", "Ma-dí-som Be-ér", "Má-ke Yow Mí-ne", "Aker-mánn", "Lé-vi",
       # "Ka-mí-ye", "Gó-yum", "Tow-chdówn" and "Señor punto"
       "Street Fighter": "Strít Fáiter", "Skye": "Skái", "Guile": "Gáil", "Cammy": "Cámi",
       "Kim K festiva": "Kim Kéi festiva", "Kim Kardashian": "Kim Kardáshhian",
       "Allan": "Álan", "Charlie": "Chárli", "Smiling Friends": "Smáiling Frends", "Murder Drones": "Mérder Dróuns",
       "Starfire": "Stárfaier", "Cyborg": "Sáiborg", "Raven": "Réiven", "snowboarder": "snóubórder",
       "KINGDOM HEARTS": "Kíngdom Járts", "Kingdom Hearts": "Kíngdom Járts",
       "Madison Beer": "Mádison Bir", "Make You Mine": "Méik Yu Máin", "Madison": "Mádison",   # the longer names first
       "Ackermann": "Ákerman", "Capitán Levi": "Capitán Lívai", "Mikasa y Levi": "Mikasa y Lívai",   # "Levi" alone could match "Levitar"
       "Camille": "Kamíl", "Gollum": "Gólum", "touchdown": "táchdaun", "Sr. Elegantementa": "Señor Elegantementa",
       "Jill Valentine": "Yil Válentain",     # 2026-12-29: read "Jiy Balentine" (jota, ll) in the Jan 5 quiz
       # 2027-01-01 (the Jan 1 shop, checked with the phonemizer): left alone they came out as "Fí-ve Nigts at Frédis", "de jota Bop"
       # and, for Epic's all-caps series label, "Serie de-e mar-VÉL" (DE read as letters; "Marvel" above only matches that case)
       "Five Nights at Freddy's": "Fáiv Náits at Frédis", "DJ Bop": "Di Yei Bop", "SERIE DE MARVEL": "Serie de Márvel",
       "Hazbin": "Jásbin",                     # 2027-01-02: Lote Hotel Hazbin was read with a silent h ("ás-bin"); English h as a jota
       # 2027-01-02 (the Saturday news video, checked with the phonemizer): as fans say them; whole names only ("Leon" alone would hit "Leonardo")
       "DARTH MAUL": "Dart Mol", "ANAKIN SKYWALKER": "Ánakin Skáiuoker",   # in caps as Epic writes "LOTE DARTH MAUL"
       "Darth Maul": "Dart Mol", "Darth Sidious": "Dart Sídius", "Sith": "Sit", "Naboo": "Nabú", "Morningstar": "Mórningstar", "Selfie": "Sélfi",
       "Sasclash": "Sásclash", "Resident Evil": "Résident Ívil", "Chris Redfield": "Cris Rédfild", "Claire Redfield": "Cler Rédfild",
       "Leon S. Kennedy": "León Es Kénedi", "Grace Ashcroft": "Greis Áshcroft", "Raccoon City": "Racún Siti", "Umbrella": "Ambrela"}


def say_names(s):
    for a, b in SAY.items():
        s = s.replace(a, b)
    return s

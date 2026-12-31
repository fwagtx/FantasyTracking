/* LA TIENDITA BAD · noticia del juego: Atuendo Doctor Doom (en español en el feed es-419 del 31 dic). Facts: sources/news.json and sources/shop-doom.json (the Dec 31 shop). */
window.SCENE = TPL.news({
 "kicker": "NOTICIAS DEL JUEGO",
 "hook": [
  "¡DOCTOR DOOM",
  "REGRESÓ!"
 ],
 "hookY": 650,
 "tile": "Atuendo Doctor Doom",
 "quote": [
  {
   "p": 1,
   "text": "¡Nadie se interpondrá en el camino de Doom! El atuendo Doctor Doom regresó a la tienda de objetos."
  }
 ],
 "points": [
  {
   "p": 3,
   "label": "HOY HAY DOS",
   "text": "Doom y Doctor Doom"
  },
  {
   "p": 4,
   "label": "1500 PAVOS",
   "text": "Cada uno"
  },
  {
   "p": 5,
   "label": "SE VAN",
   "text": "1 de enero, 6 PM (CDMX)"
  }
 ],
 "caption": "Noticia nueva en Fortnite: ¡el atuendo Doctor Doom regresó a la tienda de objetos! 🦹\nHoy hay dos: Doom (Capítulo 5, Temporada 4) y Doctor Doom (Avengers: Doomsday), a 1500 pavos cada uno, hasta el 1 de enero ⏳\n¿Cuál te gusta más? 👇\nUsa el código BAD en la tienda de objetos 💛\n#fortnite #noticiasfortnite #fortniteespañol #EpicPartner",
 "claims": [
  {
   "text": "Noticia del juego: «Atuendo Doctor Doom» (cita textual)",
   "source": "news.json",
   "match": [
    "\"title\": \"Atuendo Doctor Doom\"",
    "\"body\": \"¡Nadie se interpondrá en el camino de Doom! El atuendo Doctor Doom regresó a la tienda de objetos.\""
   ]
  },
  {
   "text": "Salió en español en el juego (feed es-419)",
   "source": "manifest.json",
   "match": [
    "https://fortnite-api.com/v2/news/br?language=es-419"
   ]
  },
  {
   "text": "Noticia nueva hoy: el feed del 31 de diciembre (no estaba en el del 30)",
   "source": "news.json",
   "match": [
    "\"date\": \"2026-12-31T14:00:30Z\""
   ],
   "visual": "fetch_sources.py lists the tile under news_added against the Dec 30 feed; it is in no earlier news.json in the repository's history"
  },
  {
   "text": "Doctor Doom regresó: está otra vez en la tienda de objetos",
   "source": "news.json",
   "match": [
    "El atuendo Doctor Doom regresó a la tienda de objetos."
   ]
  },
  {
   "text": "Hoy hay dos en la tienda: Doom (Capítulo 5, Temporada 4) y Doctor Doom (Avengers: Doomsday)",
   "source": "shop-doom.json",
   "match": [
    "\"date\": \"2026-12-31T00:00:00Z\"",
    "\"name\": \"Doom\"",
    "\"name\": \"Doctor Doom (Avengers: Doomsday)\"",
    "Introducido en Capítulo 5, Temporada 4."
   ],
   "visual": "the generator asserted these are the only two outfits with Doom in their name in the Dec 31 shop"
  },
  {
   "text": "1500 pavos cada uno",
   "source": "shop-doom.json",
   "match": [
    "\"finalPrice\": 1500",
    "\"regularPrice\": 1500"
   ],
   "visual": "asserted per outfit: its own shop entry (outfit with its back bling) costs 1500, not discounted"
  },
  {
   "text": "Se van el 1 de enero a las 6 PM (CDMX)",
   "source": "shop-doom.json",
   "match": [
    "\"outDate\": \"2027-01-01T23:59:59.999Z\""
   ],
   "visual": "asserted for every entry of both outfits; 23:59:59 UTC is 5:59 PM CDMX, so they leave at the 6 PM reset"
  }
 ]
});

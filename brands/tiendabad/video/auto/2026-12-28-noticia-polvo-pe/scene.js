/* LA TIENDITA BAD · noticia del juego: Más polvo de espíritus y PE (en español en el feed es-419 del 28 dic). Facts: sources/news.json. */
window.SCENE = TPL.news({
 "kicker": "NOTICIAS DEL JUEGO",
 "hook": [
  "¡DOBLE PE Y",
  "MÁS COFRES!"
 ],
 "hookY": 650,
 "tile": "Más polvo de espíritus y PE",
 "tileSize": 60,
 "quote": [
  {
   "p": 1,
   "text": "¡Incrementa tus posibilidades de obtener botín con el doble de polvo de espíritus y PE, además de más cofres de espíritus!"
  }
 ],
 "points": [
  {
   "p": 2,
   "label": "DOBLE",
   "text": "Polvo de espíritus y PE"
  },
  {
   "p": 3,
   "label": "MÁS",
   "text": "Cofres de espíritus"
  },
  {
   "p": 4,
   "label": "MÁS POSIBILIDADES",
   "text": "De conseguir botín"
  }
 ],
 "caption": "Noticia nueva en Fortnite: ¡doble polvo de espíritus y PE, además de más cofres de espíritus! 👻 Así tienes más posibilidades de conseguir botín\n¿Vas a jugar hoy? 👇\nUsa el código BAD en la tienda de objetos 💛\n#fortnite #noticiasfortnite #fortniteespañol #EpicPartner",
 "claims": [
  {
   "text": "Noticia del juego: «Más polvo de espíritus y PE» (cita textual)",
   "source": "news.json",
   "match": [
    "\"title\": \"Más polvo de espíritus y PE\"",
    "\"body\": \"¡Incrementa tus posibilidades de obtener botín con el doble de polvo de espíritus y PE, además de más cofres de espíritus!\""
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
   "text": "Noticia nueva hoy: el feed del 28 de diciembre (no estaba en el del 27)",
   "source": "news.json",
   "match": [
    "\"date\": \"2026-12-28T14:00:09Z\""
   ],
   "visual": "fetch_sources.py lists the tile under news_added against the Dec 27 feed; a different tile (another id and text) with the same title ran on Nov 16"
  },
  {
   "text": "Doble polvo de espíritus y PE",
   "source": "news.json",
   "match": [
    "con el doble de polvo de espíritus y PE"
   ],
   "visual": "'el doble' = you earn twice as much, as the Nov 16 short put it"
  },
  {
   "text": "Más cofres de espíritus",
   "source": "news.json",
   "match": [
    "además de más cofres de espíritus"
   ]
  },
  {
   "text": "Más posibilidades de conseguir botín",
   "source": "news.json",
   "match": [
    "¡Incrementa tus posibilidades de obtener botín"
   ]
  }
 ]
});

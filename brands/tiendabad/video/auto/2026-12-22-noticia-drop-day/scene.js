/* LA TIENDITA BAD · noticia del juego: Drop Day This Thursday (en inglés en el feed es-419 del 22 dic). Facts: sources/news.json. */
window.SCENE = TPL.news({
 "kicker": "NOTICIAS DEL JUEGO",
 "hook": [
  "¡DROP DAY",
  "ESTE JUEVES!"
 ],
 "hookY": 820,
 "tile": "Drop Day This Thursday",
 "tileSize": 54,
 "quoteSize": 40,
 "quote": [
  {
   "p": 1,
   "text": "Drop Day arrives this Thursday, December 24, at 9 AM ET"
  },
  {
   "p": 2,
   "text": "with Frozen Sprite variants!"
  }
 ],
 "points": [
  {
   "p": 3,
   "label": "CUÁNDO · HORA DE MÉXICO",
   "text": "Jueves 24 dic, 8 AM"
  },
  {
   "p": 4,
   "label": "QUÉ TRAE",
   "text": "Variantes de espíritus congelados"
  }
 ],
 "caption": "Noticia nueva en Fortnite (salió en inglés): el Drop Day llega este jueves 24 de diciembre a las 8 AM, hora de México, con variantes de espíritus congelados ❄️\n¿Vas a jugar el jueves? 👇\nUsa el código BAD en la tienda de objetos 💛\n#fortnite #noticiasfortnite #fortniteespañol #EpicPartner",
 "claims": [
  {
   "text": "Noticia del juego: «Drop Day This Thursday» (cita textual)",
   "source": "news.json",
   "match": [
    "\"title\": \"Drop Day This Thursday\"",
    "\"body\": \"Drop Day arrives this Thursday, December 24, at 9 AM ET with Frozen Sprite variants!\""
   ]
  },
  {
   "text": "Salió en inglés en el juego en español (la noticia está así en el feed es-419)",
   "source": "manifest.json",
   "match": [
    "https://fortnite-api.com/v2/news/br?language=es-419"
   ]
  },
  {
   "text": "El Drop Day llega el jueves 24 de diciembre a las 8 AM, hora de México",
   "source": "news.json",
   "match": [
    "Drop Day arrives this Thursday, December 24, at 9 AM ET"
   ],
   "visual": "December 24, 2026 is a Thursday (the tile is new in the Tue Dec 22 feed); in December ET is UTC-5 and Mexico City UTC-6, so 9 AM ET = 8 AM MX; 'Drop Day' is the event's own name, kept as Epic wrote it"
  },
  {
   "text": "Con variantes de espíritus congelados (espíritus en versión congelada)",
   "source": "news.json",
   "match": [
    "with Frozen Sprite variants"
   ],
   "visual": "es-419 calls Sprites 'espíritus' (Dec 11 and Dec 18 shorts) and Frozen 'congelada' (Epic's es-419 shop data: rarity 'Serie congelada'); a variant is a version"
  }
 ]
});

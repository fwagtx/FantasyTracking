/* LA TIENDITA BAD · noticia del juego: Find Frozen Sprite Variants (en inglés en el feed es-419 del 24 dic). Facts: sources/news.json. */
window.SCENE = TPL.news({
 "kicker": "NOTICIAS DEL JUEGO",
 "hook": [
  "¡ESPÍRITUS",
  "CONGELADOS!"
 ],
 "hookY": 700,
 "tile": "Find Frozen Sprite Variants",
 "tileSize": 54,
 "quoteSize": 40,
 "quote": [
  {
   "p": 1,
   "text": "Get ready for a super chill Drop Day!"
  },
  {
   "p": 2,
   "text": "Frozen Sprite variants have arrived,"
  },
  {
   "p": 3,
   "text": "so drop in and track them down before the trail goes cold."
  }
 ],
 "points": [
  {
   "p": 4,
   "label": "QUÉ LLEGÓ",
   "text": "Espíritus en versión congelada"
  },
  {
   "p": 5,
   "label": "QUÉ HACER",
   "text": "Aterriza y búscalos"
  }
 ],
 "caption": "Noticia nueva en Fortnite (salió en inglés): ya llegaron las variantes de espíritus congelados del Drop Day ❄️ Aterriza y búscalas antes de que se enfríe el rastro\n¿Ya encontraste uno? 👇\nUsa el código BAD en la tienda de objetos 💛\n#fortnite #noticiasfortnite #fortniteespañol #EpicPartner",
 "claims": [
  {
   "text": "Noticia del juego: «Find Frozen Sprite Variants» (cita textual)",
   "source": "news.json",
   "match": [
    "\"title\": \"Find Frozen Sprite Variants\"",
    "\"body\": \"Get ready for a super chill Drop Day! Frozen Sprite variants have arrived, so drop in and track them down before the trail goes cold.\""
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
   "text": "Prepárate para un Drop Day súper helado",
   "source": "news.json",
   "match": [
    "Get ready for a super chill Drop Day!"
   ],
   "visual": "'super chill' = súper helado (chill is cold; the pun on relaxed is lost); 'Drop Day' is the event's own name, kept as Epic wrote it"
  },
  {
   "text": "Ya llegaron las variantes de espíritus congelados (espíritus en versión congelada)",
   "source": "news.json",
   "match": [
    "Frozen Sprite variants have arrived"
   ],
   "visual": "es-419 calls Sprites 'espíritus' (Dec 11, 18 and 22 shorts) and Frozen 'congelada' (Epic's es-419 shop data: rarity 'Serie congelada'); a variant is a version"
  },
  {
   "text": "Aterriza (entra a una partida) y búscalas antes de que se enfríe el rastro",
   "source": "news.json",
   "match": [
    "so drop in and track them down before the trail goes cold"
   ],
   "visual": "'drop in' = land on the island from the Battle Bus, i.e. play a match; 'before the trail goes cold' kept as the same idiom (se enfríe el rastro); the tile gives no end date, so none is said"
  }
 ]
});

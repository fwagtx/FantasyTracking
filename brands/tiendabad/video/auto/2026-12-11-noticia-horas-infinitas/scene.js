/* LA TIENDITA BAD · noticia del juego: Infinite Hours This Saturday (en inglés en el feed es-419 del 11 dic). Facts: sources/news.json. */
window.SCENE = TPL.news({
 "kicker": "NOTICIAS DEL JUEGO",
 "hook": [
  "¡HORAS INFINITAS",
  "ESTE SÁBADO!"
 ],
 "hookY": 820,
 "tile": "Infinite Hours This Saturday",
 "tileSize": 54,
 "quoteSize": 38,
 "quote": [
  {
   "p": 1,
   "text": "Infinite Hours power up this Saturday, 2-4 PM ET and 9-11 PM ET!"
  },
  {
   "p": 2,
   "text": "Hunt Infinites and track down unvaulted Sprite variants in Battle Royale and limited-time First Person Battle Royale."
  },
  {
   "p": 3,
   "text": "Drop in with the Infinite Stampede SMG and earn double progress on the Infinite Progression Track."
  }
 ],
 "points": [
  {
   "p": 4,
   "label": "SÁBADO 12 DE DICIEMBRE (MX)",
   "text": "1 a 3 PM y 8 a 10 PM"
  },
  {
   "p": 5,
   "label": "PROGRESO DOBLE",
   "text": "En tu progresión de infinito"
  },
  {
   "p": 6,
   "label": "VUELVEN DE LA BÓVEDA",
   "text": "Variantes de espíritus"
  }
 ],
 "caption": "Noticia nueva en Fortnite (salió en inglés): este sábado 12 de diciembre hay Horas Infinitas, de 1 a 3 PM y de 8 a 10 PM hora de México ⏰ Caza infinitos, busca variantes de espíritus que vuelven de la bóveda (también en Batalla campal en primera persona), entra con el subfusil Infinite Stampede y gana progreso doble de infinito\n¿Vas a jugar el sábado? 👇\nUsa el código BAD en la tienda de objetos 💛\n#fortnite #noticiasfortnite #fortniteespañol #EpicPartner",
 "claims": [
  {
   "text": "Noticia del juego: «Infinite Hours This Saturday» (cita textual)",
   "source": "news.json",
   "match": [
    "\"title\": \"Infinite Hours This Saturday\"",
    "\"body\": \"Infinite Hours power up this Saturday, 2-4 PM ET and 9-11 PM ET! Hunt Infinites and track down unvaulted Sprite variants in Battle Royale and limited-time First Person Battle Royale. Drop in with the Infinite Stampede SMG and earn double progress on the Infinite Progression Track.\""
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
   "text": "Este sábado 12 de diciembre, de 1 a 3 PM y de 8 a 10 PM hora de México",
   "source": "news.json",
   "match": [
    "Infinite Hours This Saturday",
    "2-4 PM ET and 9-11 PM ET"
   ],
   "visual": "the Saturday after Fri Dec 11, 2026 is Dec 12; in December ET is UTC-5 and Mexico City UTC-6, so 2-4 PM ET = 1-3 PM MX and 9-11 PM ET = 8-10 PM MX"
  },
  {
   "text": "Caza infinitos y variantes de espíritus (Sprites) que vuelven de la bóveda, en Batalla campal y en Batalla campal en primera persona (por tiempo limitado)",
   "source": "news.json",
   "match": [
    "Hunt Infinites and track down unvaulted Sprite variants in Battle Royale and limited-time First Person Battle Royale."
   ],
   "visual": "es-419 calls Sprites 'espíritus' (Nov 16 tile: 'cofres de espíritus' = Sprite Chests)"
  },
  {
   "text": "Subfusil Infinite Stampede y progreso doble en la progresión de infinito",
   "source": "news.json",
   "match": [
    "Drop in with the Infinite Stampede SMG and earn double progress on the Infinite Progression Track."
   ]
  }
 ]
});

/* LA TIENDITA BAD · noticia del juego: Double XP and Infinite Hours (en inglés en el feed es-419 del 18 dic). Facts: sources/news.json. */
window.SCENE = TPL.news({
 "kicker": "NOTICIAS DEL JUEGO",
 "hook": [
  "¡XP DOBLE",
  "ESTE SÁBADO!"
 ],
 "hookY": 820,
 "tile": "Double XP and Infinite Hours",
 "tileSize": 54,
 "quoteSize": 34,
 "quote": [
  {
   "p": 1,
   "text": "Earn double XP in Battle Royale, Battle Royale First-Person, and Reload from 9 AM ET Saturday to 9 AM ET Sunday!"
  },
  {
   "p": 2,
   "text": "Then drop into Infinite Hours in Battle Royale and Battle Royale First-Person, 2-4 PM ET and 9-11 PM ET,"
  },
  {
   "p": 3,
   "text": "with three Shockwaves and boosted rates of Infinite Sprite variants in all chests."
  }
 ],
 "points": [
  {
   "p": 4,
   "label": "XP DOBLE 24 HORAS · HORA DE MÉXICO",
   "text": "Desde el sáb 19, 8 AM"
  },
  {
   "p": 5,
   "label": "HORAS INFINITAS · HORA DE MÉXICO",
   "text": "1 a 3 PM y 8 a 10 PM"
  },
  {
   "p": 6,
   "label": "EN TODOS LOS COFRES",
   "text": "Más variantes de espíritus infinitos"
  }
 ],
 "caption": "Noticia nueva en Fortnite (salió en inglés): XP doble en Batalla campal, Batalla campal en primera persona y Recarga, del sábado 19 de diciembre a las 8 AM al domingo 20 a las 8 AM, hora de México ⏰ Luego, Horas Infinitas en Batalla campal y en primera persona, de 1 a 3 PM y de 8 a 10 PM, con tres ondas de choque y más variantes de espíritus infinitos en todos los cofres\n¿Vas a jugar este fin de semana? 👇\nUsa el código BAD en la tienda de objetos 💛\n#fortnite #noticiasfortnite #fortniteespañol #EpicPartner",
 "claims": [
  {
   "text": "Noticia del juego: «Double XP and Infinite Hours» (cita textual)",
   "source": "news.json",
   "match": [
    "\"title\": \"Double XP and Infinite Hours\"",
    "\"body\": \"Earn double XP in Battle Royale, Battle Royale First-Person, and Reload from 9 AM ET Saturday to 9 AM ET Sunday! Then drop into Infinite Hours in Battle Royale and Battle Royale First-Person, 2-4 PM ET and 9-11 PM ET, with three Shockwaves and boosted rates of Infinite Sprite variants in all chests.\""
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
   "text": "XP doble en Batalla campal, Batalla campal en primera persona y Recarga",
   "source": "news.json",
   "match": [
    "Earn double XP in Battle Royale, Battle Royale First-Person, and Reload"
   ],
   "visual": "es-419 names: Batalla campal and Batalla campal en primera persona (Dec 11 short), Recarga (Dec 17 tile 'Fortnite: Recarga')"
  },
  {
   "text": "Del sábado 19 de diciembre a las 8 AM al domingo 20 a las 8 AM, hora de México (24 horas)",
   "source": "news.json",
   "match": [
    "from 9 AM ET Saturday to 9 AM ET Sunday"
   ],
   "visual": "the tile is new in the Fri Dec 18, 2026 feed, so Saturday is Dec 19 and Sunday Dec 20; in December ET is UTC-5 and Mexico City UTC-6, so 9 AM ET = 8 AM MX; 9 AM to 9 AM is 24 hours"
  },
  {
   "text": "Luego, Horas Infinitas en Batalla campal y en primera persona, de 1 a 3 PM y de 8 a 10 PM hora de México",
   "source": "news.json",
   "match": [
    "Then drop into Infinite Hours in Battle Royale and Battle Royale First-Person, 2-4 PM ET and 9-11 PM ET"
   ],
   "visual": "2-4 PM ET = 1-3 PM MX and 9-11 PM ET = 8-10 PM MX; the day is left as the tile gives it ('Then'), not stated"
  },
  {
   "text": "Tres ondas de choque y más variantes de espíritus infinitos en todos los cofres",
   "source": "news.json",
   "match": [
    "with three Shockwaves and boosted rates of Infinite Sprite variants in all chests"
   ],
   "visual": "es-419 calls Sprites 'espíritus' (Dec 11 short); 'boosted rates' = more of them in chests"
  }
 ]
});

/* LA TIENDITA BAD · noticia del juego: Horas infinitas este sábado (en español en el feed es-419 del 1 ene). Facts: sources/news.json; the times checked against the English copy, sources/news-en.json. */
window.SCENE = TPL.news({
 "kicker": "NOTICIAS DEL JUEGO",
 "hook": [
  "¡3 GRANADAS",
  "DE CHOQUE!"
 ],
 "hookY": 760,
 "tile": "Horas infinitas este sábado",
 "tileSize": 58,
 "quoteSize": 38,
 "quote": [
  {
   "p": 1,
   "text": "Las horas infinitas llegan a Batalla campal y Batalla campal en primera persona este sábado…"
  },
  {
   "p": 2,
   "text": "Entra en acción con tres granadas de choque y encuentra variantes de espíritu congelado con tasas de aparición aumentadas en todos los cofres."
  }
 ],
 "points": [
  {
   "p": 3,
   "label": "SÁBADO 2 DE ENERO · HORA DE MÉXICO",
   "text": "1 a 3 PM y 8 a 10 PM"
  },
  {
   "p": 4,
   "label": "EMPIEZAS CON",
   "text": "3 granadas de choque"
  },
  {
   "p": 5,
   "label": "EN TODOS LOS COFRES",
   "text": "Más variantes de espíritu congelado"
  }
 ],
 "caption": "Noticia nueva en Fortnite: Horas infinitas este sábado 2 de enero en Batalla campal y Batalla campal en primera persona, de 1 a 3 PM y de 8 a 10 PM, hora de México ⏰ Empiezas con tres granadas de choque y salen más variantes de espíritu congelado en todos los cofres\n¿Vas a jugar el sábado? 👇\nUsa el código BAD en la tienda de objetos 💛\n#fortnite #noticiasfortnite #fortniteespañol #EpicPartner",
 "claims": [
  {
   "text": "Noticia del juego: «Horas infinitas este sábado» (cita textual)",
   "source": "news.json",
   "match": [
    "\"title\": \"Horas infinitas este sábado\"",
    "\"body\": \"Las horas infinitas llegan a Batalla campal y Batalla campal en primera persona este sábado de 16:00 a 18:00 AR o de 13:00 a 15:00 MX, y de 22:00 a 1:00 AR o 20:00 a 22:00 MX. Entra en acción con tres granadas de choque y encuentra variantes de espíritu congelado con tasas de aparición aumentadas en todos los cofres.\""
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
   "text": "Noticia nueva hoy: el feed del 1 de enero (no estaba en el del 31 de diciembre)",
   "source": "news.json",
   "match": [
    "\"date\": \"2027-01-01T14:00:30Z\""
   ],
   "visual": "fetch_sources.py lists the tile under news_added against the Dec 31 feed; its title and id are in no earlier news.json in the repository's history"
  },
  {
   "text": "Las Horas infinitas llegan a Batalla campal y Batalla campal en primera persona este sábado",
   "source": "news.json",
   "match": [
    "Las horas infinitas llegan a Batalla campal y Batalla campal en primera persona este sábado"
   ]
  },
  {
   "text": "Sábado 2 de enero",
   "source": "news.json",
   "match": [
    "\"date\": \"2027-01-01T14:00:30Z\"",
    "este sábado"
   ],
   "visual": "the tile is new in the Fri Jan 1, 2027 feed, so 'este sábado' is Sat Jan 2; the English copy says 'this Saturday' too"
  },
  {
   "text": "De 1 a 3 PM y de 8 a 10 PM, hora de México",
   "source": "news.json",
   "match": [
    "13:00 a 15:00 MX",
    "20:00 a 22:00 MX"
   ],
   "visual": "only the Mexico times are used and the times are left out of the on-screen quote: the tile's Argentina time for the second window ('22:00 a 1:00 AR') is three hours long and doesn't match its own '20:00 a 22:00 MX' (that is 23:00-1:00 AR); the English copy (news-en.json) confirms the Mexico times"
  },
  {
   "text": "El mismo aviso en inglés: de 2 a 4 PM y de 9 a 11 PM ET (1 a 3 PM y 8 a 10 PM en México)",
   "source": "news-en.json",
   "match": [
    "Infinite Hours arrive this Saturday, 2-4 PM ET and 9-11 PM ET, in Battle Royale and Battle Royale First-Person!"
   ],
   "visual": "ET (UTC-5) is one hour ahead of Mexico City (UTC-6)"
  },
  {
   "text": "En esos horarios empiezas la partida con tres granadas de choque",
   "source": "news.json",
   "match": [
    "Entra en acción con tres granadas de choque"
   ],
   "visual": "the English copy: 'Drop in with three Shockwaves'"
  },
  {
   "text": "Salen más variantes de espíritu congelado en todos los cofres",
   "source": "news.json",
   "match": [
    "encuentra variantes de espíritu congelado con tasas de aparición aumentadas en todos los cofres"
   ],
   "visual": "'tasas de aparición aumentadas' = they turn up more often; the English copy: 'boosted rates of Frozen Sprite variants in all chests'"
  }
 ]
});

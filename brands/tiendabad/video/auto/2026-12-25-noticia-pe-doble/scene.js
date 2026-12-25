/* LA TIENDITA BAD · noticia del juego: Doble de PE y Horas infinitas (en español en el feed es-419 del 25 dic). Facts: sources/news.json. */
window.SCENE = TPL.news({
 "kicker": "NOTICIAS DEL JUEGO",
 "hook": [
  "¡DOBLE DE PE",
  "ESTE SÁBADO!"
 ],
 "hookY": 820,
 "tile": "Doble de PE y Horas infinitas",
 "tileSize": 54,
 "quoteSize": 34,
 "quote": [
  {
   "p": 1,
   "text": "¡Consigue el doble de PE en Batalla campal, Batalla campal en primera persona y Fortnite: Recarga"
  },
  {
   "p": 2,
   "text": "desde el sábado a las 11:00 AR y 8:00 MX hasta el domingo a la misma hora!"
  },
  {
   "p": 3,
   "text": "Luego, salta a las Horas infinitas en Batalla campal y Batalla campal en primera persona con tres granadas de choque y probabilidades aumentadas de obtener variantes de espíritu infinito en todos los cofres"
  }
 ],
 "points": [
  {
   "p": 5,
   "label": "HORAS INFINITAS · HORA DE MÉXICO",
   "text": "1 a 3 PM y 8 a 10 PM"
  },
  {
   "p": 6,
   "label": "DOBLE DE PE · HORA DE MÉXICO",
   "text": "Sáb 26, 8 AM · 24 horas"
  },
  {
   "p": 7,
   "label": "EN TODOS LOS COFRES",
   "text": "Más variantes de espíritu infinito"
  }
 ],
 "caption": "Noticia nueva en Fortnite: doble de PE en Batalla campal, Batalla campal en primera persona y Recarga, del sábado 26 de diciembre a las 8 AM al domingo 27 a las 8 AM, hora de México ⏰ Luego, Horas infinitas en Batalla campal y en primera persona, de 1 a 3 PM y de 8 a 10 PM, con tres granadas de choque y más variantes de espíritu infinito en todos los cofres\n¿Vas a jugar este fin de semana? 👇\nUsa el código BAD en la tienda de objetos 💛\n#fortnite #noticiasfortnite #fortniteespañol #EpicPartner",
 "claims": [
  {
   "text": "Noticia del juego: «Doble de PE y Horas infinitas» (cita textual)",
   "source": "news.json",
   "match": [
    "\"title\": \"Doble de PE y Horas infinitas\"",
    "\"body\": \"¡Consigue el doble de PE en Batalla campal, Batalla campal en primera persona y Fortnite: Recarga desde el sábado a las 11:00 AR y 8:00 MX hasta el domingo a la misma hora!Luego, salta a las Horas infinitas en Batalla campal y Batalla campal en primera persona con tres granadas de choque y probabilidades aumentadas de obtener variantes de espíritu infinito en todos los cofres, de 16:00 a 18:00 AR o 13:00 a 15:00 MX y de 22:00 a 1:00 AR o 20:00 a 22:00 MX.\""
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
   "text": "Doble de PE en Batalla campal, Batalla campal en primera persona y Recarga",
   "source": "news.json",
   "match": [
    "¡Consigue el doble de PE en Batalla campal, Batalla campal en primera persona y Fortnite: Recarga"
   ],
   "visual": "Epic's own es-419 names, quoted as the tile gives them ('Fortnite: Recarga' shortened to Recarga in the caption)"
  },
  {
   "text": "Del sábado 26 de diciembre a las 8 AM al domingo 27 a las 8 AM, hora de México (24 horas)",
   "source": "news.json",
   "match": [
    "desde el sábado a las 11:00 AR y 8:00 MX hasta el domingo a la misma hora!"
   ],
   "visual": "the tile is new in the Fri Dec 25, 2026 feed, so Saturday is Dec 26 and Sunday Dec 27; 8:00 MX to the same hour Sunday is 24 hours; 11:00 AR (UTC-3) = 8:00 MX (UTC-6), and the English feed's copy of the tile (fetched 17:11 UTC) says 9 AM ET Saturday to 9 AM ET Sunday, the same instant"
  },
  {
   "text": "Luego, Horas infinitas en Batalla campal y en primera persona, con tres granadas de choque y más probabilidades de obtener variantes de espíritu infinito en todos los cofres",
   "source": "news.json",
   "match": [
    "Luego, salta a las Horas infinitas en Batalla campal y Batalla campal en primera persona con tres granadas de choque y probabilidades aumentadas de obtener variantes de espíritu infinito en todos los cofres"
   ],
   "visual": "the day is left as the tile gives it ('Luego'), not stated; 'probabilidades aumentadas' = more of them in chests"
  },
  {
   "text": "Horas infinitas de 1 a 3 PM y de 8 a 10 PM, hora de México",
   "source": "news.json",
   "match": [
    "13:00 a 15:00 MX",
    "20:00 a 22:00 MX"
   ],
   "visual": "only the Mexico times are used: the tile's Argentina time for the second window ('22:00 a 1:00 AR') is three hours long and does not match its own '20:00 a 22:00 MX' (that is 23:00-1:00 AR); the English feed's copy (2-4 PM ET and 9-11 PM ET) confirms 1-3 PM and 8-10 PM MX"
  }
 ]
});

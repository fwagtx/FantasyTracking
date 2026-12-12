/* LA TIENDITA BAD · noticia del juego: Atuendos de Drake (volvió al feed es-419 el 12 dic). Facts: sources/news.json, sources/shop.json. */
window.SCENE = TPL.news({
 "kicker": "NOTICIAS DEL JUEGO",
 "hook": [
  "¿DRAKE SIGUE",
  "EN FORTNITE?"
 ],
 "hookY": 600,
 "hookSize": 70,
 "tile": "Atuendos de Drake",
 "quote": [
  {
   "p": 1,
   "text": "¡Drizzy sigue en la cima!"
  },
  {
   "p": 2,
   "text": "Vístete para el éxito con los atuendos Drizzy, The Boy y Drake,"
  },
  {
   "p": 3,
   "text": "cada uno con opciones de estilo personalizables."
  }
 ],
 "points": [
  {
   "p": 4,
   "label": "EN LA TIENDA HASTA EL",
   "text": "26 de diciembre"
  },
  {
   "p": 5,
   "label": "DRAKE",
   "text": "1800 pavos"
  },
  {
   "p": 6,
   "label": "THE BOY Y DRIZZY",
   "text": "1500 pavos cada uno"
  }
 ],
 "caption": "Noticia de Fortnite: ¡Drizzy sigue en la cima! 🦉 Según el juego, los atuendos Drizzy, The Boy y Drake tienen opciones de estilo personalizables, y los tres siguen en la tienda hasta el 26 de diciembre: Drake cuesta 1800 pavos, y The Boy y Drizzy, 1500 cada uno\n¿Cuál es tu favorito? 👇\nUsa el código BAD en la tienda de objetos 💛\n#fortnite #noticiasfortnite #fortniteespañol #EpicPartner",
 "claims": [
  {
   "text": "Noticia del juego: «Atuendos de Drake» (cita textual)",
   "source": "news.json",
   "match": [
    "\"title\": \"Atuendos de Drake\"",
    "¡Drizzy sigue en la cima! Vístete para el éxito con los atuendos Drizzy, The Boy y Drake, cada uno con opciones de estilo personalizables."
   ]
  },
  {
   "text": "Los tres atuendos (Drake, The Boy y Drizzy) siguen en la tienda hasta el 26 de diciembre (están desde el 5 de diciembre)",
   "source": "shop.json",
   "match": [
    "\"devName\": \"[VIRTUAL]1 x Drake, 1 x Hotline Backbling for -1 MtxCurrency\", \"offerId\": \"v2:/cd0464a57396b4bb6fb55acd89d625ed76b42006deaaafe37448f2b45e927182\", \"inDate\": \"2026-12-05T00:00:00Z\", \"outDate\": \"2026-12-26T23:59:59.999Z\"",
    "\"devName\": \"[VIRTUAL]1 x The Boy, 1 x SINODA for -1 MtxCurrency\", \"offerId\": \"v2:/05eb0fd70c8230d1ceb31b738a98083c5433734cb246653a56b9c92581c001a7\", \"inDate\": \"2026-12-05T00:00:00Z\", \"outDate\": \"2026-12-26T23:59:59.999Z\"",
    "\"devName\": \"[VIRTUAL]1 x Drizzy, 1 x Daddy GOAT for -1 MtxCurrency\", \"offerId\": \"v2:/a2f0e90fa8f888ddf16e181127b2ff4d93f7849056721d30794571ca5e9768c3\", \"inDate\": \"2026-12-05T00:00:00Z\", \"outDate\": \"2026-12-26T23:59:59.999Z\""
   ],
   "visual": "outDate 2026-12-26T23:59:59.999Z UTC = Dec 26 in Mexico City; 'siguen' = in the shop since Dec 5"
  },
  {
   "text": "Drake cuesta 1800 pavos (el atuendo con su mochila)",
   "source": "shop.json",
   "match": [
    "\"regularPrice\": 1800, \"finalPrice\": 1800, \"devName\": \"[VIRTUAL]1 x Drake, 1 x Hotline Backbling for -1 MtxCurrency\""
   ]
  },
  {
   "text": "The Boy y Drizzy cuestan 1500 pavos cada uno (cada atuendo con su mochila)",
   "source": "shop.json",
   "match": [
    "\"regularPrice\": 1500, \"finalPrice\": 1500, \"devName\": \"[VIRTUAL]1 x The Boy, 1 x SINODA for -1 MtxCurrency\"",
    "\"regularPrice\": 1500, \"finalPrice\": 1500, \"devName\": \"[VIRTUAL]1 x Drizzy, 1 x Daddy GOAT for -1 MtxCurrency\""
   ]
  },
  {
   "text": "Cada uno tiene opciones de estilo personalizables",
   "source": "news.json",
   "match": [
    "cada uno con opciones de estilo personalizables"
   ]
  }
 ]
});

/* LA TIENDITA BAD · noticia del juego: El Festival de invierno comienza el 17 de diciembre (nueva en el feed es-419 del 15 dic). Facts: sources/news.json. */
window.SCENE = TPL.news({
 "kicker": "NOTICIAS DEL JUEGO",
 "hook": [
  "¿CUÁNDO EMPIEZA",
  "EL FESTIVAL",
  "DE INVIERNO?"
 ],
 "hookY": 660,
 "hookSize": 70,
 "tile": "El Festival de invierno comienza el 17 de diciembre",
 "tileSize": 54,
 "quote": [
  {
   "p": 1,
   "text": "¡Adorna los pasillos con espíritus animados!"
  },
  {
   "p": 2,
   "text": "El Festival de invierno comienza el 17 de diciembre,"
  },
  {
   "p": 3,
   "text": "con regalos que podrás abrir hasta el 8 de enero."
  }
 ],
 "points": [
  {
   "p": 4,
   "label": "EMPIEZA EL",
   "text": "17 de diciembre"
  },
  {
   "p": 5,
   "label": "¿QUÉ TRAE?",
   "text": "Regalos"
  },
  {
   "p": 6,
   "label": "ÁBRELOS HASTA EL",
   "text": "8 de enero"
  }
 ],
 "caption": "Noticia nueva en Fortnite: el Festival de invierno comienza el 17 de diciembre ❄️ Según el juego, trae regalos que podrás abrir hasta el 8 de enero 🎁\n¿Qué es lo que más esperas? 👇\nUsa el código BAD en la tienda de objetos 💛\n#fortnite #noticiasfortnite #fortniteespañol #EpicPartner",
 "claims": [
  {
   "text": "Noticia del juego: «El Festival de invierno comienza el 17 de diciembre», «¡Adorna los pasillos con espíritus animados! El Festival de invierno comienza el 17 de diciembre, con regalos que podrás abrir hasta el 8 de enero.» (cita textual)",
   "source": "news.json",
   "match": [
    "\"title\": \"El Festival de invierno comienza el 17 de diciembre\"",
    "\"body\": \"¡Adorna los pasillos con espíritus animados! El Festival de invierno comienza el 17 de diciembre, con regalos que podrás abrir hasta el 8 de enero.\""
   ]
  },
  {
   "text": "La noticia está en el feed del juego en español (es-419)",
   "source": "manifest.json",
   "match": [
    "https://fortnite-api.com/v2/news/br?language=es-419"
   ]
  },
  {
   "text": "El Festival de invierno empieza el 17 de diciembre",
   "source": "news.json",
   "match": [
    "El Festival de invierno comienza el 17 de diciembre"
   ]
  },
  {
   "text": "Trae regalos, y tienes hasta el 8 de enero para abrirlos",
   "source": "news.json",
   "match": [
    "con regalos que podrás abrir hasta el 8 de enero"
   ],
   "visual": "plain restatement of the tile's 'con regalos que podrás abrir hasta el 8 de enero'"
  }
 ]
});

/* LA TIENDITA BAD · noticia del juego: Post Malone está llegando (nueva en el feed del 10 dic). Facts: sources/news.json. */
window.SCENE = TPL.news({
 "kicker": "NOTICIAS DEL JUEGO",
 "hook": [
  "¿POST MALONE",
  "EN FORTNITE?"
 ],
 "hookY": 820,
 "hookSize": 70,
 "tile": "Post Malone está llegando",
 "quote": [
  {
   "p": 1,
   "text": "Las muchas eras de Post Malone"
  },
  {
   "p": 2,
   "text": "llegan a la isla el 10 de diciembre."
  }
 ],
 "points": [
  {
   "p": 3,
   "label": "CUÁNDO",
   "text": "Hoy, 10 de diciembre"
  },
  {
   "p": 4,
   "label": "QUÉ LLEGA",
   "text": "Sus muchas eras"
  },
  {
   "p": 5,
   "label": "LO QUE AÚN NO DICE",
   "text": "Qué trae y cuánto cuesta"
  }
 ],
 "caption": "Noticia de Fortnite: ¡Post Malone está llegando! 🎤 Según el juego, las muchas eras de Post Malone llegan a la isla el 10 de diciembre, o sea, hoy. Todavía no dice qué trae ni cuánto cuesta\n¿Qué era de Post Malone es tu favorita? 👇\nUsa el código BAD en la tienda de objetos 💛\n#fortnite #noticiasfortnite #fortniteespañol #EpicPartner",
 "claims": [
  {
   "text": "Noticia del juego: «Post Malone está llegando» (cita textual)",
   "source": "news.json",
   "match": [
    "\"title\": \"Post Malone está llegando\"",
    "Las muchas eras de Post Malone llegan a la isla el 10 de diciembre."
   ]
  },
  {
   "text": "Post Malone llega a la isla el 10 de diciembre: hoy, el día de esta publicación (1:00 PM CDMX del 10 dic)",
   "source": "news.json",
   "match": [
    "llegan a la isla el 10 de diciembre"
   ],
   "visual": "posted 2026-12-10 13:00 CDMX; no hour claimed"
  },
  {
   "text": "El juego habla de sus muchas eras",
   "source": "news.json",
   "match": [
    "Las muchas eras de Post Malone"
   ]
  },
  {
   "text": "Todavía no dice qué trae ni cuánto cuesta (ningún precio en la noticia)",
   "source": "news.json",
   "match": [
    "Las muchas eras de Post Malone llegan a la isla el 10 de diciembre."
   ],
   "absent": [
    "pavos",
    "precio"
   ],
   "visual": "the tile is one sentence: no items, no price"
  }
 ]
});

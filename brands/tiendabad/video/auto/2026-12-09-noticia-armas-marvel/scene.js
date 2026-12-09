/* LA TIENDITA BAD · noticia del juego: Botín digno de un héroe (nueva en el feed del 9 dic). Facts: sources/news.json. */
window.SCENE = TPL.news({
 "kicker": "NOTICIAS DEL JUEGO",
 "hook": [
  "¿ARMAS DE MARVEL",
  "EN FORTNITE?"
 ],
 "hookY": 820,
 "hookSize": 70,
 "tile": "Botín digno de un héroe",
 "quote": [
  {
   "p": 1,
   "text": "¡Las armas de Marvel llegaron al continente!"
  },
  {
   "p": 2,
   "text": "Busca el Rompetormentas de Thor, las cartas de Gambito y el visor de Cíclope."
  },
  {
   "p": 3,
   "text": "Úsalos para luchar por la victoria."
  }
 ],
 "points": [
  {
   "p": 4,
   "label": "THOR",
   "text": "El Rompetormentas"
  },
  {
   "p": 5,
   "label": "GAMBITO",
   "text": "Sus cartas"
  },
  {
   "p": 6,
   "label": "CÍCLOPE",
   "text": "Su visor"
  }
 ],
 "caption": "Noticia de Fortnite: ¡las armas de Marvel llegaron al continente! ⚡ Según el juego, busca el Rompetormentas de Thor, las cartas de Gambito y el visor de Cíclope, y úsalos para luchar por la victoria\n¿Cuál vas a buscar primero? 👇\nUsa el código BAD en la tienda de objetos 💛\n#fortnite #noticiasfortnite #fortniteespañol #EpicPartner",
 "claims": [
  {
   "text": "Noticia del juego: «Botín digno de un héroe» (cita textual)",
   "source": "news.json",
   "match": [
    "\"title\": \"Botín digno de un héroe\"",
    "¡Las armas de Marvel llegaron al continente! Busca el Rompetormentas de Thor, las cartas de Gambito y el visor de Cíclope. Úsalos para luchar por la victoria."
   ]
  },
  {
   "text": "Las armas de Marvel ya están en el continente (la noticia está en el feed de hoy)",
   "source": "news.json",
   "match": [
    "¡Las armas de Marvel llegaron al continente!"
   ]
  },
  {
   "text": "El juego nombra tres armas de Marvel: el Rompetormentas de Thor, las cartas de Gambito y el visor de Cíclope",
   "source": "news.json",
   "match": [
    "Busca el Rompetormentas de Thor, las cartas de Gambito y el visor de Cíclope."
   ],
   "visual": "'nombra tres' = the tile lists three; no claim that there are only three"
  },
  {
   "text": "Úsalos para luchar por la victoria",
   "source": "news.json",
   "match": [
    "Úsalos para luchar por la victoria."
   ]
  }
 ]
});

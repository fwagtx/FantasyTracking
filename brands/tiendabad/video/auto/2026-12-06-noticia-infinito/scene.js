/* LA TIENDITA BAD · noticia del juego: Gana para convertirte en un infinito (nueva en el feed del 6 dic). Facts: sources/news.json. */
window.SCENE = TPL.news({
 "kicker": "NOTICIAS DEL JUEGO",
 "hook": [
  "¿QUÉ ES SER",
  "UN INFINITO?"
 ],
 "hookY": 820,
 "tile": "Gana para convertirte en un infinito",
 "tileSize": 54,
 "quoteSize": 38,
 "quote": [
  {
   "p": 1,
   "text": "Consigue una victoria para convertirte en un infinito"
  },
  {
   "p": 2,
   "text": "y luego invade una partida en curso con el mismo equipamiento y escudos ligeramente aumentados."
  },
  {
   "p": 3,
   "text": "Cada victoria aumenta tu nivel de infinito."
  }
 ],
 "points": [
  {
   "p": 4,
   "label": "GANAS UNA PARTIDA",
   "text": "Te conviertes en un infinito"
  },
  {
   "p": 5,
   "label": "CON EL MISMO EQUIPAMIENTO",
   "text": "Invades una partida ya empezada"
  },
  {
   "p": 6,
   "label": "AUNQUE DESCANSES ENTRE PARTIDAS",
   "text": "Tu racha sigue donde la dejaste"
  }
 ],
 "caption": "Noticia nueva en Fortnite: ¿qué es ser un infinito? ♾️ Según el juego: consigue una victoria para convertirte en un infinito y luego invade una partida en curso con el mismo equipamiento y escudos ligeramente aumentados. Cada victoria aumenta tu nivel de infinito, y tu racha sigue aunque descanses entre partidas\n¿Ya te convertiste en infinito? 👇\nUsa el código BAD en la tienda de objetos 💛\n#fortnite #noticiasfortnite #fortniteespañol #EpicPartner",
 "claims": [
  {
   "text": "Noticia del juego: «Gana para convertirte en un infinito» (cita textual)",
   "source": "news.json",
   "match": [
    "\"title\": \"Gana para convertirte en un infinito\"",
    "Consigue una victoria para convertirte en un infinito y luego invade una partida en curso con el mismo equipamiento y escudos ligeramente aumentados. Cada victoria aumenta tu nivel de infinito."
   ]
  },
  {
   "text": "Es noticia nueva: la nueva era empezó (está en el feed de hoy)",
   "source": "news.json",
   "match": [
    "¡Te damos la bienvenida a la próxima era!",
    "\"title\": \"Una nueva era comienza ahora\""
   ]
  },
  {
   "text": "Si ganas una partida, te conviertes en infinito",
   "source": "news.json",
   "match": [
    "Consigue una victoria para convertirte en un infinito"
   ]
  },
  {
   "text": "Luego invades otra partida que ya va empezada, con tu mismo equipamiento y un poco más de escudo",
   "source": "news.json",
   "match": [
    "luego invade una partida en curso con el mismo equipamiento y escudos ligeramente aumentados"
   ],
   "visual": "'una partida en curso' = a match already under way; 'escudos ligeramente aumentados' = slightly more shield"
  },
  {
   "text": "Cada victoria aumenta tu nivel de infinito",
   "source": "news.json",
   "match": [
    "Cada victoria aumenta tu nivel de infinito."
   ]
  },
  {
   "text": "Aunque descanses entre partidas, tu racha sigue justo donde la dejaste",
   "source": "news.json",
   "match": [
    "Siempre está bien tomarse un descanso entre partidas: tu racha continuará justo donde la dejaste."
   ]
  }
 ]
});

/* LA TIENDITA BAD · noticia del juego: Comienza una nueva era. Facts: sources/news.json. */
window.SCENE = TPL.news({
 "kicker": "NOTICIAS DEL JUEGO",
 "hook": [
  "¡LLEGA",
  "INFINITO!"
 ],
 "hookY": 820,
 "tile": "Comienza una nueva era",
 "tileSize": 54,
 "quote": [
  {
   "p": 1,
   "text": "¡Batalla campal evoluciona!"
  },
  {
   "p": 2,
   "text": "Prepárate para Infinito, el 5 de diciembre."
  }
 ],
 "points": [
  {
   "p": 3,
   "label": "SÁBADO 5 DE DICIEMBRE",
   "text": "Llega Infinito"
  },
  {
   "p": 4,
   "label": "EL MISMO DÍA · 13:00 MX",
   "text": "Termina el Capítulo 7 (evento Sin tiempo)"
  },
  {
   "p": 5,
   "label": "SI ENTRAS ANTES",
   "text": "1 de los 5 atuendos de capitanes dorados"
  }
 ],
 "caption": "Noticia nueva en Fortnite: «¡Batalla campal evoluciona! Prepárate para Infinito, el 5 de diciembre.» 🌀 Llega el sábado 5 de diciembre, el mismo día que se acaba el Capítulo 7 (evento Sin tiempo, 1 PM hora de México)\n¿Qué crees que traiga Infinito? 👇\nUsa el código BAD en la tienda de objetos 💛\n#fortnite #noticiasfortnite #fortniteespañol #EpicPartner",
 "claims": [
  {
   "text": "Noticia del juego: «Comienza una nueva era» (cita textual)",
   "source": "news.json",
   "match": [
    "\"title\": \"Comienza una nueva era\"",
    "\"body\": \"¡Batalla campal evoluciona! Prepárate para Infinito, el 5 de diciembre.\""
   ]
  },
  {
   "text": "El sábado 5 de diciembre llega Infinito",
   "source": "news.json",
   "match": [
    "Prepárate para Infinito, el 5 de diciembre."
   ],
   "visual": "December 5, 2026 is a Saturday"
  },
  {
   "text": "Ese mismo día se acaba el Capítulo 7, con el evento Sin tiempo a las 13:00, hora de México",
   "source": "news.json",
   "match": [
    "Sábado 5/12: Evento de final de capítulo",
    "la conclusión épica del Capítulo 7 de Batalla campal",
    "Únete al evento de final Sin tiempo antes de que empiece a las 13:00 MX"
   ]
  },
  {
   "text": "Si entras antes de que empiece, recibes un atuendo de capitán dorado que no tengas (1 de los 5)",
   "source": "news.json",
   "match": [
    "Únete al evento de final Sin tiempo antes de que empiece",
    "para recibir 1 de los 5 atuendos de capitanes dorados que todavía no hayas obtenido."
   ]
  }
 ]
});

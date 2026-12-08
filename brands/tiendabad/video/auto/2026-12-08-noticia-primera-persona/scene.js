/* LA TIENDITA BAD · noticia del juego: Mira la victoria de cerca (de vuelta en el feed del 8 dic; nunca contada). Facts: sources/news.json. */
window.SCENE = TPL.news({
 "kicker": "NOTICIAS DEL JUEGO",
 "hook": [
  "¿FORTNITE EN",
  "PRIMERA PERSONA?"
 ],
 "hookY": 820,
 "hookSize": 70,
 "tile": "Mira la victoria de cerca",
 "quoteSize": 38,
 "quote": [
  {
   "p": 1,
   "text": "Batalla campal en primera persona es un modo de cero construcción por tiempo limitado"
  },
  {
   "p": 2,
   "text": "que se juega totalmente desde atrás de la mira."
  },
  {
   "p": 3,
   "text": "Deslízate hacia cobertura, trepa cornisas y conviértete en infinito de una forma nueva."
  }
 ],
 "points": [
  {
   "p": 4,
   "label": "TODA LA PARTIDA",
   "text": "En primera persona, desde la mira"
  },
  {
   "p": 5,
   "label": "CERO CONSTRUCCIÓN",
   "text": "Aquí no se construye"
  },
  {
   "p": 6,
   "label": "POR TIEMPO LIMITADO",
   "text": "Pruébalo mientras esté disponible"
  }
 ],
 "caption": "Noticia de Fortnite: Batalla campal en primera persona 👀 Según el juego, es un modo de cero construcción por tiempo limitado que se juega totalmente desde atrás de la mira. Deslízate hacia cobertura, trepa cornisas y conviértete en infinito de una forma nueva\n¿Ya lo probaste? 👇\nUsa el código BAD en la tienda de objetos 💛\n#fortnite #noticiasfortnite #fortniteespañol #EpicPartner",
 "claims": [
  {
   "text": "Noticia del juego: «Mira la victoria de cerca» (cita textual)",
   "source": "news.json",
   "match": [
    "\"title\": \"Mira la victoria de cerca\"",
    "Batalla campal en primera persona es un modo de cero construcción por tiempo limitado que se juega totalmente desde atrás de la mira. Deslízate hacia cobertura, trepa cornisas y conviértete en infinito de una forma nueva."
   ]
  },
  {
   "text": "El modo está en el juego ahora: la noticia de la nueva era invita a probarlo",
   "source": "news.json",
   "match": [
    "\"title\": \"Una nueva era comienza ahora\"",
    "prueba el modo por tiempo limitado de Batalla campal en primera persona"
   ]
  },
  {
   "text": "Juegas toda la partida en primera persona, desde atrás de la mira",
   "source": "news.json",
   "match": [
    "Batalla campal en primera persona",
    "se juega totalmente desde atrás de la mira"
   ],
   "visual": "'se juega totalmente desde atrás de la mira' = the whole match is played from behind the sights (first person)"
  },
  {
   "text": "Aquí no se construye: es de cero construcción",
   "source": "news.json",
   "match": [
    "es un modo de cero construcción"
   ]
  },
  {
   "text": "Es por tiempo limitado (sin fecha de fin: el juego no la da)",
   "source": "news.json",
   "match": [
    "un modo de cero construcción por tiempo limitado"
   ]
  }
 ]
});

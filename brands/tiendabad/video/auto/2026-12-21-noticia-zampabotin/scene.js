/* LA TIENDITA BAD · noticia del juego: Abre cuatro regalos para Zampabotín (en español en el feed es-419 del 21 dic). Facts: sources/news.json. */
window.SCENE = TPL.news({
 "kicker": "NOTICIAS DEL JUEGO",
 "hook": [
  "¿CÓMO SE CONSIGUE",
  "ZAMPABOTÍN?"
 ],
 "hookY": 650,
 "hookSize": 66,
 "tile": "Abre cuatro regalos para Zampabotín",
 "tileSize": 54,
 "quoteSize": 40,
 "quote": [
  {
   "p": 1,
   "text": "¡Es la temporada de Zampabotín!"
  },
  {
   "p": 2,
   "text": "Abre cuatro regalos en la cabaña del Festival de invierno"
  },
  {
   "p": 3,
   "text": "para desbloquear el atuendo Zampabotín."
  }
 ],
 "points": [
  {
   "p": 4,
   "label": "DÓNDE",
   "text": "La cabaña del Festival de invierno"
  },
  {
   "p": 5,
   "label": "QUÉ HACER",
   "text": "Abre cuatro regalos"
  },
  {
   "p": 6,
   "label": "DESBLOQUEAS",
   "text": "El atuendo Zampabotín"
  }
 ],
 "caption": "Noticia nueva en Fortnite: ¡es la temporada de Zampabotín! 🎄 Abre cuatro regalos en la cabaña del Festival de invierno para desbloquear el atuendo Zampabotín\n¿Ya lo desbloqueaste? 👇\nUsa el código BAD en la tienda de objetos 💛\n#fortnite #noticiasfortnite #fortniteespañol #EpicPartner",
 "claims": [
  {
   "text": "Noticia del juego: «Abre cuatro regalos para Zampabotín» (cita textual)",
   "source": "news.json",
   "match": [
    "\"title\": \"Abre cuatro regalos para Zampabotín\"",
    "\"body\": \"¡Es la temporada de Zampabotín! Abre cuatro regalos en la cabaña del Festival de invierno para desbloquear el atuendo Zampabotín.\""
   ]
  },
  {
   "text": "Salió en español en el juego (feed es-419), así que se cita tal cual",
   "source": "manifest.json",
   "match": [
    "https://fortnite-api.com/v2/news/br?language=es-419"
   ]
  },
  {
   "text": "Dónde: la cabaña del Festival de invierno; qué hacer: abrir cuatro regalos; lo que desbloqueas: el atuendo Zampabotín",
   "source": "news.json",
   "match": [
    "Abre cuatro regalos en la cabaña del Festival de invierno para desbloquear el atuendo Zampabotín"
   ],
   "visual": "the three takeaways only restate the tile; no date, price or 'gratis' is claimed (the tile gives none)"
  }
 ]
});

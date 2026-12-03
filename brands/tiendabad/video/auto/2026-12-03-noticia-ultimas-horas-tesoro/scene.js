/* LA TIENDITA BAD · noticia del juego: Final Treasure Hours This Saturday (en inglés en el feed es-419). Facts: sources/news.json. */
window.SCENE = TPL.news({
 "kicker": "NOTICIAS DEL JUEGO",
 "hook": [
  "¡ÚLTIMAS HORAS",
  "DEL TESORO!"
 ],
 "hookY": 820,
 "tile": "Final Treasure Hours This Saturday",
 "tileSize": 54,
 "quoteSize": 38,
 "quote": [
  {
   "p": 1,
   "text": "From 11:20am ET - 1:20pm ET, culminating in the Out of Time chapter Finale,"
  },
  {
   "p": 2,
   "text": "the final Treasure Hours will have these boosted drop rates:"
  },
  {
   "p": 3,
   "text": "10x Pirate Shop Access, 20x Gold Outfits (10x w/ 2x Golden Week Boost), and 10x Gold Vehicles!"
  }
 ],
 "points": [
  {
   "p": 4,
   "label": "SÁBADO 5 DE DICIEMBRE",
   "text": "Horas del Tesoro: 10:20 AM a 12:20 PM (MX)"
  },
  {
   "p": 5,
   "label": "TIENDA PIRATA ×10",
   "text": "Atuendos dorados ×20, vehículos dorados ×10"
  },
  {
   "p": 6,
   "label": "1:00 PM (MX)",
   "text": "Evento final del capítulo: Sin tiempo"
  }
 ],
 "caption": "Noticia nueva en Fortnite (salió en inglés): las últimas Horas del Tesoro son este sábado 5 de diciembre, de 10:20 AM a 12:20 PM hora de México, y a la 1 PM es el evento final del capítulo, Sin tiempo ⏰ Tienda Pirata ×10, atuendos dorados ×20 y vehículos dorados ×10\n¿Vas a jugar el sábado? 👇\nUsa el código BAD en la tienda de objetos 💛\n#fortnite #noticiasfortnite #fortniteespañol #EpicPartner",
 "claims": [
  {
   "text": "Noticia del juego: «Final Treasure Hours This Saturday» (cita textual)",
   "source": "news.json",
   "match": [
    "\"title\": \"Final Treasure Hours This Saturday\"",
    "\"body\": \"From 11:20am ET - 1:20pm ET, culminating in the Out of Time chapter Finale, the final Treasure Hours will have these boosted drop rates: 10x Pirate Shop Access, 20x Gold Outfits (10x w/ 2x Golden Week Boost), and 10x Gold Vehicles!\""
   ]
  },
  {
   "text": "Salió en inglés en el juego en español (la noticia está así en el feed es-419)",
   "source": "manifest.json",
   "match": [
    "https://fortnite-api.com/v2/news/br?language=es-419"
   ]
  },
  {
   "text": "Este sábado 5 de diciembre, de 10:20 AM a 12:20 PM hora de México (dos horas)",
   "source": "news.json",
   "match": [
    "Final Treasure Hours This Saturday",
    "From 11:20am ET - 1:20pm ET",
    "que arranca con una aventura preliminar a las 12:20 MX"
   ],
   "visual": "the Saturday after Thu Dec 3, 2026 is Dec 5; in December ET is UTC-5 and Mexico City UTC-6, so 11:20am-1:20pm ET = 10:20 AM-12:20 PM MX (2 hours), and Epic's es-419 tile starts the finale's pre-show at 12:20 MX, where the Treasure Hours end"
  },
  {
   "text": "Hasta que arranca el final del capítulo",
   "source": "news.json",
   "match": [
    "culminating in the Out of Time chapter Finale",
    "la conclusión épica del Capítulo 7 de Batalla campal, que arranca con una aventura preliminar a las 12:20 MX"
   ]
  },
  {
   "text": "Las últimas Horas del Tesoro, con probabilidades aumentadas: Tienda Pirata ×10, atuendos dorados ×20, vehículos dorados ×10",
   "source": "news.json",
   "match": [
    "the final Treasure Hours will have these boosted drop rates: 10x Pirate Shop Access, 20x Gold Outfits (10x w/ 2x Golden Week Boost), and 10x Gold Vehicles!"
   ]
  },
  {
   "text": "A la 1 de la tarde (13:00 MX), el evento final del capítulo: Sin tiempo",
   "source": "news.json",
   "match": [
    "Únete al evento de final Sin tiempo antes de que empiece a las 13:00 MX",
    "Out of Time chapter Finale"
   ],
   "visual": "Out of Time is the English name of the Sin tiempo finale (this tile: 'Out of Time chapter Finale'; the es-419 tile: 'evento de final Sin tiempo')"
  }
 ]
});

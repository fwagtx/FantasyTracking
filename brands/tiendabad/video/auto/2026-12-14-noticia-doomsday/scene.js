/* LA TIENDITA BAD · noticia del juego: Doomsday Arrives December 17 (nueva en el feed es-419 del 14 dic, en inglés). Facts: sources/news.json. */
window.SCENE = TPL.news({
 "kicker": "NOTICIAS DEL JUEGO",
 "hook": [
  "¿VENGADORES",
  "O DOCTOR DOOM?"
 ],
 "hookY": 950,
 "hookSize": 70,
 "tile": "Doomsday Arrives December 17",
 "tileSize": 54,
 "quote": [
  {
   "p": 1,
   "text": "Marvel's heroes and villains clash in Reload on December 17!"
  },
  {
   "p": 2,
   "text": "Join the mighty Avengers or side with the sinister Doctor Doom to earn unique faction loot."
  }
 ],
 "points": [
  {
   "p": 3,
   "label": "DOOMSDAY LLEGA A RELOAD EL",
   "text": "17 de diciembre"
  },
  {
   "p": 4,
   "label": "ELIGE TU BANDO",
   "text": "Vengadores o\u00a0Doctor\u00a0Doom"
  },
  {
   "p": 5,
   "label": "PARA GANAR",
   "text": "Botín único de facción"
  }
 ],
 "caption": "Noticia nueva en Fortnite (salió en inglés): «Doomsday Arrives December 17», o sea, Doomsday llega el 17 de diciembre 💥 Los héroes y villanos de Marvel se enfrentan en Reload: únete a los poderosos Vengadores o ponte del lado del siniestro Doctor Doom para ganar botín único de facción\n¿Tú con quién te vas? 👇\nUsa el código BAD en la tienda de objetos 💛\n#fortnite #noticiasfortnite #fortniteespañol #EpicPartner",
 "claims": [
  {
   "text": "Noticia del juego: «Doomsday Arrives December 17», «Marvel's heroes and villains clash in Reload on December 17! Join the mighty Avengers or side with the sinister Doctor Doom to earn unique faction loot.» (cita textual)",
   "source": "news.json",
   "match": [
    "\"title\": \"Doomsday Arrives December 17\"",
    "\"body\": \"Marvel's heroes and villains clash in Reload on December 17! Join the mighty Avengers or side with the sinister Doctor Doom to earn unique faction loot.\""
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
   "text": "Doomsday llega el 17 de diciembre: los héroes y villanos de Marvel se enfrentan en Reload el 17 de diciembre",
   "source": "news.json",
   "match": [
    "Doomsday Arrives December 17",
    "Marvel's heroes and villains clash in Reload on December 17!"
   ],
   "visual": "translation of the tile's English title and first sentence"
  },
  {
   "text": "Únete a los poderosos Vengadores o ponte del lado del siniestro Doctor Doom para ganar botín único de facción",
   "source": "news.json",
   "match": [
    "Join the mighty Avengers or side with the sinister Doctor Doom to earn unique faction loot."
   ],
   "visual": "translation of the tile's second sentence ('Avengers' is 'Vengadores' in Latin American Spanish)"
  }
 ]
});

/* LA TIENDITA BAD · noticia del juego: Conquista territorios emblemáticos (nueva en el feed es-419 del 17 dic). Facts: sources/news.json. */
window.SCENE = TPL.news({
 "kicker": "NOTICIAS DEL JUEGO",
 "hook": [
  "¿QUÉ LUGARES",
  "TRAE FORTNITE",
  "RECARGA?"
 ],
 "hookY": 660,
 "hookSize": 70,
 "tile": "Conquista territorios emblemáticos",
 "tileSize": 54,
 "quote": [
  {
   "p": 1,
   "text": "¡Los héroes de Marvel y las fuerzas de Doctor Doom se enfrentan por el control de Fortnite: Recarga!"
  },
  {
   "p": 2,
   "text": "Descubre y combate en una variedad de ubicaciones clásicas y totalmente nuevas,"
  },
  {
   "p": 3,
   "text": "como Castillo de Doom, Mansión X y Ciudad Bigtown."
  }
 ],
 "points": [
  {
   "p": 4,
   "label": "SE ENFRENTAN",
   "text": "Marvel vs. Doctor Doom"
  },
  {
   "p": 5,
   "label": "POR EL CONTROL DE",
   "text": "Fortnite: Recarga"
  },
  {
   "p": 6,
   "label": "LUGARES CLÁSICOS Y NUEVOS, COMO",
   "text": "Castillo de Doom, Mansión X y Ciudad Bigtown"
  }
 ],
 "caption": "Noticia nueva en Fortnite: los héroes de Marvel y las fuerzas de Doctor Doom se enfrentan por el control de Fortnite: Recarga 💥 Según el juego, hay ubicaciones clásicas y totalmente nuevas, como Castillo de Doom, Mansión X y Ciudad Bigtown 🏰\n¿Dónde vas a caer primero? 👇\nUsa el código BAD en la tienda de objetos 💛\n#fortnite #noticiasfortnite #fortniteespañol #EpicPartner",
 "claims": [
  {
   "text": "Noticia del juego: «Conquista territorios emblemáticos», «¡Los héroes de Marvel y las fuerzas de Doctor Doom se enfrentan por el control de Fortnite: Recarga! Descubre y combate en una variedad de ubicaciones clásicas y totalmente nuevas, como Castillo de Doom, Mansión X y Ciudad Bigtown.» (cita textual)",
   "source": "news.json",
   "match": [
    "\"title\": \"Conquista territorios emblemáticos\"",
    "\"body\": \"¡Los héroes de Marvel y las fuerzas de Doctor Doom se enfrentan por el control de Fortnite: Recarga! Descubre y combate en una variedad de ubicaciones clásicas y totalmente nuevas, como Castillo de Doom, Mansión X y Ciudad Bigtown.\""
   ]
  },
  {
   "text": "La noticia está en el feed del juego en español (es-419)",
   "source": "manifest.json",
   "match": []
  },
  {
   "text": "Los héroes de Marvel y las fuerzas de Doctor Doom se enfrentan por el control de Fortnite: Recarga",
   "source": "news.json",
   "match": [
    "Los héroes de Marvel y las fuerzas de Doctor Doom se enfrentan por el control de Fortnite: Recarga"
   ]
  },
  {
   "text": "Hay ubicaciones clásicas y nuevas, como Castillo de Doom, Mansión X y Ciudad Bigtown",
   "source": "news.json",
   "match": [
    "ubicaciones clásicas y totalmente nuevas, como Castillo de Doom, Mansión X y Ciudad Bigtown"
   ],
   "visual": "plain restatement of the tile's 'ubicaciones clásicas y totalmente nuevas, como Castillo de Doom, Mansión X y Ciudad Bigtown'"
  }
 ]
});

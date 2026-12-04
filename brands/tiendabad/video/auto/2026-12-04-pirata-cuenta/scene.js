/* LA TIENDITA BAD · Tienda Pirata diaria (cuenta). Facts: sources/. */
window.SCENE = TPL.guide({
 "kicker": "TIENDA PIRATA",
 "title": [
  "¡Queda 1 día!",
  "para encontrarla 🏴‍☠️"
 ],
 "coin": [
  "QUEDA",
  "1 DÍA"
 ],
 "facts": [
  {
   "p": 1,
   "label": "TERMINA",
   "text": "5 de diciembre"
  },
  {
   "p": 2,
   "label": "PROBABILIDAD",
   "text": "1 en 137 500 por cofre"
  },
  {
   "p": 3,
   "label": "DATO DEL DÍA",
   "text": "Mañana: últimas Horas del Tesoro"
  },
  {
   "p": 4,
   "label": "HORA CDMX · ×10",
   "text": "10:20 AM a 12:20 PM"
  }
 ],
 "caption": "¡Mañana es el último día para encontrar la Tienda Pirata! 🏴‍☠️ La búsqueda termina el 5 de diciembre\nMañana: últimas Horas del Tesoro, de 10:20 AM a 12:20 PM (CDMX), con la Tienda Pirata ×10 ⏰\n¿Ya te salió? 👇\nUsa el código BAD en la tienda de objetos 💛\n#fortnite #tiendapirata #fortniteespañol #EpicPartner",
 "claims": [
  {
   "text": "La búsqueda termina el 5 de diciembre (hoy 2026-12-04: quedan 1 días)",
   "source": "vgc-odds-confirmed.json",
   "match": [
    "is set to end on December 5"
   ],
   "visual": "2026-12-04 to 2026-12-05 is 1 days"
  },
  {
   "text": "1 en 137 500 por cofre",
   "source": "vgc-odds-confirmed.json",
   "match": [
    "Pirate Shop Access – 1 in 137,500"
   ]
  },
  {
   "text": "Mañana (sábado 5 de diciembre): últimas Horas del Tesoro, 10:20 AM a 12:20 PM (CDMX), Tienda Pirata ×10",
   "source": "news.json",
   "match": [
    "Final Treasure Hours This Saturday",
    "From 11:20am ET - 1:20pm ET",
    "the final Treasure Hours",
    "10x Pirate Shop Access"
   ],
   "visual": "Epic's in-game news (es-419 feed, this tile in English); ET in December is UTC-5 and Mexico City UTC-6, so 11:20 AM - 1:20 PM ET is 10:20 AM - 12:20 PM CDMX"
  }
 ]
});

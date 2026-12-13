/* LA TIENDITA BAD · noticia del juego: Gesto Hotline Bling (nueva en el feed es-419 del 13 dic, en inglés). Facts: sources/news.json, sources/shop.json. */
window.SCENE = TPL.news({
 "kicker": "NOTICIAS DEL JUEGO",
 "hook": [
  "¿HOTLINE BLING",
  "EN FORTNITE?"
 ],
 "hookY": 950,
 "hookSize": 70,
 "tile": "Gesto Hotline Bling",
 "quote": [
  {
   "p": 1,
   "text": "It can only mean one thing..."
  }
 ],
 "points": [
  {
   "p": 3,
   "label": "GESTO HOTLINE BLING",
   "text": "500 pavos"
  },
  {
   "p": 4,
   "label": "EN LA TIENDA HASTA EL",
   "text": "26 de diciembre"
  },
  {
   "p": 5,
   "label": "LOTE DRAKE CON EL ATUENDO",
   "text": "2400 en vez de 3600"
  }
 ],
 "caption": "Noticia nueva en Fortnite (salió en inglés): «It can only mean one thing...», o sea, solo puede significar una cosa: el gesto Hotline Bling 📞 Es del conjunto Drake, cuesta 500 pavos y está en la tienda hasta el 26 de diciembre; también viene en el Lote Drake con el atuendo, 2400 pavos en vez de 3600\n¿Ya lo tienes? 👇\nUsa el código BAD en la tienda de objetos 💛\n#fortnite #noticiasfortnite #fortniteespañol #EpicPartner",
 "claims": [
  {
   "text": "Noticia del juego: «Gesto Hotline Bling», «It can only mean one thing...» (cita textual)",
   "source": "news.json",
   "match": [
    "\"title\": \"Gesto Hotline Bling\"",
    "\"body\": \"It can only mean one thing...\""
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
   "text": "El gesto Hotline Bling es del conjunto Drake",
   "source": "shop.json",
   "match": [
    "\"id\": \"EID_MowerSeemRide\", \"name\": \"Hotline Bling\"",
    "\"value\": \"Drake\", \"text\": \"Pieza del conjunto Drake.\""
   ]
  },
  {
   "text": "El gesto Hotline Bling cuesta 500 pavos",
   "source": "shop.json",
   "match": [
    "\"regularPrice\": 500, \"finalPrice\": 500, \"devName\": \"[VIRTUAL]1 x Hotline Bling for 500 MtxCurrency\""
   ]
  },
  {
   "text": "Está en la tienda hasta el 26 de diciembre (desde el 5 de diciembre)",
   "source": "shop.json",
   "match": [
    "\"devName\": \"[VIRTUAL]1 x Hotline Bling for 500 MtxCurrency\", \"offerId\": \"v2:/94ca77a4f7826582733eb8eb576a6137e91699b76f51997eaa83473518705484\", \"inDate\": \"2026-12-05T00:00:00Z\", \"outDate\": \"2026-12-26T23:59:59.999Z\""
   ],
   "visual": "outDate 2026-12-26T23:59:59.999Z UTC = Dec 26 (5:59 PM) in Mexico City"
  },
  {
   "text": "Lote Drake, con el atuendo de Drake y el gesto: 2400 pavos en vez de 3600, hasta el 26 de diciembre",
   "source": "shop.json",
   "match": [
    "\"name\": \"Lote Drake\"",
    "\"regularPrice\": 3600, \"finalPrice\": 2400, \"devName\": \"[VIRTUAL]1 x Drake, 1 x Hotline Backbling, 1 x Hotline Swing, 1 x Hotline Bling, 1 x TBD (SID_Placeholder_978) for -1 MtxCurrency\"",
    "\"devName\": \"[VIRTUAL]1 x Drake, 1 x Hotline Backbling, 1 x Hotline Swing, 1 x Hotline Bling, 1 x TBD (SID_Placeholder_978) for -1 MtxCurrency\", \"offerId\": \"v2:/6d608465588ccc87adf1506fc6a0ad45cce7ed6bfcf9c20163706ba16fbd69b9\", \"inDate\": \"2026-12-05T00:00:00Z\", \"outDate\": \"2026-12-26T23:59:59.999Z\""
   ]
  }
 ]
});

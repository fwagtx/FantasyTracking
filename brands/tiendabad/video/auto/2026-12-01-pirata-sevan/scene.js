/* LA TIENDITA BAD · Tienda Pirata diaria (sevan). Facts: sources/. */
window.SCENE = TPL.drop({
 "title": [
  "¡Se va HOY! ⏰",
  "¿y la Tienda Pirata? 🏴‍☠️"
 ],
 "cards": [
  {
   "name": "GM08",
   "img": "../../tiendabad/video/auto/2026-12-01-pirata-sevan/img/Character_StrideMiceDeep.png",
   "rarity": "icon"
  },
  {
   "name": "TB3",
   "img": "../../tiendabad/video/auto/2026-12-01-pirata-sevan/img/Character_StrideMiceGiant.png",
   "rarity": "icon"
  },
  {
   "name": "Base de cinco cuerdas",
   "img": "../../tiendabad/video/auto/2026-12-01-pirata-sevan/img/Backpack_StrideMice_Bass.png",
   "rarity": "icon"
  }
 ],
 "name": "Lote Daft Punk",
 "contents": "2 skins, 4 mochilas, 2 picos, 2 gestos, 2 envoltorios, 2 instrumentos y una pista de improvisación",
 "price": {
  "final": 3200,
  "regular": 7700
 },
 "when": "se va hoy · 6 PM (CDMX)",
 "tone": "last",
 "ask": [
  "¿Te lo",
  "llevarías?"
 ],
 "caption": "Se va HOY de la tienda ⏰ Lote Daft Punk: 3200 pavos (normalmente 7700)… y con la Tienda Pirata, 0 pavos 🏴‍☠️\n¿Te lo llevarías? 👇\nUsa el código BAD en la tienda de objetos 💛\n#fortnite #tiendapirata #tiendafortnite #EpicPartner",
 "claims": [
  {
   "text": "Lote Daft Punk: 3200 pavos (normalmente 7700) en la tienda de hoy (2026-12-01)",
   "source": "shop-entry.json",
   "match": [
    "Lote Daft Punk",
    "\"finalPrice\": 3200",
    "\"regularPrice\": 7700",
    "\"date\": \"2026-12-01T00:00:00Z\""
   ]
  },
  {
   "text": "Se va hoy a las 6 PM (CDMX): outDate 2026-12-01T23:59:59.999Z",
   "source": "shop-entry.json",
   "match": [
    "\"outDate\": \"2026-12-01T23:59:59.999Z\""
   ],
   "visual": "23:59 UTC is 5:59 PM in Mexico City (UTC-6): it leaves at the 6 PM reset"
  },
  {
   "text": "Trae 2 skins, 4 mochilas, 2 picos, 2 gestos, 2 envoltorios, 2 instrumentos y una pista de improvisación",
   "source": "shop-entry.json",
   "match": [
    "GM08",
    "TB3",
    "Get Lucky",
    "Around the World",
    "Base de cinco cuerdas",
    "Daft Punk doble mástil",
    "Base de cinco cuerdas",
    "Daft Punk doble mástil",
    "Batería dorada",
    "Batería plateada",
    "Daft Punk",
    "Futuro Daft Punk",
    "Base de cinco cuerdas",
    "Daft Punk doble mástil",
    "Get Lucky"
   ]
  },
  {
   "text": "Con la Tienda Pirata, todo lo que cuesta pavos es gratis por 14 días",
   "source": "vgc-odds-confirmed.json",
   "match": [
    "every single item in the Fortnite Shop which costs V-Bucks",
    "becomes entirely free to that player for the next 14 days"
   ]
  }
 ]
});

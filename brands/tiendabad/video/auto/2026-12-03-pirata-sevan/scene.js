/* LA TIENDITA BAD · Tienda Pirata diaria (sevan). Facts: sources/. */
window.SCENE = TPL.drop({
 "title": [
  "¡Se va HOY! ⏰",
  "¿y la Tienda Pirata? 🏴‍☠️"
 ],
 "cards": [
  {
   "name": "Asta",
   "img": "../../tiendabad/video/auto/2026-12-03-pirata-sevan/img/Character_MimicGlean.png",
   "rarity": "epic"
  },
  {
   "name": "Noelle",
   "img": "../../tiendabad/video/auto/2026-12-03-pirata-sevan/img/Character_SlumpAfter.png",
   "rarity": "epic"
  },
  {
   "name": "Yuno",
   "img": "../../tiendabad/video/auto/2026-12-03-pirata-sevan/img/Character_SwornSnout.png",
   "rarity": "epic"
  }
 ],
 "name": "Lote Black Clover",
 "contents": "3 skins, 4 mochilas, 3 picos y un envoltorio",
 "price": {
  "final": 3800,
  "regular": 5900
 },
 "when": "se va hoy · 6 PM (CDMX)",
 "tone": "last",
 "ask": [
  "¿Te lo",
  "llevarías?"
 ],
 "caption": "Se va HOY de la tienda ⏰ Lote Black Clover: 3800 pavos (normalmente 5900)… y con la Tienda Pirata, 0 pavos 🏴‍☠️\n¿Te lo llevarías? 👇\nUsa el código BAD en la tienda de objetos 💛\n#fortnite #tiendapirata #tiendafortnite #EpicPartner",
 "claims": [
  {
   "text": "Lote Black Clover: 3800 pavos (normalmente 5900) en la tienda de hoy (2026-12-03)",
   "source": "shop-entry.json",
   "match": [
    "Lote Black Clover",
    "\"finalPrice\": 3800",
    "\"regularPrice\": 5900",
    "\"date\": \"2026-12-03T00:00:00Z\""
   ]
  },
  {
   "text": "Se va hoy a las 6 PM (CDMX): outDate 2026-12-03T23:59:59.999Z",
   "source": "shop-entry.json",
   "match": [
    "\"outDate\": \"2026-12-03T23:59:59.999Z\""
   ],
   "visual": "23:59 UTC is 5:59 PM in Mexico City (UTC-6): it leaves at the 6 PM reset"
  },
  {
   "text": "Trae 3 skins, 4 mochilas, 3 picos y un envoltorio",
   "source": "shop-entry.json",
   "match": [
    "Asta",
    "Espada de Danma de Asta",
    "Alas de diablo de Asta",
    "Grimorio de Asta",
    "Noelle",
    "Varita de Noelle",
    "Grimorio de Noelle",
    "Yuno",
    "Espíritu de Bóreas",
    "Grimorio de Yuno",
    "Antimagia"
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

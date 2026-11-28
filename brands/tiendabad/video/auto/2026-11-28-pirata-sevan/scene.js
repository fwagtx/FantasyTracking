/* LA TIENDITA BAD · Tienda Pirata diaria (sevan). Facts: sources/. */
window.SCENE = TPL.drop({
 "title": [
  "¡Se va HOY! ⏰",
  "¿y la Tienda Pirata? 🏴‍☠️"
 ],
 "cards": [
  {
   "name": "Addison Rae",
   "img": "../../tiendabad/video/auto/2026-11-28-pirata-sevan/img/Character_SprintLuckSweat.png",
   "rarity": "icon"
  },
  {
   "name": "Addison Rae famosa",
   "img": "../../tiendabad/video/auto/2026-11-28-pirata-sevan/img/Character_SprintLuckSlaw.png",
   "rarity": "icon"
  },
  {
   "name": "Aquamarine la tortuga",
   "img": "../../tiendabad/video/auto/2026-11-28-pirata-sevan/img/Backpack_SprintLuckSweat.png",
   "rarity": "icon"
  }
 ],
 "name": "Lote Addison Rae",
 "contents": "2 skins, 3 mochilas, 3 picos, 2 gestos, un envoltorio y una pantalla de carga",
 "price": {
  "final": 3600,
  "regular": 7600
 },
 "when": "se va hoy · 6 PM (CDMX)",
 "tone": "last",
 "ask": [
  "¿Te lo",
  "llevarías?"
 ],
 "caption": "#EpicPartner Se va HOY de la tienda ⏰ Lote Addison Rae: 3600 pavos (normalmente 7600)… y con la Tienda Pirata, 0 pavos 🏴‍☠️\n¿Te lo llevarías? 👇\nUsa el código BAD en la tienda de objetos 💛\n#fortnite #tiendapirata #tiendafortnite",
 "claims": [
  {
   "text": "Lote Addison Rae: 3600 pavos (normalmente 7600) en la tienda de hoy (2026-11-28)",
   "source": "shop-entry.json",
   "match": [
    "Lote Addison Rae",
    "\"finalPrice\": 3600",
    "\"regularPrice\": 7600",
    "\"date\": \"2026-11-28T00:00:00Z\""
   ]
  },
  {
   "text": "Se va hoy a las 6 PM (CDMX): outDate 2026-11-28T23:59:59.999Z",
   "source": "shop-entry.json",
   "match": [
    "\"outDate\": \"2026-11-28T23:59:59.999Z\""
   ],
   "visual": "23:59 UTC is 5:59 PM in Mexico City (UTC-6): it leaves at the 6 PM reset"
  },
  {
   "text": "Trae 2 skins, 3 mochilas, 3 picos, 2 gestos, un envoltorio y una pantalla de carga",
   "source": "shop-entry.json",
   "match": [
    "Addison Rae famosa",
    "Cetro de diva",
    "Addison Rae",
    "Aquamarine la tortuga",
    "Helado de Addison",
    "Voz de Addison",
    "Voz de Addison",
    "Diet Pepsi",
    "Fame is a Gun",
    "Abanicos de Addison",
    "Addison",
    "Es Addison"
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

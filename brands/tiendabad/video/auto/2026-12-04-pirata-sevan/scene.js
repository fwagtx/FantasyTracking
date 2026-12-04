/* LA TIENDITA BAD · Tienda Pirata diaria (sevan). Facts: sources/. */
window.SCENE = TPL.drop({
 "title": [
  "¡Se va HOY! ⏰",
  "¿y la Tienda Pirata? 🏴‍☠️"
 ],
 "cards": [
  {
   "name": "D.Va",
   "img": "../../tiendabad/video/auto/2026-12-04-pirata-sevan/img/Character_SkiffGrind.png",
   "rarity": "gaminglegends"
  },
  {
   "name": "Genji",
   "img": "../../tiendabad/video/auto/2026-12-04-pirata-sevan/img/Character_FacetBlom.png",
   "rarity": "gaminglegends"
  },
  {
   "name": "Mercy",
   "img": "../../tiendabad/video/auto/2026-12-04-pirata-sevan/img/Character_TrackWaver.png",
   "rarity": "gaminglegends"
  }
 ],
 "name": "Lote Overwatch",
 "contents": "4 skins, 4 mochilas, 4 picos, un planeador, 3 gestos, un envoltorio y una pantalla de carga",
 "price": {
  "final": 4200,
  "regular": 8800
 },
 "when": "se va hoy · 6 PM (CDMX)",
 "tone": "last",
 "ask": [
  "¿Te lo",
  "llevarías?"
 ],
 "caption": "Se va HOY de la tienda ⏰ Lote Overwatch: 4200 pavos (normalmente 8800)… y con la Tienda Pirata, 0 pavos 🏴‍☠️\n¿Te lo llevarías? 👇\nUsa el código BAD en la tienda de objetos 💛\n#fortnite #tiendapirata #tiendafortnite #EpicPartner",
 "claims": [
  {
   "text": "Lote Overwatch: 4200 pavos (normalmente 8800) en la tienda de hoy (2026-12-04)",
   "source": "shop-entry.json",
   "match": [
    "Lote Overwatch",
    "\"finalPrice\": 4200",
    "\"regularPrice\": 8800",
    "\"date\": \"2026-12-04T00:00:00Z\""
   ]
  },
  {
   "text": "Se va hoy a las 6 PM (CDMX): outDate 2026-12-04T23:59:59.999Z",
   "source": "shop-entry.json",
   "match": [
    "\"outDate\": \"2026-12-04T23:59:59.999Z\""
   ],
   "visual": "23:59 UTC is 5:59 PM in Mexico City (UTC-6): it leaves at the 6 PM reset"
  },
  {
   "text": "Trae 4 skins, 4 mochilas, 4 picos, un planeador, 3 gestos, un envoltorio y una pantalla de carga",
   "source": "shop-entry.json",
   "match": [
    "Mercy",
    "Alas de valquiria de Mercy",
    "Alas de valquiria de Mercy",
    "Bastón caduceo",
    "D.Va",
    "Cercenador de Tokki",
    "Tokki portátil",
    "Tracer",
    "Cuchillos de pulso de Tracer",
    "Bomba de pulso de Tracer",
    "Genji",
    "Ryū Ichimonji",
    "Ryū Ichimonji",
    "Mercy salvadora",
    "Pequeño Tokki",
    "Traslación",
    "Marca de Mercy",
    "Botiquín de Mercy"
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

/* LA TIENDITA BAD · Tienda Pirata diaria (sevan). Facts: sources/. */
window.SCENE = TPL.drop({
 "title": [
  "¡Se va HOY! ⏰",
  "¿y la Tienda Pirata? 🏴‍☠️"
 ],
 "cards": [
  {
   "name": "Joker (P5R)",
   "img": "../../tiendabad/video/auto/2026-11-29-pirata-sevan/img/Character_CosmicTrellis.png",
   "rarity": "gaminglegends"
  },
  {
   "name": "Panther (P5R)",
   "img": "../../tiendabad/video/auto/2026-11-29-pirata-sevan/img/Character_DebitScent.png",
   "rarity": "gaminglegends"
  },
  {
   "name": "Bolso del Instituto Shujin",
   "img": "../../tiendabad/video/auto/2026-11-29-pirata-sevan/img/Backpack_CosmicTrellis.png",
   "rarity": "gaminglegends"
  }
 ],
 "name": "Lote Persona 5 Royal",
 "contents": "2 skins, 4 mochilas, 4 picos, un gesto, un compañero, un calzado y 2 envoltorios",
 "price": {
  "final": 3800,
  "regular": 9600
 },
 "when": "se va hoy · 6 PM (CDMX)",
 "tone": "last",
 "ask": [
  "¿Te lo",
  "llevarías?"
 ],
 "caption": "#EpicPartner Se va HOY de la tienda ⏰ Lote Persona 5 Royal: 3800 pavos (normalmente 9600)… y con la Tienda Pirata, 0 pavos 🏴‍☠️ (ojo: solo puedes reclamar 1 compañero)\n¿Te lo llevarías? 👇\nUsa el código BAD en la tienda de objetos 💛\n#fortnite #tiendapirata #tiendafortnite",
 "claims": [
  {
   "text": "Lote Persona 5 Royal: 3800 pavos (normalmente 9600) en la tienda de hoy (2026-11-29)",
   "source": "shop-entry.json",
   "match": [
    "Lote Persona 5 Royal",
    "\"finalPrice\": 3800",
    "\"regularPrice\": 9600",
    "\"date\": \"2026-11-29T00:00:00Z\""
   ]
  },
  {
   "text": "Se va hoy a las 6 PM (CDMX): outDate 2026-11-29T23:59:59.999Z",
   "source": "shop-entry.json",
   "match": [
    "\"outDate\": \"2026-11-29T23:59:59.999Z\""
   ],
   "visual": "23:59 UTC is 5:59 PM in Mexico City (UTC-6): it leaves at the 6 PM reset"
  },
  {
   "text": "Trae 2 skins, 4 mochilas, 4 picos, un gesto, un compañero, un calzado y 2 envoltorios",
   "source": "shop-entry.json",
   "match": [
    "Joker (P5R)",
    "Bolso del Instituto Shujin",
    "Daga de plata",
    "Panther (P5R)",
    "Corazón de Carmen",
    "Mangual del corazón de Carmen",
    "Morgana (P5R)",
    "Pantuflas de Morgana",
    "Espectáculo de Panther",
    "Voz de Carmen",
    "Voz de Carmen",
    "Cuerdas de los Ladrones Fantasma",
    "Cuerdas de los Ladrones Fantasma",
    "Ojos de Panther",
    "Ojos de Joker"
   ]
  },
  {
   "text": "Con la Tienda Pirata, todo lo que cuesta pavos es gratis por 14 días",
   "source": "vgc-odds-confirmed.json",
   "match": [
    "every single item in the Fortnite Shop which costs V-Bucks",
    "becomes entirely free to that player for the next 14 days"
   ]
  },
  {
   "text": "Solo puedes reclamar un compañero (sidekick)",
   "source": "vgc-guide.json",
   "match": [
    "you can only claim one free sidekick"
   ]
  }
 ]
});

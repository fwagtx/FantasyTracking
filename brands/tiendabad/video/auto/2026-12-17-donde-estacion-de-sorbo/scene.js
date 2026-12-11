/* LA TIENDITA BAD · ¿Dónde está Estación de sorbo? Facts: brands/tiendabad/sources (map.json, map-labels.png). */
window.SCENE = TPL.map({
 "title": [
  "¿Dónde está",
  "Estación de sorbo?"
 ],
 "map": "labels",
 "titleSize": 66,
 "shots": [
  {
   "p": 0,
   "x": 1255.4,
   "y": 511.9,
   "z": 1.36
  },
  {
   "p": 1,
   "x": 1022.7,
   "y": 1010,
   "z": 0.55,
   "ease": "out5",
   "whoosh": 1
  },
  {
   "p": 2,
   "x": 1232.9,
   "y": 511.9,
   "z": 1.44,
   "ease": "out5",
   "whoosh": 1
  },
  {
   "p": "end",
   "x": 1212.9,
   "y": 511.9,
   "z": 1.53
  }
 ],
 "pins": [
  {
   "x": 1313.7,
   "y": 511.9,
   "p": 0,
   "dt": 0.35,
   "label": "AQUÍ",
   "lx": -160,
   "ly": 90
  }
 ],
 "caption": "¿No encuentras Estación de sorbo en Fortnite? 📍 Está en el noreste de la isla, cerca de Aguas Afligidas\n¿Ya lo visitaste? 👇\nUsa el código BAD en la tienda de objetos 💛\n#fortnite #mapafortnite #estacióndesorbo #EpicPartner",
 "claims": [
  {
   "text": "Estación de sorbo es un lugar del mapa oficial",
   "source": "map.json",
   "match": [
    "Estación de sorbo"
   ]
  },
  {
   "text": "Está en el noreste de la isla, cerca de Aguas Afligidas",
   "source": "map-labels.png",
   "visual": "map pixel (1314, 512); nearest named place by coordinates: Aguas Afligidas"
  }
 ]
});

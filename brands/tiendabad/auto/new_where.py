"""LA TIENDITA BAD: make a "¿Dónde está <lugar>?" short (Spanish twin of BAD ROYALE's Where Is).

    python3 brands/tiendabad/auto/new_where.py <folder> "<nombre del lugar en map.json (es-419)>"

Facts come from brands/tiendabad/sources/map.json and the Spanish labeled map (fetch_sources.py, refreshed
within 24 hours). Writes scene.js (TPL.map), vo.json and post.json; then make_short.py build / ship.
"""
import json
import math
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, "..", "sources")
DIRS = ["norte", "noreste", "este", "sureste", "sur", "suroeste", "oeste", "noroeste"]


def px(p):
    return (round(0.0066081 * p["location"]["x"] + 976.46, 1), round(0.0066058 * p["location"]["y"] + 1016.67, 1))


def direction(x, y, cx, cy):
    dx, dy = x - cx, cy - y
    if math.hypot(dx, dy) < 170:
        return "cerca del centro de la isla"
    d = DIRS[int(((math.degrees(math.atan2(dx, dy)) + 360) % 360 + 22.5) // 45) % 8]
    return f"en el extremo {d} de la isla" if math.hypot(dx, dy) > 620 else f"en el {d} de la isla"


F = (540, 820)      # where TPL.map's camera puts its focus on screen (style2.js mapCam)
CHAR = 24           # a letter of a map-labels.png place name is up to ~23 map pixels wide (LOGUETOWN), so 24 leaves a margin


def close_shots(x, y, nx, ny, name, near, labeled, zs=(1.6, 1.7, 1.8), top=0):
    """Focus and zoom of the close shots: on the place as far as possible, with the nearest named place (which the
    voice names) fully on screen, below the title shade (470 px) and above the captions (1090 px). 2026-11-17: the
    focus was always the place itself, so The $.$. Rocky sat behind the title in the Bahía Bulliciosa short and
    Loguetown ran off the right edge in the Villa Molino one. Zooms out (up to half) when both don't fit. top: how much lower
    the title ends (a three-line title, and its shade, end 90 px lower)."""
    def rng(m, lo, hi, z, f):                    # focus values that put map coordinate m between screen lo and hi
        return m - (hi - f) / z, m - (lo - f) / z
    for s in [1 - i * 0.05 for i in range(11)]:
        out = []
        for z in (z0 * s for z0 in zs):
            hw, hn = (len(name) * CHAR * z / 2 if labeled else 70), len(near) * CHAR * z / 2
            xs = [rng(x, hw + 20, 1060 - hw, z, F[0]), rng(nx, hn + 20, 1060 - hn, z, F[0])]
            ys = [rng(y, 520 + top, 960, z, F[1]), rng(ny, 500 + top, 1040, z, F[1])]    # the place's pin label hangs under it
            lx, hx, ly, hy = max(a for a, _ in xs), min(b for _, b in xs), max(a for a, _ in ys), min(b for _, b in ys)
            if lx > hx or ly > hy:
                break
            out.append((round(min(max(x, lx), hx), 1), round(min(max(y, ly), hy), 1), round(z, 2)))
        if len(out) == len(zs):
            return out
    raise SystemExit(f"STOP: {name} and {near} don't fit on screen together")


def main(folder, name):
    pois = json.load(open(os.path.join(SRC, "map.json")))["data"]["pois"]
    me = [p for p in pois if p["name"] == name]
    if len(me) != 1:
        raise SystemExit(f"STOP: {name!r} must be exactly one place on the map (found {len(me)})")
    x, y = px(me[0])
    named = [p for p in pois if ".POI." in p["id"] and p["name"] != name]
    allnamed = [px(p) for p in pois if ".POI." in p["id"]]
    cx, cy = sum(a for a, b in allnamed) / len(allnamed), sum(b for a, b in allnamed) / len(allnamed)
    nq = min(named, key=lambda q: math.hypot(px(q)[0] - x, px(q)[1] - y))
    near = nq["name"]
    split = int(880 / (0.74 * (len(name) + 1))) < 60 and " " in name     # the name goes on two lines (see the title below)
    (x0, y0, z0), (x2, y2, z2), (xe, ye, ze) = close_shots(x, y, *px(nq), name, near, ".POI." in me[0]["id"], top=90 if split else 0)
    d = direction(x, y, cx, cy)
    wx, wy = min(max(1010, x - 291), x + 436), min(max(1010, y - 145), y + 709)
    # at z 0.55 the 1080-px frame shows 1964 map px across: kept between 982 and 1066 the 2048-px map fills the width,
    # so no blue strip shows at a side (2026-12-12: Mirador Mural, on the east coast, showed a 69-px strip at the right)
    wx = min(max(wx, 982), 1066)
    head = f"¿No encuentras {name} en Fortnite? 📍 Está {d}, cerca de {near}\n¿Ya lo visitaste? 👇\nUsa el código BAD en la tienda de objetos 💛"
    tag = "".join(ch for ch in name.lower() if ch.isalnum())
    post = {
        "tiktok": head + f"\n#fortnite #mapafortnite #{tag} #EpicPartner",
        "tiktokTitle": f"¿Dónde está {name}? 📍",
        "instagram": head + f"\n#fortnite #mapafortnite #{tag} #EpicPartner",
        "facebook": head + "\n#EpicPartner",
        "facebookTitle": f"¿Dónde está {name} en Fortnite?",
        "youtube": head + "\n#Fortnite #MapaFortnite #Shorts #EpicPartner",
        "youtubeTitle": f"¿Dónde está {name} en Fortnite? 📍 Ubicación exacta #Shorts",
        "threads": head + "\n#fortnite #mapafortnite #EpicPartner",
        "tags": ["fortnite", f"{name.lower()} fortnite", f"donde esta {name.lower()}", "mapa fortnite", "fortnite español"],
        "cover_t": 1.0,
    }
    lines, size = [f"{name}?"], int(880 / (0.74 * (len(name) + 1)))
    if size < 60 and " " in name:                    # a long name goes on two lines instead of shrinking (Bosque Mandarina de Nami)
        cut = min((i for i, ch in enumerate(name) if ch == " "), key=lambda i: abs(i - len(name) / 2))
        lines = [name[:cut], name[cut + 1:] + "?"]
        size = int(880 / (0.74 * (max(len(x) for x in lines) + 1)))
    cfg = {"title": ["¿Dónde está", *lines], "map": "labels", "titleSize": min(72, size),
           "shots": [{"p": 0, "x": x0, "y": y0, "z": z0}, {"p": 1, "x": round(wx, 1), "y": round(wy, 1), "z": 0.55, "ease": "out5", "whoosh": 1},
                     {"p": 2, "x": x2, "y": y2, "z": z2, "ease": "out5", "whoosh": 1}, {"p": "end", "x": xe, "y": ye, "z": ze}],
           "pins": [{"x": x, "y": y, "p": 0, "dt": 0.35, "label": name if len(name) < 16 else "AQUÍ", "lx": -160, "ly": 90}],
           "caption": post["tiktok"],
           "claims": [{"text": f"{name} es un lugar del mapa oficial", "source": "map.json", "match": [name]},
                      {"text": f"Está {d}, cerca de {near}", "source": "map-labels.png", "visual": f"map pixel ({x:.0f}, {y:.0f}); nearest named place by coordinates: {near}"}]}
    os.makedirs(folder, exist_ok=True)
    open(os.path.join(folder, "scene.js"), "w").write(f"/* LA TIENDITA BAD · ¿Dónde está {name}? Facts: brands/tiendabad/sources (map.json, map-labels.png). */\n"
                                                      "window.SCENE = TPL.map(" + json.dumps(cfg, indent=1, ensure_ascii=False) + ");\n")
    phrases = [{"text": f"¿No encuentras {name} en Fortnite? ¡Aquí está exactamente!", "pause": 0.25},
               {"text": f"Está {d},", "pause": 0.1},
               {"text": f"justo aquí, cerca de {near}.", "pause": 0.3},
               {"text": "¡Guárdalo para tu próxima partida!", "pause": 0.2},
               {"text": "Usa el código BAD en la tienda de objetos. Le ayuda muchísimo al canal.", "say": "Usa el código bad, en la tienda de objetos. Le ayuda muchísimo al canal.", "pause": 0.25},
               {"text": "¡Gracias por ver! Síguenos para más contenido diario.", "pause": 0.3}]
    say = {"$": "S", "Buggy": "Bugui",      # "$" is read as the letter S; Kokoro es-419 reads "Buggy" as "bug-ji"
           "Rifted Relics": "Ríftid Rélics"}   # 2026-12-12: English name in the es-419 map; raw it came out "rif-TÉD re-LÍCS"
    for ph in phrases:
        s = ph.get("say", ph["text"])
        for a, b in say.items():
            s = s.replace(a, b)
        if s != ph["text"]:
            ph["say"] = s
    json.dump({"phrases": phrases}, open(os.path.join(folder, "vo.json"), "w"), indent=1, ensure_ascii=False)
    json.dump(post, open(os.path.join(folder, "post.json"), "w"), indent=1, ensure_ascii=False)
    print(json.dumps({"lugar": name, "donde": d, "cerca": near}, ensure_ascii=False))


if __name__ == "__main__":
    if len(sys.argv) != 3:
        raise SystemExit(__doc__)
    main(os.path.abspath(sys.argv[1]), sys.argv[2])

"""LA TIENDITA BAD daily Item Shop short (Spanish twin of BAD ROYALE's shop video).
Fetches today's shop in Latin American Spanish, picks the three facts, writes the Spanish voice script.

Usage: python3 shop_pick.py [YYYY-MM-DD]   (default: today's shop, UTC)
Writes shop/<date>/: shop.json, history.json, manifest.json, img/*.png, plan.json, vo.json, plan.js

Picks (all from Epic's shop data, mirrored by fortnite-api.com, language es-419):
  deal  - the bundle with the biggest gap between its regular price and today's price (plus the saving), skipping a bundle
          one of the last three videos featured while another saves at least 500 (then the screen says "Oferta")
  og    - the oldest outfit(s) in the shop not featured in the last three videos, by the season Epic says they were introduced, and how many
          days since each was last in the shop (from the item's shop history)
  last  - outfits on their last day: their listing ends at the next reset (6 PM Mexico City time)
"""
import datetime, json, os, sys, time, urllib.request
from collections import Counter
from zoneinfo import ZoneInfo

HERE = os.path.dirname(os.path.abspath(__file__))
API = "https://fortnite-api.com"
LANG = "es-419"
MX = ZoneInfo("America/Mexico_City")
MES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"]
MES3 = ["ENE", "FEB", "MAR", "ABR", "MAY", "JUN", "JUL", "AGO", "SEP", "OCT", "NOV", "DIC"]
# feminine number words (las skins); larger numbers stay digits, which the voice reads in Spanish
NUM_F = {1: "una", 2: "dos", 3: "tres", 4: "cuatro", 5: "cinco", 6: "seis", 7: "siete", 8: "ocho", 9: "nueve", 10: "diez", 11: "once", 12: "doce"}
# rarity as an adjective for "skin" (feminine): (singular, plural)
RAR_ADJ = {"common": ("común", "comunes"), "uncommon": ("poco común", "poco comunes"), "rare": ("rara", "raras"), "epic": ("épica", "épicas"),
           "legendary": ("legendaria", "legendarias"), "mythic": ("mítica", "míticas")}


def get(url, tries=4):
    for i in range(tries):
        try:
            return urllib.request.urlopen(url, timeout=120).read()
        except Exception:
            if i == tries - 1:
                raise
            time.sleep(3 * (i + 1))


def num(n):          # on screen: Spanish style, no separator below 10 000, a thin space above
    return f"{n:,}".replace(",", " ") if n >= 10000 else str(n)


def rar_words(key, label, n):
    if key in RAR_ADJ:
        return RAR_ADJ[key][0 if n == 1 else 1]
    return "de " + (label or "").strip()          # e.g. "de Serie de ídolos"


def main():
    raw = json.loads(get(f"{API}/v2/shop?language={LANG}"))
    shop = raw["data"]
    day = shop["date"][:10]
    want = sys.argv[1] if len(sys.argv) > 1 else day
    if want != day:
        raise SystemExit(f"Live shop is {day}, not {want}. Run after the reset.")
    out = os.path.join(HERE, day)
    os.makedirs(os.path.join(out, "img"), exist_ok=True)
    json.dump(raw, open(os.path.join(out, "shop.json"), "w"))
    d0 = datetime.date.fromisoformat(day)

    outfits, bundles = {}, []
    for e in shop["entries"]:
        items = [i for i in (e.get("brItems") or []) if i["type"]["value"] == "outfit"]
        if not items:
            continue
        if e.get("bundle"):
            bundles.append({"name": e["bundle"]["name"].strip(), "final": e["finalPrice"], "regular": e["regularPrice"], "out": e["outDate"],
                            "in": (e.get("inDate") or "")[:10], "outfits": [i["id"] for i in items]})
        for i in items:
            rec = outfits.setdefault(i["id"], {"id": i["id"], "name": i["name"].strip(), "rarity": i["rarity"]["displayValue"], "rarityKey": i["rarity"]["value"],
                                               "series": (i.get("series") or {}).get("value"), "img": i["images"].get("featured") or i["images"]["icon"], "price": None, "out": None})
            if not e.get("bundle") and len(e.get("brItems") or []) <= 2 and (rec["price"] is None or e["finalPrice"] < rec["price"]):
                rec["price"], rec["out"] = e["finalPrice"], e["outDate"][:10]

    # introduction season and shop history for each outfit
    hist = {}
    for oid in outfits:
        try:
            c = json.loads(get(f"{API}/v2/cosmetics/br/{oid}?language={LANG}&responseFlags=4"))["data"]
            intro = c.get("introduction") or {}
            seen = sorted(x[:10] for x in (c.get("shopHistory") or []) if x[:10] < day)
            gap = (d0 - datetime.date.fromisoformat(seen[-1])).days if seen else None
            hist[oid] = {"name": c["name"], "introduction": intro.get("text"), "chapter": int(intro.get("chapter") or 99), "season": int(intro.get("season") or 99),
                         "lastSeen": seen[-1] if seen else None, "gapDays": gap, "appearances": len(seen)}
        except Exception as ex:
            hist[oid] = {"name": outfits[oid]["name"], "error": str(ex), "chapter": 99, "season": 99, "gapDays": None}
    json.dump(hist, open(os.path.join(out, "history.json"), "w"), indent=1, ensure_ascii=False)

    # the big collab bundles and the oldest skins stay in the shop for weeks, so the same deal and OG led every video
    # (Lote A$AP Rocky and Superador, Nov 10-13): skip what the last three daily videos featured while something else qualifies
    recent = [json.load(open(pp)) for k in (1, 2, 3)
              if os.path.exists(pp := os.path.join(HERE, (d0 - datetime.timedelta(days=k)).isoformat(), "plan.json"))]
    seen_deals = {r["deal"]["name"] for r in recent}
    family = lambda n: n.split(" (")[0].strip()      # "As de la montaña (ALEMANIA)" is a version of "As de la montaña"
    seen_og = {o["id"] for r in recent for o in r["og"]["outfits"]}
    seen_og_family = {family(o["name"]) for r in recent for o in r["og"]["outfits"]}
    rank = lambda b: (b["regular"] - b["final"], b["regular"])
    best = max(bundles, key=rank)
    fresh = [b for b in bundles if b["name"] not in seen_deals and b["regular"] - b["final"] >= 500]
    # 2026-12-11: a bundle that came into today's shop leads; the Lote Post Malone arrived the day after the news tile
    # announced it and lost to a bigger saving the channel had already led with 4 days before (Usada Pekora y Shirakami Fubuki)
    arrived = [b for b in fresh if b["in"] == day]
    # and of those, one the in-game news is promoting comes first (sources/news.json, fetched by the DAY run): the same day
    # the Lote Mongraal also arrived with a bigger saving, but the news tile and the channel's 1 PM post were about Post Malone
    try:
        motds = json.load(open(os.path.join(HERE, "..", "sources", "news.json"), encoding="utf-8"))["data"].get("motds") or []
        promo = " ".join(f"{m.get('title') or ''} {m.get('body') or ''}" for m in motds).lower()
    except Exception:
        promo = ""
    core = lambda n: n.lower().removeprefix("lote ").removeprefix("de ").strip()
    promoted = [b for b in arrived if core(b["name"]) and core(b["name"]) in promo]
    deal = max(promoted or arrived or fresh, key=rank) if fresh else best
    deal_best = deal is best                         # the screen says "Mejor oferta" only for the biggest saving in the shop
    saving = deal["regular"] - deal["final"]
    pct = round(100 * saving / deal["regular"]) if deal["regular"] else 0
    priced = [o for o in outfits if outfits[o]["price"]]
    # 2026-12-14: the whole Alpine set came back (As de la montaña and Maestra de las colinas, each with six country versions)
    # and the two OG picks read "As de la montaña y As de la montaña (ALEMANIA)": the two picks are two different skins, and a
    # skin the last three videos featured keeps its other versions out too (else the next day leads with the same set again)
    # 2026-12-15: the Dec 16 quiz (made Dec 11) asks Encaje's season, and the Dec 13 video had already said it as its OG: a skin
    # a queued "Adivina la temporada" asks about (auto/ledger.json, dated from the day before D on) stays out of the OG pick too
    try:
        quiz = [t for t in json.load(open(os.path.join(HERE, "..", "auto", "ledger.json"), encoding="utf-8"))["topics"]
                if t.get("ids") and t["date"] >= (d0 - datetime.timedelta(days=1)).isoformat()]
    except Exception:
        quiz = []
    quiz_ids = {i for t in quiz for i in t["ids"]}
    quiz_fams = {family(n) for t in quiz for n in t["topic"].split("), ")}
    pool = [o for o in priced if o not in seen_og and o not in quiz_ids
            and family(outfits[o]["name"]) not in seen_og_family | quiz_fams] or priced
    oldest = min((hist[o]["chapter"], hist[o]["season"]) for o in pool)
    og = []
    for o in sorted([o for o in pool if (hist[o]["chapter"], hist[o]["season"]) == oldest], key=lambda o: (-(hist[o]["gapDays"] or 0), outfits[o]["name"])):
        if len(og) < 2 and all(family(outfits[o]["name"]) != family(outfits[q]["name"]) for q in og):
            og.append(o)
    gap = max((hist[o]["gapDays"] or 0) for o in og)
    # an outfit is on its last day when every listing that has it, sets and bundles included, leaves today; one sold only in
    # sets or bundles shows the cheapest of them (2026-11-15: 4 of the 17 leaving outfits were sold only that way, the count said 13)
    gone, cheapest = {}, {}
    for e in shop["entries"]:
        for i in e.get("brItems") or []:
            if i["type"]["value"] == "outfit":
                gone[i["id"]] = max(gone.get(i["id"], ""), e["outDate"][:10])
                cheapest[i["id"]] = min(cheapest.get(i["id"], e["finalPrice"]), e["finalPrice"])
    last = [o for o in outfits if gone.get(o) == day]
    for o in last:
        outfits[o]["price"] = outfits[o]["price"] or cheapest[o]
    last.sort(key=lambda o: (-outfits[o]["price"], outfits[o]["name"]))

    og_recs = [dict(outfits[o], gapDays=hist[o]["gapDays"]) for o in og]
    ch, se = oldest
    last_recs = [outfits[o] for o in last]
    reset_mx = datetime.datetime.combine(d0 + datetime.timedelta(days=1), datetime.time(0), datetime.timezone.utc).astimezone(MX)
    deal_out = datetime.datetime.fromisoformat(deal["out"].replace("Z", "+00:00"))
    if deal_out.second >= 59:                     # listings end at 23:59:59.999Z, i.e. the next reset
        deal_out = deal_out.replace(second=0, microsecond=0) + datetime.timedelta(minutes=1)
    deal_out = deal_out.astimezone(MX)

    # the voice says only what matters; prices and dates also sit on screen. "say" is how the voice reads it.
    # the 1st of a month is said "primero de" in Latin American Spanish (the voice alone would read "uno de", 2026-12-01)
    P = [("intro", f"Esta es la tienda de objetos de hoy, {d0.day} de {MES[d0.month - 1]}.",
          f"Esta es la tienda de objetos de hoy, primero de {MES[d0.month - 1]}." if d0.day == 1 else None, 0.08),
         ("hook", "¡Tres cosas antes de gastar un solo pavo!", None, 0.22),
         ("deal_name", f"El {deal['name']}:", None, 0.06),
         ("deal_price", f"{num(deal['final'])} pavos, en vez de {num(deal['regular'])}.", f"{deal['final']} pavos, en vez de {deal['regular']}.", 0.1),
         ("saving", f"¡Te ahorras {num(saving)}!", f"¡Te ahorras {saving}!", 0.26)]
    # two OG skins can have different gaps (one may have been in yesterday's shop): name the one the gap belongs to
    gap_name = None
    if len(og_recs) == 2:
        P += [("og_name", f"{og_recs[0]['name']} y {og_recs[1]['name']} están en la tienda.", None, 0.06)]
        era = f"Las dos son del Capítulo {ch}, Temporada {se}"
        same = (og_recs[0]["gapDays"] or 0) == (og_recs[1]["gapDays"] or 0)
        if gap >= 30 and not same:
            gap_name = og_recs[0]["name"]                      # og is sorted by gap, longest first
        tail = (f", y no salían desde hace {gap} días." if same else f", y {gap_name} no salía desde hace {gap} días.") if gap >= 30 else "."
    else:
        P += [("og_name", f"{og_recs[0]['name']} está en la tienda.", None, 0.06)]
        era = f"Es del Capítulo {ch}, Temporada {se}"
        tail = f", y no salía desde hace {gap} días." if gap >= 30 else "."
    P += [("og_era", era + tail, None, 0.26)]
    if last_recs:
        top, k = Counter(r["rarityKey"] for r in last_recs).most_common(1)[0]
        label = next(r["rarity"] for r in last_recs if r["rarityKey"] == top)
        n = len(last_recs)
        nw = lambda x: NUM_F.get(x, str(x))
        if k == n:
            line = f"Y {nw(n)} skin{'s' if n > 1 else ''} {rar_words(top, label, n)} {'están' if n > 1 else 'está'} en su último día."
        else:
            line = f"Y {nw(n)} skins están en su último día, {nw(k)} de ellas {rar_words(top, label, k)}."
        P += [("last", line, None, 0.3)]
        # the deal's own skins go last: they are on screen already (2026-11-15: the Mega Man bundle left the same day)
        last.sort(key=lambda o: (o in deal["outfits"], outfits[o]["rarityKey"] != top, -outfits[o]["price"], outfits[o]["name"]))
        last_recs = [outfits[o] for o in last]
    # a skin whose Spanish name in Epic's data is a stray word, not a name, stays in the count but gets no tile
    # (2026-12-22: Aniyah's es-419 name was "no", and frame 1 and the last-day grid showed "NO")
    tiles = [o for o in last if any(c.isupper() or c.isdigit() for c in outfits[o]["name"])]
    P += [("ask", "¿Vas a comprar algo hoy?", None, 0.06),
          ("code", "Usa el código BAD en la tienda de objetos. Le ayuda muchísimo al canal.", "Usa el código bad, en la tienda de objetos. Le ayuda muchísimo al canal.", 0.25),
          ("thanks", "¡Gracias por ver! Síguenos para más contenido diario.", None, 0.3)]

    need = set(deal["outfits"][:4]) | set(og) | set(tiles[:6])
    for oid in need:
        p = os.path.join(out, "img", oid + ".png")
        if not os.path.exists(p):
            open(p, "wb").write(get(outfits[oid]["img"]))
    open(os.path.join(out, "img", "vbuck.png"), "wb").write(get(shop["vbuckIcon"]))

    voice = json.load(open(os.path.join(HERE, "..", "voice.json")))
    # names styled with symbols (A$AP Rocky, The $.$. Rocky) are read with the letter they stand for, and names Spanish
    # phonetics would mangle are respelled (auto/say.py, shared with the pirate shorts; 2026-11-22: Lote Noodle y 2D)
    sys.path.insert(0, os.path.join(HERE, "..", "auto"))
    from say import say_names
    spoken = say_names
    json.dump({**{k: voice[k] for k in ("voice", "speed", "lang", "lead", "mode", "slack") if k in voice},
               "phrases": [dict({"text": t, "pause": p}, **({"say": spoken(s or t)} if (s or spoken(t) != t) else {})) for _, t, s, p in P]},
              open(os.path.join(out, "vo.json"), "w"), indent=1, ensure_ascii=False)

    plan = {"date": day, "dateLabel": f"{d0.day} {MES3[d0.month - 1]}", "dateLong": f"{d0.day} de {MES[d0.month - 1]}",
            "resetLabel": reset_mx.strftime("%-I %p").replace("PM", "PM").replace("AM", "AM"), "resetZone": "CDMX",
            "dealOutLabel": f"{deal_out.day} {MES3[deal_out.month - 1]}", "dealOutTime": deal_out.strftime("%-I %p"),
            "deal": {**deal, "saving": saving, "pct": pct, "outfits": [outfits[o] for o in deal["outfits"][:4]]}, "dealBest": deal_best,
            "og": {"chapter": ch, "season": se, "gapDays": gap, "gapName": gap_name, "outfits": og_recs}, "last": {"count": len(last_recs), "outfits": [outfits[o] for o in tiles[:6]]},
            "roles": [r for r, _, _, _ in P], "phrases": [t for _, t, _, _ in P]}
    json.dump(plan, open(os.path.join(out, "plan.json"), "w"), indent=1, ensure_ascii=False)
    open(os.path.join(out, "plan.js"), "w").write("window.SHOP=" + json.dumps(plan, ensure_ascii=False) + ";\n")

    now = datetime.datetime.utcnow().strftime("%Y-%m-%dT%H:%M:%SZ")
    json.dump({"via": "fortnite-api.com (mirror of Epic's in-game shop)", "language": LANG, "files": [
        {"file": "shop.json", "source": f"Item Shop for {day}", "url": f"{API}/v2/shop?language={LANG}", "fetched_utc": now},
        {"file": "history.json", "source": "Introduction seasons and shop history", "url": f"{API}/v2/cosmetics/br/<id>?language={LANG}&responseFlags=4", "fetched_utc": now}]},
        open(os.path.join(out, "manifest.json"), "w"), indent=1)
    print(json.dumps({"date": day, "deal": [deal["name"], deal["final"], deal["regular"], f"-{pct}%"], "dealBest": deal_best, "og": [r["name"] for r in og_recs], "season": oldest, "gapDays": gap,
                      "last": len(last_recs)}, indent=1, ensure_ascii=False))
    print("\n".join(t for _, t, _, _ in P))


main()

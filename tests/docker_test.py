import json
import os
import re

import harness


def listed(name, var):
    text = open(os.path.join(harness.SHOP, name), encoding="utf-8").read()
    return json.loads(re.search(r"window\." + var + r" = (\[.*\]);", text, re.S).group(1))


def test(page, check):
    base = harness.serve()
    image = "ghcr.io/randywilliammoore/randis-shop:latest"
    spots = [(f"#/{i['kind']}/{i['slug']}", ".page", i["name"], f"ITEM={i['kind']}/{i['slug']} {image}") for i in harness.items() if i["status"] == "ok"]
    spots += [("#/music", f"#song-{t['slug']}", t["name"], f"ITEM=music/{t['slug']} {image}") for t in listed("music.js", "MUSIC")]
    spots += [(f"#/software/{s['slug']}", ".page", s["name"], s["docker"]["run"]) for s in listed("software.js", "SOFTWARE")]
    spots += [("#/models", f"[data-item='{m['slug']}']", m["name"], m["docker"]["run"]) for m in listed("models.js", "MODELS")]
    spots += [(f"#/support/{s['slug']}", ".page", s["name"], s["docker"]["run"]) for s in listed("support.js", "SUPPORT") if "docker" in s]
    page.go(base + "index.html")
    for where, box, name, want in spots:
        page.js(f"location.hash = {json.dumps(where)}")
        root = f"document.querySelector({json.dumps(box)})"
        shown = page.until(f"(() => {{ const p = {root} && {root}.querySelector('[data-docker]'); return !!p && p.dataset.docker === {json.dumps(name)}; }})()", 5)
        before = page.js(f"{root}.querySelector('[data-docker]').offsetHeight") if shown else None
        page.js(f"{root}.querySelector('[data-act=docker]').click()") if shown else None
        after = page.js(f"{root}.querySelector('[data-docker]').offsetHeight") if shown else None
        run = page.js(f"{root}.querySelector('.docker-run').textContent") if shown else ""
        check(f"{name}: the Docker button opens its steps with its own command", bool(shown) and before == 0 and (after or 0) > 0 and (run or "").endswith(want), (before, after, run))
    page.go(base + "index.html#/support/tailscale")
    check("someone else's program has no Docker button", page.js("document.querySelectorAll('[data-act=docker]').length") == 0)
    check("no page errors", not page.json("window.__errs || []"))


harness.run(test)

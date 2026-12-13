"""Philosophy Lab end-to-end checks.

Usage: BASE_URL=http://localhost:3000 [CHROME_PATH=/usr/bin/google-chrome] python3 e2e/philosophy.py
"""
import asyncio, os
from playwright.async_api import async_playwright

BASE = os.environ.get("BASE_URL", "http://localhost:3000")
CHROME = os.environ.get("CHROME_PATH")
results = []
def ok(name, cond):
    results.append((name, bool(cond)))
    print(("PASS " if cond else "FAIL ") + name, flush=True)

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=CHROME, args=["--no-sandbox"]) if CHROME else await p.chromium.launch(args=["--no-sandbox"])
        ctx = await b.new_context(viewport={"width": 1440, "height": 900}, accept_downloads=True)
        page = await ctx.new_page()
        errs = []
        page.on("console", lambda m: errs.append(f"{m.type}: {m.text[:300]}") if m.type == "error" else None)
        page.on("pageerror", lambda e: errs.append(f"pageerror: {e}"))
        shot = lambda n: page.screenshot(path=f"/tmp/phil-{n}.png")

        # Existing app still works
        await page.goto(BASE + "/library"); await page.wait_for_load_state("networkidle")
        ok("library loads with Philosophy Lab link", await page.get_by_role("link", name="Philosophy Lab").count() > 0)

        await page.goto(BASE + "/philosophy"); await page.get_by_text("The Architecture of Thought").first.wait_for()
        await shot("01-overview")
        ok("overview title", True)

        # Library + search + detail
        await page.goto(BASE + "/philosophy/library"); await page.get_by_role("heading", name="Philosophy Library").wait_for()
        await page.get_by_role("textbox", name="Search").fill("eternal recurrence")
        ok("library search finds Nietzsche", await page.get_by_text("Friedrich Nietzsche ·").count() > 0)
        await page.locator("a[href$='#concepts']").first.click()
        await page.wait_for_url("**/nietzsche#concepts")
        await page.wait_for_function("document.querySelector('#concepts')?.getBoundingClientRect().top < innerHeight")
        ok("search jumps to the matched section", True)
        await page.goto(BASE + "/philosophy/library")
        await page.get_by_role("textbox", name="Search").fill("")
        await page.get_by_label("Genre", exact=True).select_option("novel")
        await page.get_by_role("button", name="List view").click()
        ok("list layout and genre filter", await page.locator(".shelf-list .framework-cover").count() == 2)
        await page.get_by_role("button", name="Grid view").click()
        await page.get_by_role("link", name="Ayn Rand").first.click()
        await page.get_by_text("How to read this framework").wait_for()
        ok("Rand detail shows character voice labels", await page.get_by_text("Character's belief").count() > 0)
        await shot("02-rand")
        # Chinese
        await page.get_by_role("radio", name="中文").click()
        ok("Chinese language switch", await page.get_by_text("如何阅读这一框架").count() > 0)
        await shot("03-rand-zh")
        await page.get_by_role("radio", name="EN").click()

        # Matrix
        await page.goto(BASE + "/philosophy/matrix"); await page.get_by_role("table").wait_for()
        cols = await page.locator("thead th").count()
        ok("matrix default 3 frameworks + My Philosophy column", cols == 5)
        await page.get_by_role("button", name="Ayn Rand").click()
        ok("matrix adds framework", await page.locator("thead th").count() == 6)
        for n in ["Arthur Schopenhauer", "Friedrich Nietzsche", "Albert Camus"]:
            await page.get_by_role("button", name=n).click()
        ok("matrix allows a single framework", await page.locator("thead th").count() == 3)
        await page.get_by_role("button", name="Henry David Thoreau").click()
        await page.get_by_role("button", name="Meaning of life").last.click()
        ok("matrix focus panel", await page.get_by_role("link", name="Read framework").count() >= 2)
        await shot("04-matrix")

        # Network
        await page.goto(BASE + "/philosophy/network"); await page.locator(".react-flow__node").first.wait_for(timeout=15000)
        n0 = await page.locator(".react-flow__node").count()
        ok("seed network rendered", n0 > 20)
        await page.get_by_placeholder("New node title").fill("Suffering can be meaningful")
        await page.get_by_role("button", name="Add", exact=True).click()
        await page.get_by_role("heading", name="Suffering can be meaningful").wait_for()
        ok("node created + panel open", await page.locator(".react-flow__node").count() == n0 + 1)
        await page.locator(".react-flow__node", has_text="Eternal recurrence").click()
        ok("node analysis panel", await page.get_by_text("Contextual analysis").count() > 0)
        await shot("05-network")
        # connect: drag from new node's source handle to Simplicity node
        src = page.locator(".react-flow__node", has_text="Suffering can be meaningful").locator(".react-flow__handle.source")
        dst = page.locator(".react-flow__node", has_text="Simplicity")
        sb = await src.bounding_box(); db = await dst.bounding_box()
        await page.mouse.move(sb["x"] + sb["width"]/2, sb["y"] + sb["height"]/2)
        await page.mouse.down()
        await page.mouse.move(db["x"] + db["width"]/2, db["y"] + db["height"]/2, steps=15)
        await page.mouse.up()
        await page.wait_for_timeout(500)
        ok("connection created (edge panel)", await page.get_by_text("Connection").count() > 0)
        await page.get_by_label("Relation").select_option("contradiction")
        await page.wait_for_timeout(300)

        # Reconstruction
        await page.goto(BASE + "/philosophy/reconstruction"); await page.get_by_text("Your timeline is empty").wait_for()
        await page.get_by_role("button", name="Add entry").click()
        await page.get_by_placeholder("In one line").fill("Believed success meant wealth")
        await page.get_by_label("Entry type").first.select_option("previous-belief")
        await page.get_by_label("Entry type").first.select_option("current-belief")  # header select is the first; then entry select
        await page.keyboard.press("Tab")
        await page.wait_for_timeout(800)
        await page.get_by_role("tab", name="Reflections").click()
        await page.get_by_role("button", name="Absurdity").click()
        await page.get_by_role("button", name="New reflection · Absurdity").click()
        await page.get_by_placeholder("Name this experience").fill("First reading of Camus")
        await page.get_by_label("Remembered experience").fill("Read it at night, felt unsettled")
        await page.get_by_label("Alternative explanation").fill("Maybe just tired")
        await page.get_by_label("Degree of uncertainty").select_option("high")
        await page.keyboard.press("Tab")
        await page.wait_for_timeout(800)
        ok("not-clinical notice shown", await page.get_by_text("not clinical diagnoses").count() > 0)
        await shot("06-reflection")

        # Sandbox
        await page.goto(BASE + "/philosophy/sandbox"); await page.get_by_role("button", name="New scenario").first.click()
        await page.get_by_placeholder("What is this decision about?").fill("Change careers?")
        await page.get_by_role("button", name="Add action").click()
        await page.get_by_label("Action 1").fill("Become a painter")
        await page.keyboard.press("Tab")
        await page.wait_for_timeout(800)
        ok("six readings with action question", await page.get_by_text("Become a painter").count() >= 6)
        await page.get_by_label("Your synthesis").fill("Still undecided; try a small experiment first.")
        await page.keyboard.press("Tab"); await page.wait_for_timeout(700)
        await shot("07-sandbox")

        # Builder (old URL redirects to My Philosophy > beliefs)
        await page.goto(BASE + "/philosophy/builder")
        await page.wait_for_url("**/philosophy/my-philosophy/beliefs")
        await page.get_by_placeholder("Write a belief, value, principle…").fill("Honesty matters more than comfort")
        await page.get_by_role("button", name="Add", exact=True).click()
        await page.get_by_role("radio", name="Accepted").first.wait_for()
        await page.get_by_placeholder("Version name").fill("v1")
        await page.get_by_role("button", name="Save version").click()
        await page.wait_for_timeout(400)
        await page.get_by_role("radio", name="Under revision").first.click()
        await page.wait_for_timeout(400)
        await page.get_by_role("tab", name="Versions & comparison").click()
        await page.wait_for_timeout(800)
        ok("version diff shows status change", await page.get_by_text("Status changed").count() > 0)
        await shot("08-builder")

        # Debate
        await page.goto(BASE + "/philosophy/debate"); await page.get_by_role("heading", name="Counterargument").wait_for()
        await page.get_by_role("radio", name="Can creativity justify personal sacrifice?").click()
        await page.get_by_role("button", name="W. Somerset Maugham").click()
        await page.get_by_label("Personal reflection").fill("Only one's own sacrifice can be justified.")
        await page.keyboard.press("Tab"); await page.wait_for_timeout(700)
        ok("debate ten steps", await page.get_by_text("Unresolved questions").count() > 0 and await page.get_by_text("Definitions").count() > 0)
        await shot("09-debate")

        # Sources
        await page.goto(BASE + "/philosophy/sources"); await page.get_by_text("gutenberg.org/ebooks/205").wait_for()
        ok("sources list (redirected)", "/philosophy/literature/philosophy" in page.url)

        # v2 routes render without errors
        v2 = {
            "/philosophy/suffering": "28",
            "/philosophy/suffering/concepts": "Suffering",
            "/philosophy/suffering/architecture": "",
            "/philosophy/suffering/matrices": "",
            "/philosophy/suffering/temporal": "",
            "/philosophy/suffering/counterfactual": "",
            "/philosophy/suffering/compare": "My Philosophy",
            "/philosophy/modeling": "",
            "/philosophy/modeling/decision": "",
            "/philosophy/modeling/marr": "Marr",
            "/philosophy/research": "RQ1",
            "/philosophy/research/design": "",
            "/philosophy/literature": "Inzlicht",
            "/philosophy/my-philosophy/meta": "",
            "/philosophy/reconstruction/schema": "",
        }
        for route, txt in v2.items():
            before = len(errs)
            await page.goto(BASE + route); await page.wait_for_load_state("networkidle"); await page.wait_for_timeout(500)
            has = (await page.get_by_text(txt).count() > 0) if txt else True
            ok("route " + route, has and len(errs) == before and await page.locator("main").count() > 0)
        await page.goto(BASE + "/philosophy/modeling"); await page.wait_for_timeout(800)
        ok("KaTeX renders", await page.locator(".katex").count() > 0)
        await page.goto(BASE + "/philosophy/suffering/architecture"); await page.locator(".react-flow__node").first.wait_for(timeout=15000)
        ok("causal architecture graph", await page.locator(".react-flow__node").count() >= 20)

        # Propositions seeded + editable + persist
        await page.goto(BASE + "/philosophy/my-philosophy")
        await page.get_by_text("Believing that suffering has meaning").first.wait_for()
        ok("propositions 001-006 seeded", await page.get_by_text("006").count() > 0)
        await page.locator("select[aria-label='Status']").first.select_option("investigating"); await page.wait_for_timeout(600)
        await page.reload(); await page.get_by_text("Believing that suffering has meaning").first.wait_for(); await page.wait_for_timeout(500)
        ok("proposition status persists", (await page.locator("select[aria-label='Status']").first.input_value()) == "investigating")

        # Matrix My Philosophy NoteBox persists
        await page.goto(BASE + "/philosophy/matrix"); await page.get_by_role("table").wait_for()
        await page.locator("textarea[aria-label='My Philosophy: Meaning of life']").fill("Meaning is made, not found."); await page.wait_for_timeout(900)
        await page.reload(); await page.get_by_role("table").wait_for(); await page.wait_for_timeout(800)
        ok("matrix My Philosophy note persists", (await page.locator("textarea[aria-label='My Philosophy: Meaning of life']").input_value()).startswith("Meaning is made"))

        # Persistence after reload
        await page.goto(BASE + "/philosophy/network"); await page.locator(".react-flow__node").first.wait_for()
        ok("network node persists", await page.locator(".react-flow__node", has_text="Suffering can be meaningful").count() == 1)
        await page.goto(BASE + "/philosophy/reconstruction"); await page.get_by_text("Believed success meant wealth").count()
        await page.wait_for_timeout(500)
        ok("timeline persists", await page.locator("input[value='Believed success meant wealth']").count() == 1)
        await page.get_by_role("tab", name="Reflections").click()
        await page.get_by_role("button", name="First reading of Camus").click()
        ok("reflection persists", (await page.get_by_label("Degree of uncertainty").input_value()) == "high")
        await page.get_by_role("tab", name="Younger self / present self").click()
        await shot("10-compare")
        await page.goto(BASE + "/philosophy/sandbox"); await page.wait_for_timeout(600)
        ok("decision persists", await page.get_by_text("Still undecided").count() > 0 or (await page.get_by_label("Your synthesis").input_value()).startswith("Still"))
        await page.goto(BASE + "/philosophy/debate")
        await page.get_by_role("radio", name="Can creativity justify personal sacrifice?").click(); await page.wait_for_timeout(500)
        ok("debate reflection persists", (await page.get_by_label("Personal reflection").input_value()).startswith("Only"))

        # Export JSON + MD
        async with page.expect_download() as d:
            await page.get_by_role("button", name="Export").click()
            await page.get_by_role("menuitem", name="Export my lab data (.json)").click()
        dl = await d.value; path = await dl.path(); txt = open(path).read()
        ok("json export contains data", "Honesty matters more than comfort" in txt and "First reading of Camus" in txt)
        async with page.expect_download() as d:
            await page.get_by_role("button", name="Export").click()
            await page.get_by_role("menuitem", name="Export my lab notes (.md)").click()
        dl = await d.value; md = open(await dl.path()).read()
        ok("markdown export", "Change careers?" in md)

        # Dark mode + mobile
        await page.goto(BASE + "/philosophy/library/camus")
        await page.emulate_media(color_scheme="dark")
        await page.locator("html.dark").wait_for()
        await shot("11-camus-dark")
        await page.set_viewport_size({"width": 390, "height": 844})
        await page.get_by_role("button", name="Open navigation").click()
        await page.get_by_role("link", name="Comparative Philosophy").click()
        await page.get_by_role("table").wait_for()
        await page.get_by_role("button", name="3 frameworks").click()
        await page.get_by_role("button", name="Ayn Rand").click()
        await page.get_by_role("button", name="4 frameworks").click()
        await shot("12-mobile-matrix")
        await page.locator("tbody button").first.click()
        dialog = page.get_by_role("dialog")
        await dialog.wait_for()
        ok("mobile matrix compares all selections", await dialog.locator("a[href$='#views']").count() == 4)
        await page.keyboard.press("Escape")
        await page.goto(BASE + "/philosophy/network")
        await page.locator(".react-flow__node").first.wait_for()
        await page.get_by_role("searchbox").fill("Suffering can be meaningful")
        await page.get_by_role("button", name="Next match").click()
        await page.get_by_role("heading", name="Suffering can be meaningful").wait_for()
        await page.get_by_role("combobox", name="Connect to").select_option(label="Walden")
        await page.get_by_role("button", name="Connect", exact=True).click()
        await page.get_by_label("Relation").wait_for()
        ok("mobile graph search and non-drag connection", "Walden" in await page.locator(".graph-inspector h2").inner_text())
        await page.emulate_media(color_scheme="light")

        # Existing modules still work
        await page.set_viewport_size({"width": 1440, "height": 900})
        await page.goto(BASE + "/library"); await page.wait_for_timeout(800)
        await page.locator("a[href^='/projects/']").first.click()
        await page.wait_for_url("**/projects/**"); await page.wait_for_timeout(1500)
        ok("existing project opens", "/projects/" in page.url)

        print("ERRORS:", errs[:20])
        print(f"{sum(r for _, r in results)}/{len(results)} passed")
        await b.close()
        if errs or not all(passed for _, passed in results):
            raise SystemExit(1)

asyncio.run(main())

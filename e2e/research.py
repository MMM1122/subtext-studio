"""Run with e2e/run.py in a fresh browser context. Uses only synthetic test notes."""
import re
import json
import os
from pathlib import Path
from playwright.async_api import expect

BASE = os.environ.get("BASE_URL", "http://localhost:3000").rstrip("/") + "/philosophy/"


async def run(page, shot):
    page.set_default_timeout(12000)
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))

    async def go(path):
        await page.goto(BASE + path, wait_until="networkidle")
        await page.locator("#phil-main").wait_for()

    def label(text):
        return page.get_by_label(text, exact=True)

    def button(text):
        return page.get_by_role("button", name=text, exact=True)

    async def edit(text, value):
        field = label(text)
        await field.fill(value)
        await field.blur()
        await page.wait_for_timeout(240)

    await go("suffering")
    await shot("lab-premise")
    await page.get_by_role("link", name="Definitions", exact=True).click()
    await label("Search concepts").fill("effort")
    await page.locator('a[href="#concepts/effort"]').click()
    await edit("English", "Synthetic definition")
    await button("Add competing definition").click()
    await edit("Competing definition 1", "Test distinction")
    await page.reload(wait_until="networkidle")
    await expect(label("English")).to_have_value("Synthetic definition")
    await page.get_by_role("link", name="Background reading").click()
    await edit("My reading notes", "A synthetic reading")
    print("PASS competing definitions, concept to paper navigation and private notes")

    await go("suffering#matrices")
    await label("Scenario").select_option("A")
    await expect(label("Interest · I")).to_have_value("2")
    await label("Interest · I").press("End")
    await expect(label("Interest · I")).to_have_value("10")
    await button("Interest × Difficulty").click()
    await expect(page.locator(".rs-active")).to_have_text("Enjoyable challenge")
    await shot("lab-quadrants")
    await page.get_by_role("link", name="Use these inputs").click()
    await expect(label("Interest · I")).to_have_value("10")
    await button("Interaction").click()
    await label("Interaction pair").select_option("EO")
    await expect(page.locator(".rs-metrics strong")).to_have_count(3)
    await button("Bayesian odds").click()
    await expect(button("Bayesian odds")).to_have_attribute("aria-pressed", "true")
    await shot("lab-model")
    print("PASS scenario continuity across matrices and model families")

    await go("suffering#time")
    await label("Event").fill("New test event")
    await button("Add event").click()
    await page.get_by_text("8. New test event").first.wait_for(state="attached")
    await go("suffering#map")
    await expect(page.locator(".rs-map .react-flow__node")).to_have_count(32)
    await page.locator(".rs-map .react-flow__edge").first.wait_for()
    await shot("lab-map")
    await label("New node").fill("Test pathway")
    await button("Add node").click()
    await expect(page.locator(".rs-map .react-flow__node")).to_have_count(33)
    await expect(page.get_by_role("combobox", name="Target node").locator("option:checked")).to_contain_text("Test pathway")
    await button("Set link").click()
    await page.locator(".rs-two p", has_text="Complexity → Test pathway").wait_for()
    await page.reload(wait_until="networkidle")
    await expect(page.locator(".rs-map .react-flow__node")).to_have_count(33)
    await page.locator(".rs-two p", has_text="Complexity → Test pathway").wait_for()
    print("PASS temporal event, causal edits and persisted connection")

    await go("research#questions")
    await label("New entry").fill("Does this example replicate?")
    await button("Create").click()
    await expect(page.get_by_role("textbox", name="Working statement")).to_have_value("Does this example replicate?")
    await page.get_by_role("combobox",name="Priority").select_option("high")
    await page.get_by_role("link", name="Use this question").click()
    await page.get_by_role("heading",name="Does this example replicate?",exact=True).wait_for()
    await page.get_by_role("combobox", name="Design",exact=True).select_option("within")
    await page.get_by_text("Counterbalance task order", exact=False).wait_for()
    await page.get_by_role("link", name="Simulate the factorial").click()
    await button("Bayesian sensitivity").click()
    await label("Prior SD").press("ArrowRight")
    await expect(page.locator(".rs-plot")).to_have_count(2)
    await shot("lab-factorial")
    async with page.expect_download() as downloaded:
        await button("Download synthetic CSV").click()
    csv = Path(await (await downloaded.value).path()).read_text()
    assert len(csv.splitlines()) == 49 and "synthetic_group" in csv
    print("PASS research question, design selection, regression and synthetic CSV")

    await go("builder#propositions/3")
    await page.get_by_role("combobox", name="Status",exact=True).select_option("investigating")
    await edit("Counterexamples", "Synthetic counterexample")
    await button("Save version").click()
    await label("Previous version").wait_for()
    await edit("Counterexamples", "Revised counterexample")
    await page.get_by_text("Compare with current").click()
    await expect(page.locator(".rs-change")).to_contain_text("Synthetic counterexample")
    await label("Related material").select_option("model")
    await button("Link").click()
    await button("Unlink").wait_for()
    await shot("lab-versions")
    print("PASS proposition version, diff and cross-link")

    async with page.expect_download() as downloaded:
        await button("Export").click()
        await page.get_by_role("menuitem", name="Export my lab data (.json)").click()
    backup = Path(await (await downloaded.value).path())
    content = backup.read_text()
    assert json.loads(content)["schemaVersion"] == 2 and all(value in content for value in [
        "Synthetic definition", "A synthetic reading", "New test event", "Revised counterexample", "Test pathway"
    ])
    await edit("Counterexamples", "Transient value")
    await page.locator('input[type="file"]').set_input_files(backup)
    await button("Merge").click()
    await expect(label("Counterexamples")).to_have_value("Revised counterexample")
    async with page.expect_download() as downloaded:
        await button("Export").click()
        await page.get_by_role("menuitem", name="Export my lab notes (.md)").click()
    assert "Revised counterexample" in Path(await (await downloaded.value).path()).read_text()
    print("PASS JSON export, restore and Markdown")

    await go("sandbox")
    await label("Use a scenario template").select_option("0")
    await expect(label("Action 1")).to_have_value("Enter a PhD program")
    await edit("Without external reward · Take a paid role", "Paid role test")
    await page.locator("section li").first.get_by_role("button").click()
    await expect(label("Action 1")).to_have_value("Take a paid role")
    await expect(label("Without external reward · Take a paid role")).to_have_value("Paid role test")
    print("PASS decision template and action deletion")

    await page.set_viewport_size({"width":390, "height":844})
    await page.emulate_media(color_scheme="dark")
    await page.get_by_role("radio", name="中文").click()
    for path in ("suffering#concepts", "suffering#compare", "suffering#map", "suffering#time",
                 "suffering#matrices", "modeling", "research#questions", "research#simulation",
                 "sources#papers", "builder#propositions", "reconstruction#schema"):
        await go(path)
        await page.locator(".rs-panel").first.wait_for()
        assert await page.locator("#phil-main").evaluate("el=>el.scrollWidth<=el.clientWidth+1"), path
        if path in ("suffering#matrices","modeling","research#questions"):
            await shot("lab-mobile-" + path.replace("#", "-"))
    await expect(page.locator("html")).to_have_class(re.compile("dark"))
    assert await page.get_by_text("信念重建", exact=True).count()
    assert not errors, errors
    print("PASS 11 mobile dark-mode sections in Simplified Chinese, no uncaught errors")

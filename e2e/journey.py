"""Exercise the reading timeline in an isolated profile, using synthetic data."""
import json
import os
from playwright.async_api import expect

BASE = os.environ.get("BASE_URL", "http://localhost:3000").rstrip("/") + "/philosophy"


async def run(page, shot):
    errors, leaks = [], []
    page.set_default_timeout(12000)
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.on("console", lambda msg: errors.append(msg.text) if msg.type == "error" else None)
    page.on("request", lambda r: leaks.append(r.url) if "synthetic-local" in r.url + (r.post_data or "") else None)

    async def go(fragment):
        await page.goto(BASE + "/builder#meta/journey/" + fragment, wait_until="networkidle")
        await page.locator(".jm-chapter").wait_for()

    async def edit(label, text):
        field = page.get_by_label(label, exact=True)
        await field.fill(text)
        await field.blur()

    async def fits():
        assert await page.locator("#phil-main").evaluate("e=>e.scrollWidth<=e.clientWidth+1"), page.url

    await page.goto(BASE, wait_until="networkidle")
    await page.locator('a[href$="#meta/journey/solitude"]').click()
    await expect(page.locator(".jm-heading h1")).to_have_text("The Evolution of My Mind")
    await expect(page.locator(".jm-stages a")).to_have_count(5)
    await expect(page.locator(".jm-memory dd")).to_have_count(0)
    await shot("jm-index")
    await page.locator(".jm-stages a").first.click()
    await expect(page.locator(".jm-chapter")).to_have_count(0)
    await page.locator(".jm-stages a").first.click()
    await page.locator(".jm-memory summary").click()
    await edit("Personal impression", "synthetic-local-existing")
    await expect(page.locator(".jm-memory dd")).to_have_text("synthetic-local-existing")
    await page.locator(".jm-import summary").click()
    data = {"format": "subtext-memories-v1", "entries": [
        {"reading": "thoreau", "impression": "skip", "questions": "synthetic-local-unknown"},
        {"reading": "collision", "feelings": "synthetic-local-cross-book"}]}
    await page.locator(".jm-import input").set_input_files(
        {"name":"demo.json", "mimeType":"application/json", "buffer":json.dumps(data).encode()})
    await expect(page.locator(".jm-import [role=status]")).to_contain_text("2 fields added")
    await expect(page.locator(".jm-memory dd")).to_have_text(["synthetic-local-existing","synthetic-local-unknown"])
    await page.locator(".jm-import summary").click()
    await edit("My interpretation today", "synthetic-local-first")
    await page.get_by_role("button", name="Save version").click()
    await page.get_by_label("Previous version").wait_for()
    await edit("My interpretation today", "synthetic-local-second")
    await page.reload(wait_until="networkidle")
    await expect(page.get_by_label("My interpretation today")).to_have_value("synthetic-local-second")
    await page.get_by_text("Compare with current", exact=True).click()
    await expect(page.locator(".rs-history table")).to_contain_text("synthetic-local-first")
    print("PASS local import, conflict handling, collapsible timeline, versions and reload")
    await page.locator(".jm-stages a").nth(1).click()
    await expect(page.locator(".jm-pair strong")).to_have_text(["Schopenhauer → Nietzsche", "Nietzsche → Schopenhauer"])
    await expect(page.locator(".jm-reading")).to_contain_text("posthumous compilation")
    await expect(page.locator(".jm-study .jm-memory dd")).to_have_text("synthetic-local-cross-book")
    await expect(page.locator(".jm-reading .jm-memory dd")).to_have_count(0)
    await edit("My interpretation today", "synthetic-local-N")
    await page.locator(".jm-shortcuts a").last.click()
    await expect(page.locator(".jm-byline")).to_contain_text("Arthur Schopenhauer")
    await expect(page.get_by_label("My interpretation today")).to_have_value("")
    await page.locator(".jm-stages a").nth(2).click()
    await expect(page.locator(".jm-columns aside a span")).to_have_text(["Albert Camus","W. Somerset Maugham"])
    await page.locator(".jm-shortcuts a").last.click()
    await expect(page.locator(".jm-byline")).to_contain_text("The Moon and Sixpence")
    await page.locator(".jm-stages a").nth(3).click()
    await expect(page.locator(".jm-byline")).to_contain_text("The Fountainhead")
    await page.locator(".jm-reading a[href$='/integration/rand']").click()
    await expect(page.locator(".jm-map nav a")).to_have_count(6)
    await expect(page.locator(".jm-map nav a [data-kind=similar]")).to_have_count(6)
    rel = page.get_by_label("Relationship", exact=True)
    target = page.get_by_label("Linked proposition", exact=True)
    await expect(rel.locator("option")).to_have_count(7)
    await rel.select_option("independent")
    await target.select_option("9")
    await edit("Why I see this connection", "synthetic-local-independent")
    await page.reload(wait_until="networkidle")
    await expect(rel).to_have_value("independent")
    await expect(target).to_have_value("9")
    await expect(page.get_by_label("Why I see this connection")).to_have_value("synthetic-local-independent")
    await page.locator(".jm-map").scroll_into_view_if_needed()
    await shot("jm-map")
    await page.locator(".jm-network a").click()
    await page.locator('a[href$="integration/rand"]').wait_for()
    await page.locator('a[href$="integration/rand"]').click()
    await expect(target).to_have_value("9")
    await page.locator('.jm-map a[href="#propositions/9"]').click()
    await expect(page.locator(".rs-catalog .rs-panel h2")).to_contain_text("disregard")
    await expect(page.get_by_label("Status", exact=True)).to_have_value("proposed")
    await page.get_by_role("tab", name="Meta-reasoning").click()
    await page.get_by_label("Prompt", exact=True).wait_for()
    await page.locator(".rs-nav a").nth(1).click()
    await expect(page.locator(".jm-memory dd").first).to_have_text("synthetic-local-existing")
    print("PASS paired books, independent relationships, network roundtrip and original notebook")
    for width in (320,768,1024,1180):
        await page.set_viewport_size({"width":width,"height":844})
        await fits()
    await page.set_viewport_size({"width":390,"height":844})
    await page.emulate_media(color_scheme="dark")
    await page.get_by_role("radio",name="中文").click()
    for stage in ("solitude","collision/nietzsche","collision/schopenhauer","recalibration/camus","recalibration/maugham","reconstruction","integration/rand"):
        await go(stage)
        await expect(page.locator(".jm-heading h1")).to_have_text("思想的演变")
        await fits()
        if stage=="solitude":
            await shot("jm-mobile")
        if stage=="integration/rand":
            await page.locator(".jm-map nav").scroll_into_view_if_needed()
            await shot("jm-map-mobile")
            await expect(page.get_by_label("关系类型")).to_have_value("independent")
    assert not errors and not leaks, (errors,leaks)
    print("PASS mobile dark Chinese layouts, no private markers in requests")

"""My Philosophy V1.1. Run with e2e/run.py in a separate browser profile."""
import os
from pathlib import Path
from playwright.async_api import expect

BASE = os.environ.get("BASE_URL", "http://localhost:3000").rstrip("/") + "/philosophy/"


async def run(page, shot):
    page.set_default_timeout(12000)
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.on("console", lambda message: errors.append(message.text) if message.type == "error" else None)

    async def go(path):
        await page.goto(BASE + path, wait_until="networkidle")
        await page.locator("#phil-main").wait_for()

    def role(kind, label):
        return page.get_by_role(kind, name=label, exact=True)

    async def edit(label, value):
        field = page.get_by_label(label, exact=True)
        await field.fill(value)
        await field.blur()
        await page.wait_for_timeout(200)

    await go("builder")
    await expect(page.locator(".pf-principles > div > a")).to_have_count(9)
    await expect(page.locator(".pf-tools a")).to_have_count(6)
    await shot("pf-home")
    await page.locator(".pf-principles > div > a").last.click()
    await role("heading", "Peaceful Striving").wait_for()
    await role("combobox", "My position on this principle").select_option("accepted")
    await edit("My interpretation", "Test interpretation")
    await role("link", "Compare V1.0 and V1.1").click()
    await expect(page.locator(".pf-diff tbody tr")).to_have_count(16)
    await page.get_by_label("Show additions only").check()
    await expect(page.locator(".pf-diff tbody tr")).to_have_count(10)
    await role("link", "P007").click()
    await page.locator(".pf-critique summary").click()
    await page.get_by_text("Boundary condition", exact=True).wait_for()
    await role("combobox", "Status").select_option("accepted")
    await expect(page.locator('a[href="#propositions/7"] small')).to_contain_text("Accepted")
    await page.locator('a[href="#propositions/8"]').click()
    await expect(page.locator(".rs-catalog .rs-panel h2")).to_contain_text("Personal fulfillment")
    await role("combobox", "Status").select_option("rejected")
    await expect(page.locator('a[href="#propositions/8"] small')).to_contain_text("Rejected")
    await role("tab", "Influences & positions").click()
    authors = ["Arthur Schopenhauer", "Friedrich Nietzsche", "Henry David Thoreau",
               "Albert Camus", "Ayn Rand", "W. Somerset Maugham"]
    assert await page.locator(".pf-map b").all_text_contents() == authors
    await expect(page.locator(".rs-two > section").first).to_contain_text("Peaceful Striving")
    await expect(page.locator(".rs-two > section").first).to_contain_text("retain authority")
    await expect(page.locator(".rs-two > section").last).to_contain_text("fulfillment")
    await expect(page.locator(".rs-two > section").last).not_to_contain_text("retain authority")
    await page.locator(".pf-map button").last.click()
    await edit("What influenced me", "Private example")
    await shot("pf-influences")
    print("PASS 9 principles, edition diff, six influences and separate positions")

    await go("builder#individualism")
    await expect(role("combobox", "Concept A").locator("option")).to_have_count(11)
    await role("combobox", "Concept A").select_option("autonomy")
    await edit("My interpretation · Autonomy", "Synthetic interpretation")
    await role("link", "Comparative Literature").click()
    await expect(page.locator(".pf-comparison section")).to_have_count(11)
    await edit("My position · Individual autonomy", "Third perspective")
    await role("link", "Responsibility Audit").click()
    await page.get_by_label("New responsibility").fill("Synthetic audit")
    await role("button", "Start audit").click()
    await role("button", "Social expectation").click()
    await role("button", "Consent").click()
    await edit("Who bears the cost?", "Sample group")
    await role("combobox", "My assessment").select_option("mixed")
    await role("button", "Save version").click()
    await page.get_by_label("Previous version").wait_for()
    await page.reload(wait_until="networkidle")
    await expect(role("button", "Consent")).to_have_attribute("aria-pressed", "true")
    await expect(page.get_by_label("Who bears the cost?")).to_have_value("Sample group")
    print("PASS concepts, literary comparison and responsibility audit")

    await role("link", "Ethical Decision Sandbox").click()
    await expect(role("combobox", "Scenario").locator("option")).to_have_count(5)
    await role("combobox", "Scenario").select_option("D")
    await expect(role("combobox", "Scenario")).to_have_value("D")
    await role("button", "All dimensions").click()
    await expect(page.locator(".pf-field")).to_have_count(12)
    await edit("Action A", "Synthetic option")
    await edit("Impact on others · A", "Test impact")
    await edit("Final judgment", "Provisional")
    await page.locator('a[href$="#constrained/D"]').click()
    await expect(role("combobox", "Scenario")).to_have_value("D")
    await page.get_by_text("A · Synthetic option", exact=True).first.wait_for()
    await role("combobox", "Objective function").select_option("custom")
    await role("slider", "Weight · Intrinsic interest value").press("End")
    await expect(role("slider", "Weight · Intrinsic interest value")).to_have_value("3")
    await shot("pf-model")
    await role("button", "Constraints").click()
    await role("combobox", "Other people’s rights").select_option("hard")
    await page.get_by_text("No action clears", exact=False).wait_for()
    checks = page.locator(".pf-rule .pf-columns select")
    await checks.nth(0).select_option("miss")
    await checks.nth(1).select_option("met")
    await role("combobox", "Time").select_option("soft")
    await page.get_by_text("A · Excluded", exact=True).wait_for()
    await page.get_by_text("C · Pending", exact=True).wait_for()
    await page.get_by_text("Maximum under these assumptions · B", exact=False).wait_for()
    await role("button", "Sensitivity").click()
    await page.get_by_text("View data table").click()
    await expect(page.locator(".rs-plot tbody tr")).to_have_count(13)
    await page.reload(wait_until="networkidle")
    await page.get_by_text("A · Excluded", exact=True).wait_for()
    await page.get_by_role("link", name="Edit actions and judgment").click()
    await expect(page.get_by_label("Final judgment")).to_have_value("Provisional")
    print("PASS case context, weighted objective, hard and soft limits, Pareto and sensitivity")

    await go("builder#manifesto")
    await expect(page.locator(".pf-manifesto p")).to_have_count(9)
    await edit("Private draft", "Synthetic draft")
    await role("button", "Save version").click()
    await page.get_by_label("Previous version").wait_for()
    async with page.expect_download() as downloaded:
        await role("button", "Export").click()
        await page.get_by_role("menuitem", name="Export my lab data (.json)").click()
    path = Path(await (await downloaded.value).path())
    assert all(x in path.read_text() for x in ("Synthetic draft", "Private example", "Synthetic option",
                                               "Third perspective", "Test impact", "Test interpretation"))
    await edit("Private draft", "Changed draft")
    await page.locator('input[type="file"]').set_input_files(path)
    await role("button", "Merge").click()
    await expect(page.get_by_label("Private draft")).to_have_value("Synthetic draft")
    print("PASS local drafts, versions, JSON export and recovery")
    await page.set_viewport_size({"width":390, "height":844})
    await page.emulate_media(color_scheme="dark")
    await role("radio", "中文").click()
    for route in ("builder","builder#influences","builder#manifesto","builder#individualism","builder#literature",
                  "builder#ethics/E","builder#responsibility","builder#review","builder#pursuit","builder#propositions/16",
                  "modeling#constrained/D"):
        await go(route)
        assert await page.locator("#phil-main").evaluate("e=>e.scrollWidth<=e.clientWidth+1"), route
        if route in ("builder","builder#influences","modeling#constrained/D"):
            await shot("pf-mobile-"+route.replace("#","-").replace("/","-"))
    await role("heading", "约束效用模型").wait_for()
    assert not errors, errors
    print("PASS 11 mobile Chinese layouts in dark mode, no browser errors")

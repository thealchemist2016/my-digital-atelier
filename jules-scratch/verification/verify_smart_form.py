from playwright.sync_api import sync_playwright, Page, expect

def run(playwright):
    browser = playwright.chromium.launch()
    page = browser.new_page()

    page.goto("http://localhost:3000")
    page.wait_for_timeout(2000)

    # Scroll to the form
    form_heading = page.get_by_role("heading", name="Step 1: The Core Idea")
    form_heading.scroll_into_view_if_needed()
    page.wait_for_timeout(500)

    # --- Step 1: Core Idea ---
    page.screenshot(path="jules-scratch/verification/smart_form_step1.png")
    page.get_by_text("Web App", exact=True).click()
    page.get_by_placeholder("Describe your idea here...").fill("A portfolio that is also a product.")
    page.get_by_role("button", name="Next", exact=True).click()
    page.wait_for_timeout(500)

    # --- Step 2: Project Details ---
    page.screenshot(path="jules-scratch/verification/smart_form_step2.png")
    # Note: Interacting with a range slider in Playwright can be tricky.
    # We will just verify it exists and then click the feature cards.
    expect(page.locator('input[type="range"]')).to_be_visible()
    page.get_by_text("User Accounts").click()
    page.get_by_text("Dashboard").click()
    page.get_by_role("button", name="Next", exact=True).click()
    page.wait_for_timeout(500)

    # --- Step 3: Your Details ---
    page.screenshot(path="jules-scratch/verification/smart_form_step3.png")
    page.get_by_placeholder("Your Name").fill("Michael")
    page.get_by_placeholder("Your Email").fill("michael@example.com")
    page.get_by_role("button", name="Next", exact=True).click()
    page.wait_for_timeout(500)

    # --- Step 4: Review & Submit ---
    page.screenshot(path="jules-scratch/verification/smart_form_step4.png")
    expect(page.get_by_text("Web App", exact=True)).to_be_visible()
    expect(page.get_by_text("A portfolio that is also a product.")).to_be_visible()
    expect(page.get_by_text("User Accounts, Dashboard")).to_be_visible()
    expect(page.get_by_text("Michael", exact=True)).to_be_visible()
    expect(page.get_by_text("michael@example.com", exact=True)).to_be_visible()
    page.get_by_role("button", name="Submit").click()
    page.wait_for_timeout(1000)

    # --- Step 5: Success ---
    page.screenshot(path="jules-scratch/verification/smart_form_step5.png")
    expect(page.get_by_role("heading", name="Thank You!")).to_be_visible()

    browser.close()

with sync_playwright() as playwright:
    run(playwright)

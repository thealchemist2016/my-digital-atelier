from playwright.sync_api import sync_playwright

def run(playwright):
    browser = playwright.chromium.launch()
    page = browser.new_page()
    page.goto("http://localhost:3000")

    # Scroll to the idea form
    idea_form = page.locator("#idea-form")
    idea_form.scroll_into_view_if_needed()
    page.wait_for_timeout(500)

    # Take a screenshot
    page.screenshot(path="jules-scratch/verification/idea_form_step1_hover_fix.png")
    browser.close()

with sync_playwright() as playwright:
    run(playwright)

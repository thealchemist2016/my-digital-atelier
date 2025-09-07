import re
from playwright.sync_api import sync_playwright, expect

def run(playwright):
    print("Starting playwright script...")
    browser = playwright.chromium.launch()
    page = browser.new_page()
    page.goto("http://localhost:3000/projects/group-project")

    # Expect the URL to be correct
    expect(page).to_have_url(re.compile(r"/projects/.*"))
    page.wait_for_load_state("networkidle")

    # Scroll down to see the rest of the content
    page.evaluate("window.scrollBy(0, 500)")
    page.wait_for_timeout(1000) # Increased timeout

    # Take a screenshot of the project detail page
    page.screenshot(path="jules-scratch/verification/project_detail_page_styled_scrolled.png")
    browser.close()
    print("Script finished.")

with sync_playwright() as playwright:
    run(playwright)

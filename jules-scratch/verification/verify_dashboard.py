from playwright.sync_api import sync_playwright, expect

def run(playwright):
    browser = playwright.chromium.launch()
    page = browser.new_page()
    page.goto("http://localhost:3000")

    # Wait for the redirect to the dashboard
    expect(page).to_have_url("http://localhost:3000/dashboard")

    # Take a screenshot
    page.screenshot(path="jules-scratch/verification/dashboard_page.png")
    browser.close()

with sync_playwright() as playwright:
    run(playwright)

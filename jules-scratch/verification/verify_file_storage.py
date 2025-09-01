from playwright.sync_api import sync_playwright

def run(playwright):
    browser = playwright.chromium.launch()
    page = browser.new_page()

    # 1. Navigate to the homepage
    page.goto("http://localhost:3000")
    page.wait_for_timeout(2000)

    # Scroll to the form
    form_heading = page.get_by_role("heading", name="Step 1: The Core Idea")
    form_heading.scroll_into_view_if_needed()
    page.wait_for_timeout(500)

    # --- Step 1: Core Idea ---
    page.get_by_placeholder("Describe your idea here...").fill("A revolutionary new social media app for cats.")
    page.get_by_role("button", name="Next", exact=True).click()
    page.wait_for_timeout(500)

    # --- Step 2: Your Details ---
    page.get_by_placeholder("Your Name").fill("Mr. Whiskers")
    page.get_by_placeholder("Your Email").fill("mr.whiskers@example.com")
    page.get_by_role("button", name="Next", exact=True).click()
    page.wait_for_timeout(500)

    # --- Step 3: Review & Submit ---
    page.get_by_role("button", name="Submit").click()

    # Wait for the submission to be processed
    page.wait_for_timeout(2000)

    browser.close()

with sync_playwright() as playwright:
    run(playwright)

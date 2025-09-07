from playwright.sync_api import sync_playwright, expect

def test_auth_flow(playwright):
    browser = playwright.chromium.launch()
    context = browser.new_context()
    page = context.new_page()

    # Capture console logs
    page.on("console", lambda msg: print(f"Browser console: {msg.text}"))

    # 1. Non-authenticated user is redirected to login
    page.goto("http://localhost:3000/dashboard")
    expect(page).to_have_url("http://localhost:3000/login")
    print("Redirect to login page verified.")

    # 2. Login with incorrect credentials
    page.locator("input[name='username']").fill("wronguser")
    page.locator("input[name='password']").fill("wrongpassword")
    page.locator("button[type='submit']").click()
    error_message = page.locator("[data-testid='error-message']")
    expect(error_message).to_have_text("Invalid credentials")
    print("Incorrect login verified.")

    # 3. Login with correct credentials
    page.locator("input[name='username']").fill("admin")
    page.locator("input[name='password']").fill("password")
    page.locator("button[type='submit']").click()
    expect(page).to_have_url("http://localhost:3000/dashboard")
    print("Correct login and redirect to dashboard verified.")
    page.wait_for_timeout(10000) # Increased timeout to 10 seconds

    # Take a screenshot of the dashboard
    page.screenshot(path="jules-scratch/verification/dashboard_after_login.png")

    browser.close()

with sync_playwright() as playwright:
    test_auth_flow(playwright)

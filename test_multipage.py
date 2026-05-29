import asyncio
import pytest
from playwright.async_api import async_playwright

@pytest.mark.asyncio
async def test_multipage_site(http_server):
    base_url = http_server

    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        context = await browser.new_context(viewport={'width': 1920, 'height': 1080})
        page = await context.new_page()

        try:
            # Basic smoke test: make sure the site loads and navigation works.
            await page.goto(f"{base_url}/index.html", wait_until='load', timeout=8000)
            assert await page.locator('text=Step Into a World of Discoveries').count() > 0

            # Navigate to Destinations
            await page.click('a.h_link:has-text("DESTINATIONS")')
            await page.wait_for_load_state('load', timeout=8000)
            assert 'destinations.html' in page.url

            # Back to home
            await page.click('a.h_link:has-text("HOME")')
            await page.wait_for_load_state('load', timeout=8000)
            assert 'index.html' in page.url or page.url.endswith('/')

        finally:
            for obj in (page, context, browser):
                try:
                    await obj.close()
                except Exception:
                    pass

if __name__ == '__main__':
    asyncio.run(test_multipage_site())

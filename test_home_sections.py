import asyncio
import pytest
from playwright.async_api import async_playwright

@pytest.mark.asyncio
async def test_home_page_sections(http_server):
    base_url = http_server

    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        context = await browser.new_context(viewport={'width': 1920, 'height': 1080})
        page = await context.new_page()
        
        try:
            # Simple smoke test: load the main page and verify key elements exist.
            # Use DOMContentLoaded so we don't stall waiting for 3rd-party assets to load.
            await page.goto(
                f'{base_url}/index.html', wait_until='domcontentloaded', timeout=30000
            )

            # Validate important text exists (hero headline + nav links)
            assert await page.locator('text=Step Into a World of Discoveries').count() > 0
            assert await page.locator('a.h_link:has-text("DESTINATIONS")').count() > 0
            assert await page.locator('a.h_link:has-text("HOME")').count() > 0

            # Verify basic navigation works (Home -> Destinations -> Home)
            await page.click('a.h_link:has-text("DESTINATIONS")')
            await page.wait_for_load_state('domcontentloaded', timeout=15000)
            assert 'destinations.html' in page.url

            await page.click('a.h_link:has-text("HOME")')
            await page.wait_for_load_state('domcontentloaded', timeout=15000)
            assert 'index.html' in page.url or page.url.endswith('/')

        finally:
            # Clean up any open Playwright objects.
            for obj in (page, context, browser):
                try:
                    await obj.close()
                except Exception:
                    pass
    
    print("\n" + "="*80)
    print("TESTING COMPLETE")
    print("="*80)

if __name__ == '__main__':
    asyncio.run(test_home_page_sections())

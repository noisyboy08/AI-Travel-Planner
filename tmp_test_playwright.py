import asyncio
from playwright.async_api import async_playwright

async def main():
    print('starting')
    async with async_playwright() as p:
        print('playwright started')
        browser = await p.chromium.launch(headless=True)
        print('browser launched')
        await browser.close()
        print('browser closed')

asyncio.run(main())

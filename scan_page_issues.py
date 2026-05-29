import asyncio
from playwright.async_api import async_playwright
import sys
import io

# Fix Windows console encoding
if sys.platform == 'win32':
    sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8', errors='replace')
    sys.stderr = io.TextIOWrapper(sys.stderr.buffer, encoding='utf-8', errors='replace')

async def document_page_issues():
    findings = []
    
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        context = await browser.new_context(viewport={'width': 1920, 'height': 1080})
        page = await context.new_page()
        
        console_messages = []
        js_errors = []
        
        page.on('console', lambda msg: console_messages.append(f"{msg.type}: {msg.text}"))
        page.on('pageerror', lambda err: js_errors.append(str(err)))
        
        try:
            print("="*80)
            print("DOCUMENTING PAGE ISSUES - BLACK SPOTS & BROKEN AREAS")
            print("="*80)
            
            # Navigate and wait
            print("\n[STEP 1] Navigating to http://127.0.0.1:8000/index.html")
            await page.goto('http://127.0.0.1:8000/index.html', wait_until='networkidle')
            
            print("[STEP 2] Waiting 5 seconds for full page load...")
            await asyncio.sleep(5)
            
            # Get total page height
            page_height = await page.evaluate('document.documentElement.scrollHeight')
            viewport_height = await page.evaluate('window.innerHeight')
            
            print(f"\nPage Statistics:")
            print(f"  Total Page Height: {page_height}px")
            print(f"  Viewport Height: {viewport_height}px")
            print(f"  Total Scrollable: {page_height - viewport_height}px")
            
            # Take screenshots at intervals
            print("\n" + "="*80)
            print("SCROLLING AND CAPTURING SCREENSHOTS")
            print("="*80)
            
            scroll_positions = []
            screenshot_count = 0
            
            # Calculate scroll positions (every 1000px)
            current_scroll = 0
            while current_scroll <= page_height:
                scroll_positions.append(current_scroll)
                current_scroll += 1000
            
            # Ensure we capture the very bottom
            if scroll_positions[-1] < page_height - viewport_height:
                scroll_positions.append(page_height - viewport_height)
            
            print(f"\nWill capture {len(scroll_positions)} screenshots at positions:")
            for pos in scroll_positions:
                print(f"  - {pos}px")
            
            # Capture screenshots at each position
            for i, scroll_pos in enumerate(scroll_positions, 1):
                print(f"\n[Screenshot {i}/{len(scroll_positions)}] Scroll position: {scroll_pos}px")
                
                # Scroll to position
                await page.evaluate(f'window.scrollTo(0, {scroll_pos})')
                await asyncio.sleep(1)  # Wait for any lazy loading
                
                # Get actual scroll position (might differ if at bottom)
                actual_scroll = await page.evaluate('window.scrollY')
                
                # Take screenshot
                filename = f'page_scan_{i:02d}_scroll_{actual_scroll}.png'
                await page.screenshot(path=filename)
                
                print(f"  Saved: {filename}")
                print(f"  Actual scroll: {actual_scroll}px")
                
                # Analyze visible content
                # Check for broken images
                broken_images = await page.evaluate('''() => {
                    const images = Array.from(document.querySelectorAll('img'));
                    const broken = images.filter(img => {
                        const rect = img.getBoundingClientRect();
                        const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
                        return isVisible && (!img.complete || img.naturalHeight === 0);
                    });
                    return broken.map(img => ({
                        src: img.src,
                        alt: img.alt,
                        top: img.getBoundingClientRect().top
                    }));
                }''')
                
                # Check for empty dark sections
                dark_sections = await page.evaluate('''() => {
                    const elements = Array.from(document.querySelectorAll('section, div[class*="section"]'));
                    const dark = elements.filter(el => {
                        const rect = el.getBoundingClientRect();
                        const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
                        if (!isVisible) return false;
                        
                        const style = window.getComputedStyle(el);
                        const bg = style.backgroundColor;
                        const color = style.color;
                        
                        // Check if background is very dark
                        const isDark = bg.includes('rgb') && 
                            (bg.match(/rgb\\((\\d+),\\s*(\\d+),\\s*(\\d+)/) || []).slice(1)
                                .map(Number)
                                .reduce((a, b) => a + b, 0) < 150;
                        
                        // Check if element has minimal content
                        const hasMinimalContent = el.textContent.trim().length < 50 && 
                            el.querySelectorAll('img, video').length === 0;
                        
                        return isDark && hasMinimalContent;
                    });
                    
                    return dark.map(el => ({
                        tag: el.tagName,
                        id: el.id,
                        className: el.className,
                        top: el.getBoundingClientRect().top,
                        height: el.getBoundingClientRect().height,
                        text: el.textContent.trim().substring(0, 100)
                    }));
                }''')
                
                # Report findings for this position
                if broken_images and len(broken_images) > 0:
                    print(f"  [!] BROKEN IMAGES FOUND: {len(broken_images)}")
                    for img in broken_images:
                        print(f"      - {img['src'][:80]}...")
                
                if dark_sections and len(dark_sections) > 0:
                    print(f"  [!] POTENTIALLY EMPTY DARK SECTIONS: {len(dark_sections)}")
                    for section in dark_sections:
                        print(f"      - {section['tag']} (id={section['id']}, height={section['height']}px)")
                
                findings.append({
                    'screenshot_num': i,
                    'scroll_position': actual_scroll,
                    'filename': filename,
                    'broken_images': broken_images,
                    'dark_empty_sections': dark_sections
                })
            
            # Final analysis
            print("\n" + "="*80)
            print("COMPLETE PAGE ANALYSIS")
            print("="*80)
            
            total_broken_images = sum(len(f['broken_images']) for f in findings)
            total_dark_sections = sum(len(f['dark_empty_sections']) for f in findings)
            
            print(f"\nTotal Broken Images: {total_broken_images}")
            print(f"Total Empty Dark Sections: {total_dark_sections}")
            
            if total_broken_images > 0:
                print("\n[!] BROKEN IMAGES DETAILS:")
                for f in findings:
                    if f['broken_images']:
                        print(f"  At scroll {f['scroll_position']}px:")
                        for img in f['broken_images']:
                            print(f"    - {img['src']}")
            
            if total_dark_sections > 0:
                print("\n[!] EMPTY DARK SECTIONS DETAILS:")
                for f in findings:
                    if f['dark_empty_sections']:
                        print(f"  At scroll {f['scroll_position']}px:")
                        for section in f['dark_empty_sections']:
                            print(f"    - {section['tag']}#{section['id']} - {section['height']}px tall")
            
            print("\n" + "="*80)
            print("JAVASCRIPT ERRORS")
            print("="*80)
            if js_errors:
                for err in js_errors[:10]:
                    print(f"  {err}")
            else:
                print("  No JavaScript errors")
            
        except Exception as e:
            print(f"\n[ERROR] {e}")
            import traceback
            traceback.print_exc()
        
        finally:
            await browser.close()
    
    print("\n" + "="*80)
    print("SCAN COMPLETE")
    print("="*80)
    print(f"Captured {len(findings)} screenshots")
    print("Screenshots saved to current directory")
    
    return findings

if __name__ == '__main__':
    asyncio.run(document_page_issues())

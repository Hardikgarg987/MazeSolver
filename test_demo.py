from pathlib import Path
from playwright.sync_api import sync_playwright


def main():
    with sync_playwright() as tool:
        browser = tool.chromium.launch(channel="chrome")
        for width in (320, 375, 768, 1280):
            page = browser.new_page(viewport={"width": width, "height": 800}, has_touch=True)
            errors = []
            page.on("pageerror", lambda error: errors.append(str(error)))
            page.goto(Path("index.html").resolve().as_uri())
            grid = page.locator("#grid").bounding_box()
            assert grid["x"] >= 0 and grid["x"] + grid["width"] <= width
            assert page.locator("tr").first.locator("td").count() >= 9
            page.locator("#slct_2").select_option("1")
            page.wait_for_function("() => !generating")
            page.locator("#play").tap()
            page.locator(".cell_path").first.wait_for()
            page.locator("#clear").tap()
            assert page.locator(".cell_path").count() == 0
            assert page.locator(".start, .target").count() == 2
            assert not errors, errors
            print(f"{width}px passed")
            page.close()
        browser.close()


if __name__ == "__main__":
    main()

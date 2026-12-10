# SUGGESTION ONLY: suggested Playwright browser tests for the Level 1 page.
# Not installed, not run. Delete this file if we don't want it:
#     rm 2026-12-09/test_mobtimer_ui_playwright.py
#
# How the code under test fits together:
#   mobtimer.ts        Mob class: `people` (turn order) + `driverIndex`.
#                      current() / rotate() / join() / leave(); unit-tested
#                      in mobtimer_test.ts.
#   server.ts          GET /             -> static/index.html
#                      GET /mobtimer.ts  -> mobtimer.ts converted to JS on request
#   static/index.html  Each control calls one Mob method, then redraws from
#                      current(). Errors thrown by Mob are shown in red.
#
# These tests check what the Deno unit tests can't: that the page is wired to
# Mob, that errors reach the screen, and that server.ts serves mobtimer.ts.
#
# To try it:
#   pip install pytest-playwright && playwright install chromium
#   pytest 2026-12-09/test_mobtimer_ui_playwright.py

import subprocess
import time
import urllib.request
from pathlib import Path

import pytest
from playwright.sync_api import Page, expect

PORT = 8765
URL = f"http://localhost:{PORT}"
DOJO = Path(__file__).parent


@pytest.fixture(scope="session", autouse=True)
def server():
    """Start server.ts for the whole test run, stop it at the end."""
    proc = subprocess.Popen(
        ["deno", "run", "--allow-net", "--allow-read", "--allow-run=deno", "server.ts", str(PORT)],
        cwd=DOJO,
    )
    for _ in range(50):  # wait until it answers
        try:
            urllib.request.urlopen(URL)
            break
        except OSError:
            time.sleep(0.1)
    yield
    proc.terminate()


def create_mob(page: Page, names: str, mode: str = "all"):
    page.goto(URL)
    page.fill("#names", names)
    page.select_option("#mode", mode)
    page.click("#create")


# --- createMob() and current() ----------------------------------------------

def test_first_person_drives_everyone_else_navigates(page: Page):
    create_mob(page, "Ana\nBen\nCy\nDee")
    expect(page.locator("#driver")).to_have_text("Ana")
    expect(page.locator("#navigators")).to_have_text("Ben, Cy, Dee")


def test_next_mode_shows_only_the_next_driver(page: Page):
    create_mob(page, "Ana\nBen\nCy\nDee", mode="next")
    expect(page.locator("#navigators")).to_have_text("Ben")


def test_trailing_empty_line_is_ignored(page: Page):
    create_mob(page, "Ana\nBen\n")
    expect(page.locator("#driver")).to_have_text("Ana")
    expect(page.locator("#create-error")).to_be_empty()


def test_one_person_is_not_a_mob(page: Page):
    create_mob(page, "Ana")
    expect(page.locator("#create-error")).to_contain_text("at least 2")
    expect(page.locator("#mob")).to_be_hidden()


def test_spaces_only_name_is_rejected(page: Page):
    create_mob(page, "Ana\n   \nBen")
    expect(page.locator("#create-error")).to_contain_text("can't be empty")


# --- rotate() -----------------------------------------------------------------

def test_rotate_passes_the_keyboard_and_wraps(page: Page):
    create_mob(page, "Ana\nBen\nCy")
    page.click("#rotate")
    expect(page.locator("#driver")).to_have_text("Ben")
    page.click("#rotate")
    page.click("#rotate")
    expect(page.locator("#driver")).to_have_text("Ana")


# --- join() / leave() -----------------------------------------------------------

def test_join_adds_to_the_end_of_the_line(page: Page):
    create_mob(page, "Ana\nBen")
    page.fill("#join-name", "Eve")
    page.press("#join-name", "Enter")  # Enter works as well as the button
    expect(page.locator("#navigators")).to_have_text("Ben, Eve")
    expect(page.locator("#join-name")).to_have_value("")


def test_joining_twice_shows_the_error_and_changes_nothing(page: Page):
    create_mob(page, "Ana\nBen")
    page.fill("#join-name", "Ben")
    page.click("#join")
    expect(page.locator("#mob-error")).to_contain_text("already in the mob")
    expect(page.locator("#navigators")).to_have_text("Ben")


def test_when_the_driver_leaves_the_next_person_drives(page: Page):
    create_mob(page, "Ana\nBen\nCy")
    page.fill("#leave-name", "Ana")
    page.click("#leave")
    expect(page.locator("#driver")).to_have_text("Ben")
    expect(page.locator("#navigators")).to_have_text("Cy")


def test_error_clears_after_a_successful_action(page: Page):
    create_mob(page, "Ana\nBen\nCy")
    page.fill("#leave-name", "Zed")
    page.click("#leave")
    expect(page.locator("#mob-error")).to_contain_text("not in the mob")
    page.click("#rotate")
    expect(page.locator("#mob-error")).to_be_empty()


# --- server.ts ------------------------------------------------------------------

def test_mobtimer_ts_is_served_as_javascript(page: Page):
    response = page.request.get(f"{URL}/mobtimer.ts")
    assert response.ok
    assert response.headers["content-type"].startswith("text/javascript")
    assert "createMob" in response.text()


def test_unknown_paths_are_404(page: Page):
    assert page.request.get(f"{URL}/nope").status == 404

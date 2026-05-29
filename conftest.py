"""Pytest configuration for the AI Travel Planner tests.

This fixture starts a simple HTTP server that serves the current project directory on
http://127.0.0.1:8000 so Playwright-based tests can run reliably without manual steps.
"""

import os
import socketserver
import threading
import http.server

import pytest


class ThreadedHTTPServer(socketserver.ThreadingMixIn, socketserver.TCPServer):
    allow_reuse_address = True


@pytest.fixture(scope="session", autouse=True)
def http_server():
    """Start a local HTTP server for the duration of the test session."""

    # Ensure we serve from the repo root (where index.html lives)
    root_dir = os.path.dirname(__file__)
    os.chdir(root_dir)

    class QuietHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
        """A request handler that suppresses logging to keep test output clean."""

        def log_message(self, format, *args):
            # Silence the built-in HTTP server logging in tests.
            return

    handler = QuietHTTPRequestHandler

    # Prefer port 8000 but fall back to a free port if it's unavailable.
    preferred_port = 8000
    server = None

    for port in (preferred_port, 0):
        try:
            server = ThreadedHTTPServer(("127.0.0.1", port), handler)
            break
        except PermissionError:
            continue

    if server is None:
        raise RuntimeError("Failed to bind a local HTTP server on 127.0.0.1")

    actual_port = server.server_address[1]
    base_url = f"http://127.0.0.1:{actual_port}"

    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()

    yield base_url

    server.shutdown()
    server.server_close()
    thread.join(timeout=2)

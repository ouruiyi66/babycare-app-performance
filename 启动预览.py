from pathlib import Path
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from functools import partial
import argparse
parser = argparse.ArgumentParser(description="Babycare preview")
parser.add_argument("--port", type=int, default=5174)
args = parser.parse_args()
root = Path(__file__).resolve().parent
handler = partial(SimpleHTTPRequestHandler, directory=str(root))
print(f"Open http://localhost:{args.port}/index.html", flush=True)
print("Phone preview: use this computer's LAN IP and the same port on the same Wi-Fi.", flush=True)
try:
    ThreadingHTTPServer(("0.0.0.0", args.port), handler).serve_forever()
except KeyboardInterrupt:
    print("Preview stopped.")

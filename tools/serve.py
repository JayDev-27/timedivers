"""Local preview. Run python3 tools/serve.py from any directory."""
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
import os
os.chdir(Path(__file__).resolve().parents[1])
class Handler(SimpleHTTPRequestHandler):
    protocol_version = 'HTTP/1.1'
    def end_headers(self):
        self.send_header('Cache-Control','no-cache')
        super().end_headers()
    def log_message(self,*args):pass
class Preview(ThreadingHTTPServer):
    request_queue_size=128
print('Timedivers — http://127.0.0.1:5173/',flush=True)
Preview(('127.0.0.1',5173),Handler).serve_forever()

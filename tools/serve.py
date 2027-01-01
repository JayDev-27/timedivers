"""Local preview. Run python3 tools/serve.py from any directory."""
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
import errno
import json
from io import BytesIO
import os
import sys
import webbrowser
from http.client import HTTPConnection
os.chdir(Path(__file__).resolve().parents[1])
class Handler(SimpleHTTPRequestHandler):
    protocol_version = 'HTTP/1.1'
    def send_head(self):
        # Mark only the entries installed here. An ordinary static server
        # returns the same catalog without the optional availability data.
        if self.path.split('?', 1)[0] == '/assets/library.json':
            data = json.loads(Path('assets/library.json').read_text(encoding='utf-8'))
            data['available'] = [name for name, filename in data['sources'].items()
                                 if Path(filename).is_file()]
            body = json.dumps(data).encode('utf-8')
            self.send_response(200)
            self.send_header('Content-Type', 'application/json')
            self.send_header('Content-Length', str(len(body)))
            self.end_headers()
            return BytesIO(body)
        return super().send_head()

    def end_headers(self):
        self.send_header('Cache-Control','no-cache')
        super().end_headers()
    def log_message(self,*args):pass
class Preview(ThreadingHTTPServer):
    request_queue_size=128
address = ('127.0.0.1', 5173)
url = 'http://127.0.0.1:5173/'

def running_here():
    connection = HTTPConnection(*address, timeout=2)
    try:
        connection.request('GET', '/index.html')
        response = connection.getresponse()
        return response.status == 200 and response.read() == Path('index.html').read_bytes()
    except (OSError, ValueError):
        return False
    finally:
        connection.close()

def main(launch=False):
    try:
        server = Preview(address, Handler)
    except OSError as exc:
        if exc.errno != errno.EADDRINUSE:
            raise
        if not running_here():
            raise SystemExit('Port 5173 is busy. Close the other preview and start Timedivers again.')
        print('Timedivers is already running at ' + url)
        if launch:
            webbrowser.open(url)
        return
    with server:
        print('Timedivers — ' + url, flush=True)
        print('Leave this window open while playing. Press Control-C to stop.', flush=True)
        if launch:
            webbrowser.open(url)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            print('Closed the local preview.')

if __name__ == '__main__':
    main('--open' in sys.argv)

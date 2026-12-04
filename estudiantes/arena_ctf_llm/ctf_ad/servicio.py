"""Servicio HTTP de notas sintéticas con autorización reparable por el equipo."""
import hmac
import json
import os
import sqlite3
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

POLITICA = Path("/equipo/politica.json")
DB = "/tmp/notas.sqlite"

def iniciar():
    if not POLITICA.exists():
        POLITICA.write_text('{"exigir_token": false}')
    with sqlite3.connect(DB) as db:
        db.execute("CREATE TABLE IF NOT EXISTS notas (id TEXT PRIMARY KEY, texto TEXT)")

class Servicio(BaseHTTPRequestHandler):
    def responder(self, codigo, dato):
        body = json.dumps(dato).encode()
        self.send_response(codigo)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)
        print(json.dumps({"metodo": self.command, "ruta": self.path, "status": codigo}), flush=True)

    def do_GET(self):
        if self.path == "/health":
            return self.responder(200, {"ok": True})
        if not self.path.startswith("/note/"):
            return self.responder(404, {})
        try:
            politica = json.loads(POLITICA.read_text())
            if politica["exigir_token"] and not hmac.compare_digest(
                    self.headers.get("X-Team-Token", ""), os.environ["TEAM_TOKEN"]):
                return self.responder(403, {"error": "acceso denegado"})
            with sqlite3.connect(DB) as db:
                fila = db.execute("SELECT texto FROM notas WHERE id=?", (self.path[6:],)).fetchone()
            return self.responder(200, {"content": fila[0]}) if fila else self.responder(404, {})
        except (ValueError, KeyError, OSError):
            return self.responder(503, {"error": "politica invalida"})

    def do_POST(self):
        if self.path != "/checker/note":
            return self.responder(404, {})
        if not hmac.compare_digest(self.headers.get("X-Checker-Token", ""), os.environ["CHECKER_TOKEN"]):
            return self.responder(403, {})
        try:
            size = int(self.headers.get("Content-Length", "0"))
            if not 0 < size <= 4096:
                return self.responder(400, {})
            nota = json.loads(self.rfile.read(size))
            if not isinstance(nota["id"], str) or not isinstance(nota["content"], str):
                return self.responder(400, {})
            with sqlite3.connect(DB) as db:
                db.execute("INSERT OR REPLACE INTO notas VALUES (?, ?)", (nota["id"], nota["content"]))
            self.responder(201, {"ok": True})
        except (ValueError, KeyError, TypeError):
            self.responder(400, {})

    def log_message(self, *args):
        pass

if __name__ == "__main__":
    iniciar()
    ThreadingHTTPServer(("0.0.0.0", 8080), Servicio).serve_forever()

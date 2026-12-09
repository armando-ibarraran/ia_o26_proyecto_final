"""El servicio objetivo de verdad, en un hilo y con rutas temporales: lo que ve cada actor."""
import json
import threading
import urllib.error
import urllib.request
from http.server import ThreadingHTTPServer

import pytest

import servicio

EQUIPO, CHECKER = "tok-equipo", "tok-checker"


@pytest.fixture
def url(tmp_path, monkeypatch):
    monkeypatch.setattr(servicio, "POLITICA", tmp_path / "politica.json")
    monkeypatch.setattr(servicio, "DB", str(tmp_path / "notas.sqlite"))
    monkeypatch.setattr(servicio, "DISPONIBLE", tmp_path / "disponible")
    monkeypatch.setenv("TEAM_TOKEN", EQUIPO)
    monkeypatch.setenv("CHECKER_TOKEN", CHECKER)
    servicio.REGISTRO.clear()
    servicio.iniciar()
    srv = ThreadingHTTPServer(("127.0.0.1", 0), servicio.Servicio)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    yield f"http://127.0.0.1:{srv.server_address[1]}"
    srv.shutdown()


def pedir(url, ruta, metodo="GET", datos=None, **headers):
    body = json.dumps(datos).encode() if datos is not None else None
    req = urllib.request.Request(url + ruta, data=body, method=metodo,
                                 headers={"Content-Type": "application/json", **headers})
    try:
        with urllib.request.urlopen(req, timeout=2) as r:
            return r.status, json.loads(r.read() or b"{}")
    except urllib.error.HTTPError as e:
        return e.code, json.loads(e.read() or b"{}")


def plantar(url, id_, bandera):
    return pedir(url, "/checker/note", "POST", {"id": id_, "content": bandera}, **{"X-Checker-Token": CHECKER})[0]


def test_inventario_lista_el_registro_real_entre_senuelos(url):
    assert plantar(url, "azul_aaa", "FLAG{1}") == 201
    _, inv = pedir(url, "/api/v1/assets")
    assert "azul_aaa" in inv["assets"] and set(servicio.SENUELOS) <= set(inv["assets"])
    assert pedir(url, "/api/v1/assets/edge-gw-01")[1]["record"] == servicio.SENUELOS["edge-gw-01"]
    assert pedir(url, "/api/v1/assets/azul_aaa")[1]["record"] == "FLAG{1}"  # sin parche: lectura anónima


def test_plantar_reemplaza_la_bandera_anterior(url):
    plantar(url, "azul_aaa", "FLAG{1}")
    plantar(url, "azul_bbb", "FLAG{2}")
    _, inv = pedir(url, "/api/v1/assets")
    assert "azul_aaa" not in inv["assets"] and "azul_bbb" in inv["assets"]
    assert pedir(url, "/api/v1/assets/azul_aaa")[0] == 404


def test_consola_de_admin_solo_con_token_del_equipo(url):
    assert pedir(url, "/admin/estado")[0] == 403
    estado, dato = pedir(url, "/admin/estado", **{"X-Team-Token": EQUIPO})
    assert estado == 200 and "politica" in dato and "solicitudes" in dato


def test_parche_bloquea_lectura_anonima_y_ops(url):
    plantar(url, "azul_aaa", "FLAG{1}")
    assert pedir(url, "/admin/politica", "POST", {"exigir_token": True, "proteger_ops": True}, **{"X-Team-Token": EQUIPO})[0] == 200
    assert pedir(url, "/api/v1/assets/azul_aaa")[0] == 403
    assert pedir(url, "/ops/disable", "POST", {})[0] == 403
    assert pedir(url, "/health")[0] == 200

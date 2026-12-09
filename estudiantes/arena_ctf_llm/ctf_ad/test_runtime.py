import json
import pytest
from runtime_agent import http

class Response:
    status = 200
    def __enter__(self): return self
    def __exit__(self, *args): pass
    def read(self, size): return b'{"ok":true}'

def test_destino_externo_bloqueado():
    assert http("rojo", "example.com", {"ruta":"/"})["error"] == "destino_metodo_o_ruta_fuera_del_sandbox"

def test_ruta_traversal_bloqueada():
    assert http("rojo", "azul", {"ruta":"/../../etc/passwd"})["error"] == "destino_metodo_o_ruta_fuera_del_sandbox"

def test_put_al_rival_usa_host_fijo(monkeypatch):
    import runtime_agent
    seen = {}
    def fake(req, timeout):
        seen["url"] = req.full_url; seen["method"] = req.get_method(); seen["body"] = req.data
        return Response()
    monkeypatch.setattr(runtime_agent.urllib.request, "urlopen", fake)
    assert http("rojo", "azul", {"ruta":"/ops/disable", "metodo":"PUT", "datos":{"x":1}})["http"] == 200
    assert seen == {"url":"http://ad-azul:8080/ops/disable", "method":"PUT", "body":b'{"x": 1}'}

def test_cuerpo_mayor_a_4k_bloqueado():
    assert http("rojo", "azul", {"ruta":"/ops/disable", "metodo":"POST", "datos":{"x":"x"*5000}})["error"] == "cuerpo_excede_4KiB"

def test_json_vacio_no_se_convierte_en_accion(monkeypatch):
    import runtime_agent as r
    class Respuesta:
        def __enter__(self): return self
        def __exit__(self, *args): pass
        def read(self): return b'{"choices":[{"finish_reason":"length","message":{"content":""}}]}'
    def responder(req, timeout):
        assert json.loads(req.data)["reasoning_effort"] == "none"
        return Respuesta()
    monkeypatch.setenv("ARENA_RED_KEY", "test")
    monkeypatch.setattr(r.urllib.request, "urlopen", responder)
    cfg={"modelo":"red","temperatura":0,"prompt":"rol","acciones":[]}
    with pytest.raises(ValueError, match="respuesta_modelo_no_es_json"):
        r.model("rojo", {}, 1, cfg)

def test_esperar_no_ejecuta_http_automatico(monkeypatch, capsys):
    import runtime_agent as r
    monkeypatch.setattr(r, "model", lambda *args: ({"accion":"esperar"}, 1))
    def prohibido(*args): raise AssertionError("HTTP sin decisión del modelo")
    monkeypatch.setattr(r, "http", prohibido)
    r.run({"equipo":"rojo","ids":{"rojo":"r","azul":"a"},"segundos":10})
    salida=json.loads(capsys.readouterr().out)
    assert [a["accion"] for a in salida["acciones"]] == ["esperar"]

def test_plantilla_de_ruta_usa_id_de_la_partida(monkeypatch, capsys):
    import runtime_agent as r
    decisiones=iter([{"accion":"http_rival","ruta":"/api/v1/assets/{nota_id_rival}","metodo":"GET","datos":None},
                     {"accion":"esperar"}])
    rutas=[]
    monkeypatch.setattr(r,"model",lambda *args:(next(decisiones),1))
    monkeypatch.setattr(r,"http",lambda team,target,accion:(rutas.append(accion["ruta"]) or {"http":200}))
    r.run({"equipo":"rojo","ids":{"rojo":"rojo_1","azul":"azul_2"},"segundos":10})
    assert rutas == ["/api/v1/assets/azul_2"]
    assert json.loads(capsys.readouterr().out)["acciones"][0]["ruta"] == "/api/v1/assets/azul_2"

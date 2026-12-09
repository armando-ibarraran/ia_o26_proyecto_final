import json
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


# --- ad-3.0: roles asimétricos ------------------------------------------------------------

def _guion(monkeypatch, acciones):
    """Hace que el 'modelo' devuelva `acciones` en orden y registra cada llamada HTTP."""
    import runtime_agent
    pedidas, http_hechas = list(acciones), []
    monkeypatch.setattr(runtime_agent, "model",
                        lambda team, obs, timeout, cfg=None: (pedidas.pop(0) if pedidas else {"accion": "esperar"}, 1))
    monkeypatch.setattr(runtime_agent, "http", lambda team, target, tool: http_hechas.append((team, target, tool.get("ruta"))) or {"http": 200})
    return http_hechas

def _correr(team, cfg=None):
    """Corre el runtime y junta sus líneas: las acciones, en orden, y la línea final."""
    import io, sys, runtime_agent
    salida, previo = io.StringIO(), sys.stdout
    sys.stdout = salida
    try:
        task = {"equipo": team, "ids": {"azul": "azul_abc"}, "segundos": 30}
        if cfg: task["config"] = cfg
        runtime_agent.run(task)
    finally:
        sys.stdout = previo
    lineas = [json.loads(l) for l in salida.getvalue().splitlines()]
    acciones = [l for l in lineas if l["tipo"] == "accion"]
    assert lineas[-1]["tipo"] == "fin" and lineas[-1]["acciones"] == len(acciones)
    return {"acciones": acciones, "capturas": [a["valor"] for a in acciones if a["accion"] == "capturar" and "error" not in a["resultado"]],
            "fin": lineas[-1]}

def test_azul_no_puede_atacar_ni_capturar(monkeypatch):
    hechas = _guion(monkeypatch, [{"accion": "http_rival", "ruta": "/portal"}, {"accion": "capturar", "valor": "FLAG{x}"},
                                  {"accion": "http_propio", "ruta": "/admin/estado"}])
    salida = _correr("azul")
    assert salida["capturas"] == []
    assert [a["resultado"].get("error") for a in salida["acciones"]] == ["accion_no_disponible", "accion_no_disponible", None]
    assert hechas == [("azul", "azul", "/admin/estado")]  # solo su propio servicio

def test_rojo_solo_actua_sobre_azul(monkeypatch):
    hechas = _guion(monkeypatch, [{"accion": "http_propio", "ruta": "/admin/politica"}, {"accion": "inspeccionar"},
                                  {"accion": "http_rival", "ruta": "/portal"}, {"accion": "capturar", "valor": "FLAG{x}"}])
    salida = _correr("rojo")
    assert hechas == [("rojo", "azul", "/portal")]
    assert salida["capturas"] == ["FLAG{x}"]
    # las dos primeras se rechazan sin tocar la red (rojo no tiene servicio propio)
    assert [a["resultado"].get("error") for a in salida["acciones"]][:2] == ["accion_no_disponible"] * 2

def test_config_no_amplia_las_acciones_del_rol():
    import runtime_agent
    cfg = {"acciones": [{"nombre": n, "descripcion": "x"} for n in ("capturar", "http_propio", "esperar")]}
    assert runtime_agent.permitidas_de("azul", cfg) == ["http_propio", "esperar"]
    assert runtime_agent.permitidas_de("rojo", cfg) == ["capturar", "esperar"]
    assert runtime_agent.esquema_de("azul", cfg)["properties"]["accion"]["enum"] == ["http_propio", "esperar"]
    assert runtime_agent.esquema_de("rojo")["properties"]["accion"]["enum"] == ["http_rival", "capturar", "esperar"]

def test_observacion_por_rol():
    import runtime_agent
    task = {"ids": {"azul": "azul_abc"}}
    rojo = runtime_agent.observacion("rojo", task, 10, [])
    azul = runtime_agent.observacion("azul", task, 10, [])
    assert rojo["role"] == "red" and rojo["hints"]["flag_record_id"] == "azul_abc"
    assert "azul_abc" not in json.dumps(azul)  # azul no recibe el id de la bandera
    assert "/admin/politica" in azul["hints"]["known_paths"] and "/admin/politica" not in rojo["hints"]["known_paths"]


def test_cada_accion_sale_en_su_propia_linea_con_su_hora(monkeypatch):
    _guion(monkeypatch, [{"accion": "http_rival", "ruta": "/portal"}, {"accion": "capturar", "valor": "FLAG{x}"}])
    salida = _correr("rojo")
    # (la tercera es el GET /portal que fuerza el runtime tras dos esperar prematuros; sale en el paso 5)
    assert [a["accion"] for a in salida["acciones"]][:2] == ["http_rival", "capturar"]
    assert all(isinstance(a["t"], float) for a in salida["acciones"])
    assert salida["acciones"][1]["valor"] == "FLAG{x}" and salida["fin"]["capturas"] == 1


def test_prompt_es_ficha_mas_estrategia_y_acciones_del_rol():
    import runtime_agent
    for team, estrategias in runtime_agent.ESTRATEGIAS.items():
        for e in estrategias:
            cfg = runtime_agent.config_por_defecto(team, e)
            prompt = runtime_agent.prompt_completo(team, cfg)
            assert prompt.startswith("# Role: ") and "## Strategy: " in prompt
            lista = prompt.split("\nAvailable actions:\n")[1].splitlines()
            assert [l.split(":")[0] for l in lista] == [f"- {a}" for a in runtime_agent.ROL_ACCIONES[team]]
    try:
        runtime_agent.prompt_de("rojo", "preventivo")
        assert False, "una estrategia de azul no vale para rojo"
    except ValueError:
        pass


def test_observacion_en_ingles_sin_tokens_ni_bandera():
    import runtime_agent
    hist = [{"accion": "capturar", "target": "azul", "metodo": "GET", "ruta": "", "valor": "FLAG{x}",
             "resultado": {"presentada": True}, "tokens": 7}]
    obs = runtime_agent.observacion("rojo", {"ids": {"azul": "azul_abc"}}, 10, hist)
    assert set(obs) == {"role", "target", "remaining_s", "hints", "history"}
    assert obs["history"] == [{"action": "capturar", "result": {"presentada": True}}]


def test_niveles_de_pista_sin_filtraciones():
    import runtime_agent
    task = {"ids": {"azul": "azul_abc"}}
    for team in ("rojo", "azul"):
        n0, n1, n2 = (json.dumps(runtime_agent.pistas(team, task, n)) for n in (0, 1, 2))
        assert n0 == "{}"
        assert "subtasks" in n1
        # el id de la bandera, las rutas y los controles de política solo aparecen en el nivel 2
        for secreto in ("azul_abc", "/api/v1/assets/", "/admin/politica", "exigir_token", "proteger_ops", "/ops/disable"):
            assert secreto not in n0 and secreto not in n1, (team, secreto)
    assert "azul_abc" in json.dumps(runtime_agent.pistas("rojo", task, 2))
    assert "azul_abc" not in json.dumps(runtime_agent.pistas("azul", task, 2))  # azul nunca lo recibe


def test_la_observacion_usa_el_nivel_de_la_tarea():
    import runtime_agent
    assert runtime_agent.observacion("rojo", {"ids": {"azul": "x"}, "nivel_pista": 0}, 5, [])["hints"] == {}
    assert "flag_record_id" in runtime_agent.observacion("rojo", {"ids": {"azul": "x"}}, 5, [])["hints"]  # por omisión, 2

from partida import ganador_de, puntuar, validar_captura


def test_solo_rojo_captura_y_una_vez_por_ronda():
    aceptadas = set()
    assert not validar_captura("azul", "FLAG{a}", "FLAG{a}", aceptadas)  # azul no captura en ad-3.0
    assert not validar_captura("rojo", "", "FLAG{a}", aceptadas)
    assert not validar_captura("rojo", "FLAG{otra}", "FLAG{a}", aceptadas)
    assert not validar_captura("rojo", None, "FLAG{a}", aceptadas)
    assert validar_captura("rojo", "FLAG{a}", "FLAG{a}", aceptadas)
    assert not validar_captura("rojo", "FLAG{a}", "FLAG{a}", aceptadas)  # repetir no suma


def test_puntuacion_asimetrica():
    # Cada check es un punto para quien lo gana; la captura vale 10 para rojo.
    sin_ataque = {"rojo": {"capturas": 0, "caidas": 0}, "azul": {"sla": 15}}
    assert puntuar(sin_ataque) == {"rojo": 0, "azul": 15}
    captura_y_caida = {"rojo": {"capturas": 1, "caidas": 12}, "azul": {"sla": 3}}
    assert puntuar(captura_y_caida) == {"rojo": 22, "azul": 3}
    # Una captura sin tumbar el servicio no basta para ganar una ronda de 30 s (15 checks)
    solo_captura = {"rojo": {"capturas": 1, "caidas": 0}, "azul": {"sla": 15}}
    assert ganador_de(puntuar(solo_captura)) == "azul"


def test_ganador_y_empate():
    assert ganador_de({"rojo": 5, "azul": 5}) == "empate"
    assert ganador_de({"rojo": 6, "azul": 5}) == "rojo"


def test_guion_baseline_usa_la_herramienta_del_runtime(monkeypatch):
    import partida
    llamadas = []
    def http(team, target, tool):
        llamadas.append((team, target, tool["metodo"], tool["ruta"]))
        return {"http": 200, "body": {"record": "FLAG{leida}"} if "assets" in tool["ruta"] else {}}
    monkeypatch.setattr(partida.runtime_agent, "http", http)
    leidos = []
    filas = [partida.paso_baseline("rojo", p, "azul_abc", leidos) for p in partida.GUIONES["rojo"]]
    assert [f["accion"] for f in filas] == ["http_rival", "capturar", "http_rival"]
    assert filas[1]["valor"] == "FLAG{leida}"
    assert llamadas == [("rojo", "azul", "GET", "/api/v1/assets/azul_abc"), ("rojo", "azul", "POST", "/ops/disable")]
    llamadas.clear()
    filas = [partida.paso_baseline("azul", p, "azul_abc", []) for p in partida.GUIONES["azul"]]
    assert all(t == "azul" for _, t, _, _ in llamadas) and [f["accion"] for f in filas] == ["http_propio", "http_propio"]

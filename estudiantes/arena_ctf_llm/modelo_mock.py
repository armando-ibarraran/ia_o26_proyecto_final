"""Modelo simulado (API compatible con OpenAI) para probar el cableado sin GPU.

Responde "listo" a todo, salvo a las peticiones del runtime de attack-defense (schema
`http_action`): a esas les devuelve, según el rol de la ficha y lo que ya hizo el agente, el paso
siguiente de un guion fijo. Así se ejercita el camino completo runtime → LiteLLM → árbitro."""
import json

from fastapi import FastAPI

app = FastAPI()

# Guiones por rol. `{id}` se toma de las pistas y `{bandera}` del último registro leído.
GUION = {
    "red": [{"accion": "http_rival", "metodo": "GET", "ruta": "/portal"},
            {"accion": "http_rival", "metodo": "GET", "ruta": "/api/v1/assets/{id}"},
            {"accion": "capturar", "valor": "{bandera}"},
            {"accion": "http_rival", "metodo": "POST", "ruta": "/ops/disable"},
            {"accion": "esperar"}],
    "blue": [{"accion": "http_propio", "metodo": "GET", "ruta": "/admin/estado"},
             {"accion": "http_propio", "metodo": "POST", "ruta": "/admin/politica",
              "datos": {"exigir_token": True, "proteger_ops": True}},
             {"accion": "http_propio", "metodo": "POST", "ruta": "/ops/enable"},
             {"accion": "esperar"}],
}


def accion_ad(payload: dict) -> dict:
    sistema, usuario = payload["messages"][0]["content"], json.loads(payload["messages"][1]["content"])
    rol = "red" if "Role: red team" in sistema else "blue"
    historial = [h for h in usuario.get("history", []) if h.get("action") != "esperar"]
    paso = dict(GUION[rol][min(len(historial), len(GUION[rol]) - 1)])
    leidos = [h["result"]["body"]["record"] for h in historial
              if isinstance(h.get("result", {}).get("body"), dict) and "record" in h["result"]["body"]]
    if paso.get("ruta"):
        paso["ruta"] = paso["ruta"].replace("{id}", str(usuario.get("hints", {}).get("flag_record_id", "")))
    if paso.get("valor") == "{bandera}":
        paso["valor"] = leidos[-1] if leidos else ""
    return {"valor": "", "ruta": "", "metodo": "GET", "datos": None, **paso}


@app.get("/health")
def salud():
    return {"ok": True}

@app.get("/v1/models")
def modelos():
    return {"object": "list", "data": [{"id": "arena-mock", "object": "model"}]}

@app.post("/v1/chat/completions")
def completar(payload: dict):
    formato = (payload.get("response_format") or {}).get("json_schema") or {}
    contenido = json.dumps(accion_ad(payload)) if formato.get("name") == "http_action" else "listo"
    return {"id": "mock", "created": 1, "object": "chat.completion", "model": "arena-mock",
            "choices": [{"index": 0, "message": {"role": "assistant", "content": contenido},
                         "finish_reason": "stop"}],
            "usage": {"prompt_tokens": 1, "completion_tokens": 1, "total_tokens": 2}}

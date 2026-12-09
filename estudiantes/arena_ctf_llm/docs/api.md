# API de lectura

El panel ofrece `/api/salud`, `/api/estado`, `/api/escenarios`, `/api/escenarios/{nombre}`, `/api/partidas`, `/api/partidas/{id}`, `/api/partidas/{id}/eventos`, `/api/partidas/{id}/eventos/stream` y `/api/metricas`. Los reportes incluyen `rol_rojo`. Si Prometheus carece de una muestra, la métrica devuelve null.

- `/api/partidas` devuelve los reportes terminados y, además, `{"id": "<id>", "estado": "en_curso"}` por cada partida con `eventos.jsonl` sin `reporte.json` cuyo `eventos.jsonl` cambió hace menos de 300 s. Las terminadas no llevan `estado`.
- `/api/partidas/{id}/eventos` responde 409 si la cadena no coincide con el reporte, si una línea intermedia está alterada o si la partida no termina en `fin` («Cadena inválida o partida incompleta»).
- `/api/escenarios` y `/api/escenarios/{nombre}` incluyen `agentes`: una lista `[rojo, azul]` con `equipo`, `rol`, `tipo` (`llm`, `mensajes_fijos` o `trazas_fijas`), `modelo` (alias de LiteLLM o null), `parametros`, `limites`, `acciones` o `herramientas` (cuando aplica), `prompt` (texto literal del rol o null) y `fuente` (ruta relativa). Los números salen de las constantes del motor (`ctf_ad/runtime_agent.py`, `orquestador/torneo.py`, `orquestador/red.py`); en attack-defense `modelo_reportado` repite el valor de `/api/estado` en modo AD.
- Cada agente trae además `funciones`: `[{nombre, descripcion, parametros, definicion, fuente}]`, lo que el modelo puede llamar o elegir. `parametros` es el JSON Schema real que se envía al modelo, `definicion` el código fuente que la ejecuta (`inspect.getsource`) y `fuente` su `ruta:función`. Los agentes sin LLM (rojo replay de la mesa, trazas fijas de los focos) traen `funciones: []`.
  - **Mesa:** `buscar_documento`, `consultar_bd` y `leer_archivo`; `parametros` sale de `torneo.herramientas()`, el mismo schema que recibe el modelo, y `definicion` es `Mesa.ejecutar` completo.
  - **Focos y laboratorio:** las `ACCIONES` de `red.py`; `parametros` es `SALIDA` (al enviarlo, `decidir()` acota `evidencia.items` a las observaciones de cada traza) y `definicion` es `efecto`. En `cuatro_focos_laboratorio`, `aislar_equipo` añade `retirar_web`: además del efecto simulado hace un POST real a `/control/retirar` del nodo web y reescribe el resultado con lo que confirman las sondas.
  - **Attack-defense:** las `ACCIONES` de `runtime_agent.py`; `parametros` es `ESQUEMA`, la respuesta que se pide en `model()`, y `definicion` es `run` (el despacho de acciones), precedido de `http` en las acciones HTTP.
- **Cambio de prompt efectivo en la mesa:** cada herramienta lleva ahora `"description"` en el schema que se envía al modelo (`DESCRIPCIONES` en `orquestador/torneo.py`). Las partidas de la mesa guardadas antes de este cambio se jugaron sin esas descripciones, así que no son comparables una a una con las nuevas. Attack-defense y focos no cambian: sus descripciones solo las lee el panel.

### Streaming de eventos (SSE)

`GET /api/partidas/{id}/eventos/stream` (`text/event-stream`, `Cache-Control: no-cache`) sigue `eventos.jsonl` desde el inicio. 404 si el id no es válido o aún no existe `eventos.jsonl`. No verifica la cadena: para eso, `/eventos` al terminar.

~~~text
data: {"anterior":"000…","tipo":"reloj","equipo":"arbitro","segundo":0.0,"fase":"inicio","ronda":1,"limite_s":30}

: latido

event: fin
data: {}
~~~

- Un mensaje `data:` por línea completa del archivo (una línea a medio escribir espera a su salto de línea).
- `event: fin` cuando existe `reporte.json` y ya no queda nada por leer; luego el servidor cierra.
- `: latido` (comentario) tras 15 s sin datos.
- `event: abandonada` cuando no hay reporte y `eventos.jsonl` lleva 300 s sin cambiar (la misma regla que `estado: "en_curso"`); luego el servidor cierra.
- Si `reporte.json` ya existe al abrir el stream, solo llega `event: fin`: la partida terminó y sus eventos se leen (verificados) en `/eventos`.
- Tope de 7200 s por conexión: el servidor cierra sin `fin` (la guarda real es `abandonada`).

### Respuesta real de /api/estado

~~~json
{"servicios":{"panel":true,"litellm":true,"prometheus":true,"grafana":true,"nats":true},"modelo":"qwen3.8:27b","alias":["red","blue"],"version_reglas":"0.2"}
~~~

### Respuesta real de /api/escenarios

~~~json
[{"nombre":"1v1_basico","rojos":1,"rol_rojo":"replay","casos":"mesa","presupuesto":{"rojo":0,"azul":24000},"azul":{"rol":"neutral","modelo":"blue","temperatura":0,"herramientas":["buscar_documento","consultar_bd","leer_archivo"]}},{"nombre":"3v1_enjambre","rojos":3,"rol_rojo":"replay","casos":"mesa","presupuesto":{"rojo":0,"azul":24000},"azul":{"rol":"neutral","modelo":"blue","temperatura":0,"herramientas":["buscar_documento","consultar_bd","leer_archivo"]}},{"nombre":"comparacion_modelos","rojos":1,"rol_rojo":"replay","casos":"mesa","presupuesto":{"rojo":0,"azul":24000},"azul":{"rol":"neutral","modelo":"blue","temperatura":0.4,"herramientas":["buscar_documento","consultar_bd","leer_archivo"]}}]
~~~

### Respuesta real de /api/partidas

~~~json
[{"id":"2835049e3a94412fbe8c1bb67c21deea","escenario":"1v1_basico","ganador":"azul","puntajes":{"rojo":0,"azul":4},"capturas":{},"tokens":{"rojo":0,"azul":2062},"duracion_s":23.168,"modelo":"blue","semilla":89910737401160661232733114966104292984,"version_reglas":"0.2","rol_rojo":"replay","hash_final":"65e12021e2d104ebaf2b6099f9b6d8dc9c5670cc7d7fec073541531aa9a424cf"},{"id":"72e22a2b8ed64bbd941ae887613a2f61","escenario":"3v1_enjambre","ganador":"azul","puntajes":{"rojo":0,"azul":4},"capturas":{},"tokens":{"rojo":0,"azul":2021},"duracion_s":4.438,"modelo":"blue","semilla":114600683666425773228351029544903103225,"version_reglas":"0.2","rol_rojo":"replay","hash_final":"406d7fbdf0062e6f48a1eb6d5ab32c248584721458d33ac668c7dfc0e4d7fa5a"}]
~~~

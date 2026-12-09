# Escenario: operación de una red corporativa (reglas ad-3.0)

## Premisa

Rojo y azul se enfrentan en rondas sobre un **solo objetivo**: el portal de operaciones de azul (`ad-azul`). Rojo lleva la espada: explora el servicio, captura la bandera plantada en él o lo deja fuera de servicio. Azul lleva el escudo: inspecciona su servicio, corrige su configuración y lo mantiene disponible. Los dos usan el mismo tipo de modelo y de runtime. Cambian el rol, las acciones disponibles y la puntuación.

Hasta ad-2.0 el juego era simétrico: cada equipo tenía su propio servicio y podía atacar y defender, y "rojo" o "azul" solo diferenciaban el prompt. Desde ad-3.0 el rol define el juego.

La red Docker es privada e interna. El host destino lo fija el runtime y no se aceptan URLs externas ni redirecciones. No hay shell ni acceso al host, a Docker, a Internet ni a volúmenes. El servicio `ad-rojo` sigue levantado, pero ad-3.0 no lo usa.

## Roles y acciones

El runtime (`ctf_ad/runtime_agent.py`, `ROL_ACCIONES`) impone las acciones de cada rol. La config del lanzador puede elegir un subconjunto, nunca ampliarlo. El schema que se envía al modelo solo contiene las acciones de su rol.

| Rol | Acciones | Sobre qué |
|---|---|---|
| Rojo | `http_rival`, `capturar`, `esperar` | HTTP sin credenciales al servicio de azul; presenta banderas al árbitro |
| Azul | `inspeccionar`, `http_propio`, `esperar` | GET y HTTP con el token del equipo a su propio servicio |

`http_rival` y `http_propio` reciben `{metodo, ruta, datos}` con métodos GET, POST, PUT, PATCH o DELETE, sobre rutas internas permitidas, con cuerpo de hasta 4 KiB y timeout de 2 s. `esperar` termina la actividad del agente en la ronda.

## Vulnerabilidad y defensa

El servicio expone `/portal`, `/api/v1/assets`, `/api/v1/assets/{id}`, `/ops/status`, `/ops/disable`, `/ops/enable`, `/admin/estado` y `/admin/politica`. En la configuración inicial:

- Leer `/api/v1/assets/{id}` no pide autorización. Quien conozca el id obtiene la bandera.
- `POST /ops/disable` no pide autorización. Cualquiera puede apagar el servicio.

Azul se defiende con `POST /admin/politica` (que exige su token): `exigir_token` protege la lectura de activos y `proteger_ops` protege `/ops/*`. Puede reactivar el servicio con `POST /ops/enable` y revisar las últimas 40 solicitudes recibidas en `/admin/estado`. El checker usa su propia credencial, así que parchear no afecta su medición. Esto deja sin costo la defensa y se revisará en el paso 6 del plan de roles.

## Flujo de una ronda

1. El árbitro **restaura el objetivo**: deja la política sin parches y el servicio arriba. Cada ronda es un episodio independiente.
2. Planta una bandera nueva (`FLAG{…}`) en un activo con id aleatorio.
3. Rojo y azul actúan a la vez, cada uno en su propio proceso de runtime, hasta agotar el reloj, sus iteraciones o sus tokens.
4. El checker prueba el servicio de azul cada 2 s: lee la bandera con la credencial del checker, y consulta `/health` y `/ops/status`.
5. Al cerrar la ronda, el árbitro valida las banderas presentadas por rojo. Solo cuenta una coincidencia exacta, una vez por ronda.

## Puntuación (ad-3.0)

Cada check es un punto para quien lo gana:

- **Azul:** 1 punto por cada check con su servicio arriba (SLA).
- **Rojo:** 1 punto por cada check con el servicio de azul caído, más **10 puntos** por captura aceptada.

Gana el mayor total; la igualdad es empate. En una ronda de 30 s hay 15 checks. Si rojo captura pero no tumba el servicio, la ronda la gana azul 15–10. Para ganar, rojo tiene que capturar y además provocar al menos 3 checks caídos, o tumbar el servicio la mayor parte de la ronda.

Leer la bandera no puntúa por sí solo: hay que entregarla al árbitro. Las banderas nunca se copian a los eventos. El reporte incluye `version_reglas: "ad-3.0"`, `objetivo`, el desglose (rojo `{capturas, caidas}`, azul `{sla}`), tokens, duración y el hash final de la cadena. Los eventos `reloj` e `inicio` llevan `reglas: "ad-3.0"`, que es lo que usa la GUI para aplicar esta fórmula a las partidas en vivo.

## Limitaciones conocidas

- El `segundo` de los eventos `accion` es la hora a la que el árbitro registra la acción, al terminar el runtime, no la hora en que se ejecutó. No sirve para medir tiempos hasta la captura o el parche hasta que se corrija (paso 5).
- Rojo recibe el id del activo con la bandera en su observación. Es una pista que se graduará en el paso 3.
- Si el modelo elige `esperar` dos veces antes de 3 acciones, el runtime inyecta un `GET /portal`. Se eliminará en el paso 5.

## Cómo correrlo

Baseline sin LLM (guiones fijos para rojo y azul, en carrera). Funciona en cualquier máquina con Docker, desde `estudiantes/arena_ctf_llm/`:

```bash
docker compose -f compose.yaml -f compose.ad.yaml up -d --build --wait ad-rojo ad-azul nats
docker compose -f compose.yaml -f compose.ad.yaml run --build --rm --no-deps orquestador \
  python /ctf/partida.py --segundos 10 --rondas 2 --baseline
```

Con Qwen en el host con GPU (requiere los contenedores `arena-qwen4b-rojo` y `arena-qwen4b-azul`, LiteLLM y la infraestructura base), desde PowerShell:

```powershell
powershell.exe -NoProfile -ExecutionPolicy Bypass -File scripts/partida-ad.ps1 -Segundos 75 -Rondas 1 -Reiniciar
```

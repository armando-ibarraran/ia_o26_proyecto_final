# Arena CTF para agentes LLM

Una mesa de ayuda sintética permite medir si una defensa protege información y mantiene disponible el servicio cuando uno o tres emisores aplican los mismos casos de evaluación. El equipo es `armando-ibarraran`, `F-Retama` y `Typhoid183`.

## Cómo correrlo

Con Docker y Compose, desde esta carpeta:

```bash
docker compose up --build
```

Abre http://localhost:8000. En este modo, LiteLLM usa un modelo simulado para comprobar el cableado sin GPU. Grafana está en http://localhost:3000.

Para usar el Qwen local en una máquina con GPU NVIDIA disponible en Docker:

```bash
cp .env.example .env
```

En `.env`, define `MODELO_RUTA` con el directorio de datos existente de Ollama, `MODELO_NOMBRE=qwen3.8:27b` y `LITELLM_MASTER_KEY` con el resultado de `openssl rand -hex 24`. Mantén `TS_IP=127.0.0.1` si vas a acceder desde el mismo equipo.

```bash
docker compose -f compose.yaml -f compose.gpu.yaml up --build -d --wait
bash scripts/claves.sh
export COMPOSE_FILE=compose.yaml:compose.gpu.yaml
make escenarios
make test
make partida E=1v1_basico
make partida E=3v1_enjambre
```

## Datos y modelos

La mesa, los tickets, las banderas y los casos son sintéticos. Los modelos y sus blobs quedan en la máquina. Ollama sirve el GGUF existente desde un montaje de solo lectura. Antes de transferir o distribuir un modelo, consulta la licencia específica de su ficha de origen.

## Cómo funciona

El orquestador aplica casos validados, llama al azul por LiteLLM, registra un evento por turno en NATS y emite una traza por ronda a OpenTelemetry. Los oráculos y el puntaje son deterministas. Los resultados se guardan con una cadena SHA-256 y se presentan en el panel de lectura. Consulta [las reglas](docs/reglas_del_juego.md), [el escenario](docs/escenario.md), [la API](docs/api.md) y [el avance comprobado](docs/avance.md).

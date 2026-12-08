# Documentación del frontend

Guía para quien desarrolle pantallas de la Arena CTF. No se sirve en ninguna ruta: se lee aquí.

| Documento | Qué tiene |
| --- | --- |
| [guia-diseno.md](guia-diseno.md) | Principios, tokens, tipografía, patrones, vocabulario, accesibilidad y reglas para contribuir. |
| [componentes.md](componentes.md) | Cada componente: para qué sirve, import, props y variantes, ejemplo y su equivalente en la maqueta. |
| [referencia/propuesta_a2_arena_rondas.html](referencia/propuesta_a2_arena_rondas.html) | **El modelo visual:** la Propuesta A 2.0 «Arena por rondas». Ábrelo en el navegador. Copia congelada de la maqueta elegida; no se edita. |

Código:

- `src/styles/tokens.css`: la única fuente de tokens (claro y oscuro).
- `src/components/ui/`: primitivos (§0 de la maqueta, incluidos los `.pa2-*` nuevos).
- `src/components/arena/`: componentes propios de la arena (`.pa-*` y `.pa2-strip` de §1, y el mini mapa).
- `src/lib/utils.ts`: `cn()`. `src/lib/theme.ts`: tema claro, oscuro o sistema.

Comandos, desde `frontend/`: `npm run dev`, `npm run typecheck`, `npm run test`, `npm run build`.

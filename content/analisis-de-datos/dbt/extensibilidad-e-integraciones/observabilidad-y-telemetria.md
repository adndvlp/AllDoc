---
titulo: Observabilidad y telemetría
orden: 60
busqueda:
  - Observabilidad y telemetría
  - Guardar salida estructurada para un colector
plantilla: curso
---

## Explicación

Logs estructurados y artefactos permiten alimentar plataformas de observabilidad; OpenTelemetry puede integrar trazas donde exista soporte.

## Ejemplo [1] · Guardar salida estructurada para un colector

```bash
dbt --log-format json build > dbt-events.jsonl
```

No asumir que todos los motores/exportadores emiten las mismas trazas.

### Resultado

Archivo de eventos de consola para análisis, sin garantía de formato idéntico entre versiones; configurar el colector por separado.

## Para recordar

No asumir que todos los motores/exportadores emiten las mismas trazas.

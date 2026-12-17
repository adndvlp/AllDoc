---
titulo: airflow tasks test
orden: 50
busqueda:
  - airflow tasks test
  - Testing y debugging
  - Probar una tarea aislada
plantilla: curso
---

## Explicación

Ejecuta una tarea localmente para depurar su comportamiento sin esperar el flujo normal de dependencias.

## Ejemplo [1] · Probar una tarea aislada

```bash
airflow tasks test ventas_manual inicio 2026-09-01
```

Crea antes ventas_manual; usa una tarea sin XCom upstream ni escrituras peligrosas.

### Resultado

Se ejecuta inicio y se muestran sus logs.

## Para recordar

No equivale a una ejecución orquestada completa.

---
titulo: Lineage, auditoría y checkpoints
orden: 60
busqueda:
  - Ingeniería de datos aplicada
  - Lineage, auditoría y checkpoints
  - Crear control de ejecución
plantilla: curso
---

## Explicación

Lineage describe origen y transformaciones; auditoría registra ejecución; checkpoints permiten recuperar etapas.

## Ejemplo [1] · Crear control de ejecución

1. Count Records de pedidos, Formula añade run_id fijo de prueba y nombre de fuente, Output Data a log local.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

### Resultado

Una fila de auditoría con count=8 y run_id elegido.

## Para recordar

Registra conteos y versión sin exponer información sensible.

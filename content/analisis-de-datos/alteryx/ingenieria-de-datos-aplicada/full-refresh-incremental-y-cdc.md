---
titulo: Full refresh, incremental y CDC
orden: 20
busqueda:
  - Ingeniería de datos aplicada
  - Full refresh, incremental y CDC
  - Cargar nuevos pedidos
plantilla: curso
---

## Explicación

Full refresh reconstruye destino; incremental procesa cambios; CDC captura inserciones, modificaciones y bajas si la fuente lo permite.

## Ejemplo [1] · Cargar nuevos pedidos

1. Destino inicial con agosto; fuente con todos los pedidos; Filter order_date >= 2026-09-01 y Union por nombre.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

### Resultado

8 filas tras incorporar 5 nuevas, si destino inicial tiene 3.

## Para recordar

Una marca temporal por sí sola no detecta necesariamente borrados.

## Nota

Para cambios tardíos o borrados usa clave y estrategia CDC compatible, no solo fecha de pedido.

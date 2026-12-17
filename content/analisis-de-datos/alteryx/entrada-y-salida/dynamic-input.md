---
titulo: Dynamic Input
orden: 70
busqueda:
  - Entrada y salida
  - Dynamic Input
  - Unir meses de ventas
plantilla: curso
---

## Explicación

Lee archivos o fuentes cuya ubicación se determina con los registros de entrada y una plantilla.

## Ejemplo [1] · Unir meses de ventas

1. Divide pedidos en agosto (3 filas) y septiembre (5 filas), guarda ambos CSV con igual esquema. Directory → Dynamic Input, plantilla agosto.csv, reemplaza la ruta por FullPath.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

### Resultado

8 filas de pedidos.

## Para recordar

La plantilla debe ser compatible con los archivos.

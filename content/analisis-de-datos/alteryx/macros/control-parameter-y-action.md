---
titulo: Control Parameter y Action
orden: 30
busqueda:
  - Macros
  - Control Parameter y Action
  - Cambiar filtro por lote
plantilla: curso
---

## Explicación

Control Parameter proporciona el valor para cada ejecución de una Batch Macro; Action actualiza una configuración interna.

## Ejemplo [1] · Cambiar filtro por lote

1. Crea una Batch Macro con clientes de entrada, Filter por country, Control Parameter y Action que reemplaza el valor literal del filtro; alimenta Mexico y USA.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

### Resultado

Dos ejecuciones: Mexico 2 filas, USA 1 fila.

## Para recordar

El parámetro modifica la configuración, no se convierte automáticamente en columna.

## Nota

Revisa salida de esquema y opción de combinación.

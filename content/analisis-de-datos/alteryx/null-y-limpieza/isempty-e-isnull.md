---
titulo: IsEmpty e IsNull
orden: 20
busqueda:
  - NULL y limpieza
  - IsEmpty e IsNull
  - Distinguir casos
plantilla: curso
---

## Explicación

IsNull comprueba ausencia; IsEmpty permite comprobar cadenas vacías o nulas.

## Ejemplo [1] · Distinguir casos

1. Text Input con tres valores: Null real, cadena vacía y texto " ". Formula IsNull([txt]) e IsEmpty([txt]).
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

### Resultado

Null: True/True; vacío: False/True; espacio: False/False.

## Para recordar

Los espacios no son una cadena vacía hasta limpiarlos.

## Nota

Asegúrate de que Text Input o Formula construya realmente un vacío distinto de Null.

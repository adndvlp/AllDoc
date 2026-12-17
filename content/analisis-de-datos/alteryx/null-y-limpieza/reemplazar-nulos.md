---
titulo: Reemplazar nulos
orden: 30
busqueda:
  - NULL y limpieza
  - Reemplazar nulos
  - Completar país
plantilla: curso
---

## Explicación

IF IsNull permite asignar un valor alternativo conservando los demás.

## Ejemplo [1] · Completar país

1. Formula: IF IsNull([country]) THEN "Unknown" ELSE [country] ENDIF.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

### Resultado

Diego pasa a Unknown; los demás no cambian.

## Para recordar

No reemplaces todos los nulos por cero si el dato es desconocido.

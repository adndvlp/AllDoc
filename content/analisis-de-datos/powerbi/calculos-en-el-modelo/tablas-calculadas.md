---
titulo: Tablas calculadas
orden: 40
busqueda:
  - new table
  - calculated table
plantilla: curso
---

## Explicación

Una tabla DAX devuelve filas y columnas derivadas del modelo; no se recalcula con cada segmentador.

## Ejemplo [1] · Materializar pedidos completados

```dax
Completados = FILTER(Pedidos, Pedidos[Estado] = "completed")
```

### Resultado

Siete filas; no cambia al elegir un país en un segmentador.

## Para recordar

Nueva tabla, no Nueva medida.

## Nota

Consulta de demostración; no conectar esta tabla al modelo principal.

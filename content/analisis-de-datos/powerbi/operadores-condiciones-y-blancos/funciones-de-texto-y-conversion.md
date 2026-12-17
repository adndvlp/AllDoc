---
titulo: Funciones de texto y conversión
orden: 70
busqueda:
  - left
  - right
  - mid
  - len
  - concatenate
  - value
  - format
plantilla: curso
---

## Explicación

DAX incluye LEFT, RIGHT, MID, LEN, TRIM, UPPER, LOWER, SUBSTITUTE, VALUE y FORMAT para manipular texto y convertir valores.

## Ejemplo [1] · Crear identificador legible

```dax
Etiqueta pedido = "P-" & FORMAT(Pedidos[PedidoID], "000")
```

### Resultado

PedidoID 3: P-003.

## Para recordar

FORMAT devuelve texto; VALUE convierte texto numérico a número.

## Nota

Nueva columna en Pedidos. Para limpiar texto al cargar suele convenir Power Query.

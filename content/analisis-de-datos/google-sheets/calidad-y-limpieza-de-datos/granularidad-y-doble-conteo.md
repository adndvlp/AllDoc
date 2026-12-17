---
titulo: Granularidad y doble conteo
orden: 70
busqueda:
  - Granularidad y doble conteo
  - comparar pedidos y compradores
plantilla: curso
---

## Explicación

Define qué representa una fila antes de combinar fuentes.

## Ejemplo [1] · Comparar pedidos y compradores

```excel
={COUNT(Ventas!A2:A9),COUNTUNIQUE(Ventas!C2:C9)}
```

Practica este ejemplo en Google Sheets con el entorno indicado en la ficha.

### Resultado

8 pedidos y 4 compradores; no son la misma métrica.

## Para recordar

Una relación uno a muchos puede multiplicar importes al unir.

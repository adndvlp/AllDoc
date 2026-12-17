---
titulo: Transformar listas
orden: 50
busqueda:
  - map
  - filter
  - List.Transform
  - List.Select
plantilla: curso
---

## Explicación

`List.Transform` aplica una función a cada elemento y `List.Select` conserva los que cumplen una condición.

## Ejemplo [1] · Aumentar importes filtrados en 10 %

```powerquery
List.Transform(List.Select({50,100,200}, each _ >= 100), each _ * 1.1)
```

Primero filtra y después transforma.

### Resultado

{110,220}, con posible representación decimal aproximada.

## Para recordar

Una transformación cambia valores; un filtro cambia qué elementos quedan.

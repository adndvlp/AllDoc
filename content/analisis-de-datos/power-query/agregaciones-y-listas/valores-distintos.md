---
titulo: Valores distintos
orden: 40
busqueda:
  - COUNT DISTINCT
  - List.Distinct
  - únicos
plantilla: curso
---

## Explicación

`List.Distinct` conserva valores diferentes; se puede combinar con conteo y quitar null.

## Ejemplo [1] · Contar canales presentes distintos

```powerquery
List.Count(List.Distinct(List.RemoveNulls(Pedidos[canal])))
```

Se excluye null antes de deduplicar.

### Resultado

2 (Web y Tienda).

## Para recordar

Decide si un null cuenta como categoría o si debe excluirse.

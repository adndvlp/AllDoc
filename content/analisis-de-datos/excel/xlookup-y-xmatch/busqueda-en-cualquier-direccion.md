---
titulo: Búsqueda en cualquier dirección
orden: 20
busqueda:
  - buscar izquierda
  - lookup inverso
plantilla: curso
---

## Explicación

Los rangos de búsqueda y retorno no dependen de su posición relativa.

## Ejemplo [1] · Obtener id de producto

```excel probar
=XLOOKUP("Cable",tProducts[product_name],tProducts[product_id])
```

No necesitas contar columnas.

### Resultado

P3.

## Para recordar

No necesitas contar columnas.

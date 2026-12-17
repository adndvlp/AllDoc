---
titulo: Validación de esquema y claves
orden: 50
busqueda:
  - validación
  - primary key
  - foreign key
  - aserciones
plantilla: curso
---

## Explicación

`stopifnot()` permite comprobar condiciones; la unicidad y la integridad referencial son reglas verificables.

## Ejemplo [1] · Validar relaciones del dataset

```r probar
stopifnot(!anyDuplicated(clientes$id), all(pedidos$cliente_id %in% clientes$id), all(pedidos$monto >= 0))
```

Una condición falsa detiene el script.

### Resultado

Sin error ni salida visible si todas las condiciones se cumplen.

## Para recordar

Comprueba claves, tipos y rangos antes de publicar.

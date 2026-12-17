---
titulo: Caché y checkpoint
orden: 10
busqueda:
  - Caché y checkpoint
  - reutilizar pedidos filtrados
  - cache y checkpoint
plantilla: curso
---

## Explicación

`cache()` y `persist()` permiten reutilizar datos calculados en memoria o disco; `unpersist()` los libera.

## Ejemplo [1] · Reutilizar pedidos filtrados

```python
d = orders.where("status = 'completed'").cache()
print(d.count(),d.is_cached)
d.unpersist()
```

### Resultado

5, True; después se libera la caché.

## Para recordar

La caché se materializa al ejecutar una acción y consume recursos.

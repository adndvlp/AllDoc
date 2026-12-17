---
titulo: like, rlike y texto
orden: 40
busqueda:
  - like
  - rlike y texto
  - buscar nombres que empiezan por a
  - filtros
plantilla: curso
---

## Explicación

`like()` usa % y _; `rlike()` usa expresiones regulares; `contains`, `startswith` y `endswith` buscan texto literal.

## Ejemplo [1] · Buscar nombres que empiezan por A

```python
customers.where(F.col("name").like("A%")).select("name").show()
```

### Resultado

Ana.

## Para recordar

Un patrón regex no usa los mismos comodines que LIKE.

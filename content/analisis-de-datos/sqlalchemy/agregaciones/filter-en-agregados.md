---
titulo: filter() en agregados
orden: 70
busqueda:
  - filter() en agregados
  - Contar completados y todos a la vez
plantilla: curso
---

## Explicación

func.count().filter(condición) limita solo las filas de esa agregación.

## Ejemplo [1] · Contar completados y todos a la vez

```python probar
ver(select(func.count().label("todos"),func.count().filter(pedidos.c.estado=="completed").label("completados")).select_from(pedidos))
```

FILTER está disponible en PostgreSQL y SQLite 3.30+; CASE es una alternativa portable.

### Resultado · Ver resultado

```text
('todos', 'completados')
[(7, 5)]
```

## Para recordar

FILTER está disponible en PostgreSQL y SQLite 3.30+; CASE es una alternativa portable.

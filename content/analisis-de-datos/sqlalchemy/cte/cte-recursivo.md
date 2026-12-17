---
titulo: CTE recursivo
orden: 30
busqueda:
  - CTE recursivo
  - Generar los números 1 a 4
plantilla: curso
---

## Explicación

recursive=True permite definir una parte inicial y otra que vuelve a consultar el CTE.

## Ejemplo [1] · Generar los números 1 a 4

```python probar
n=select(literal(1).label("n")).cte("numeros",recursive=True)
n=n.union_all(select(n.c.n+1).where(n.c.n<4))
ver(select(n.c.n).order_by(n.c.n))
```

Incluye una condición de terminación.

### Resultado · Ver resultado

```text
('n',)
[(1,), (2,), (3,), (4,)]
```

## Para recordar

Incluye una condición de terminación.

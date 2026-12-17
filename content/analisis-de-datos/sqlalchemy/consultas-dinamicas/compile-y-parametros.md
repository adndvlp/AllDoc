---
titulo: compile() y parámetros
orden: 20
busqueda:
  - compile() y parámetros
  - Ver SQL y valores separados
plantilla: curso
---

## Explicación

compile() construye SQL para un dialecto y expone params.

## Ejemplo [1] · Ver SQL y valores separados

```python probar
s=select(pedidos.c.id).where(pedidos.c.monto>=200)
c=s.compile(dialect=engine.dialect)
print(str(c),c.params)
```

El SQL mostrado no es una consulta ejecutada.

### Resultado · Ver resultado

```text
SELECT pedidos.id 
FROM pedidos 
WHERE pedidos.monto >= ? {'monto_1': 200}
```

## Para recordar

El SQL mostrado no es una consulta ejecutada.

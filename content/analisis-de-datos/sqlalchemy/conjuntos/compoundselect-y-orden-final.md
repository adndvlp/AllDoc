---
titulo: CompoundSelect y orden final
orden: 40
busqueda:
  - CompoundSelect y orden final
  - Consultar el resultado de una unión
plantilla: curso
---

## Explicación

Las operaciones de conjuntos generan un CompoundSelect; order_by se aplica al resultado combinado.

## Ejemplo [1] · Consultar el resultado de una unión

```python probar
a=select(clientes.c.id).where(clientes.c.id<=2)
b=select(clientes.c.id).where(clientes.c.id>=4)
u=sa.union_all(a,b).subquery("ids")
ver(select(u.c.id).order_by(u.c.id.desc()))
```

Para transformar el resultado combinado, usa subquery().

### Resultado · Ver resultado

```text
('id',)
[(5,), (4,), (2,), (1,)]
```

## Para recordar

Para transformar el resultado combinado, usa subquery().

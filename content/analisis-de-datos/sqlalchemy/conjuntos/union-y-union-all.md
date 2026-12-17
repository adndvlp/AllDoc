---
titulo: union() y union_all()
orden: 20
busqueda:
  - union() y union_all()
  - Combinar países sin deduplicar
plantilla: curso
---

## Explicación

union() elimina duplicados; union_all() conserva todas las filas.

## Ejemplo [1] · Combinar países sin deduplicar

```python probar
a=select(clientes.c.pais).where(clientes.c.id<=2)
b=select(clientes.c.pais).where(clientes.c.id==3)
ver(a.union_all(b).order_by("pais"))
```

Usa UNION ALL si necesitas conservar ocurrencias.

### Resultado · Ver resultado

```text
('pais',)
[('ES',), ('MX',), ('MX',)]
```

## Para recordar

Usa UNION ALL si necesitas conservar ocurrencias.

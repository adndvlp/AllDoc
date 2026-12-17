---
titulo: cast() y type_coerce()
orden: 70
busqueda:
  - cast() y type_coerce()
  - Convertir un monto a texto
plantilla: curso
---

## Explicación

cast() emite CAST en SQL; type_coerce() cambia la interpretación de tipo sin emitir CAST.

## Ejemplo [1] · Convertir un monto a texto

```python probar
ver(select(cast(pedidos.c.monto,String).label("texto")).where(pedidos.c.id==101))
print(select(sa.type_coerce(pedidos.c.monto,Integer)))
```

type_coerce() no convierte por sí mismo el dato en la base.

### Resultado · Ver resultado

```text
('texto',)
[('100',)]
SELECT pedidos.monto AS monto 
FROM pedidos
```

## Para recordar

type_coerce() no convierte por sí mismo el dato en la base.

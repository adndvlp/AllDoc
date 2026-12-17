---
titulo: metadata.reflect()
orden: 30
busqueda:
  - metadata.reflect()
  - Reflejar clientes y pedidos
plantilla: curso
---

## Explicación

Refleja varias tablas de la base en un MetaData.

## Ejemplo [1] · Reflejar clientes y pedidos

```python probar
m=MetaData()
m.reflect(engine,only=["clientes","pedidos"])
print(sorted(m.tables))
```

Usa only para limitar las tablas si la base es grande.

### Resultado · Ver resultado

['clientes', 'pedidos']

## Para recordar

Usa only para limitar las tablas si la base es grande.

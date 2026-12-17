---
titulo: get_columns() y get_foreign_keys()
orden: 40
busqueda:
  - get_columns() y get_foreign_keys()
  - Consultar columnas y destino de FK
plantilla: curso
---

## Explicación

Inspector devuelve descripciones de columnas y relaciones.

## Ejemplo [1] · Consultar columnas y destino de FK

```python probar
i=inspect(engine)
print([c["name"] for c in i.get_columns("pedidos")])
print(i.get_foreign_keys("pedidos")[0]["constrained_columns"])
```

No confundas el nombre de la clave con las columnas que la forman.

### Resultado · Ver resultado

```text
['id', 'cliente_id', 'monto', 'fecha', 'estado', 'cupon']
['cliente_id']
```

## Para recordar

No confundas el nombre de la clave con las columnas que la forman.

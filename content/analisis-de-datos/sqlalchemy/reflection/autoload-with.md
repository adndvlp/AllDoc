---
titulo: autoload_with
orden: 20
busqueda:
  - autoload_with
  - Reflejar pedidos y consultar sus columnas
plantilla: curso
---

## Explicación

Carga una sola tabla usando su nombre y el Engine.

## Ejemplo [1] · Reflejar pedidos y consultar sus columnas

```python probar
t=Table("pedidos",MetaData(),autoload_with=engine)
print(list(t.c.keys()))
```

No es necesario declarar las columnas manualmente.

### Resultado · Ver resultado

['id', 'cliente_id', 'monto', 'fecha', 'estado', 'cupon']

## Para recordar

No es necesario declarar las columnas manualmente.

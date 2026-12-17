---
titulo: Reflection parcial y extend_existing
orden: 60
busqueda:
  - Reflection parcial y extend_existing
  - Reflejar únicamente id y monto
plantilla: curso
---

## Explicación

include_columns limita las columnas que se reflejan; extend_existing permite actualizar una definición ya registrada.

## Ejemplo [1] · Reflejar únicamente id y monto

```python probar
t=Table("pedidos",MetaData(),autoload_with=engine,include_columns=["id","monto"])
print(list(t.c.keys()))
```

No sobrescribas metadatos existentes sin intención.

### Resultado · Ver resultado

['id', 'monto']

## Para recordar

No sobrescribas metadatos existentes sin intención.

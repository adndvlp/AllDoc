---
titulo: Restricciones, defaults e índices
orden: 10
busqueda:
  - Definición
  - Inspeccionar claves existentes
plantilla: curso
---

## Explicación

Las restricciones protegen integridad: claves, unicidad, nulos y condiciones. Los índices ayudan a localizar filas y pueden imponer unicidad.

## Ejemplo [1] · Inspeccionar claves existentes

```python probar
i=inspect(engine)
print(i.get_pk_constraint("clientes")["constrained_columns"])
print(i.get_foreign_keys("pedidos")[0]["referred_table"])
```

Una restricción de la base protege incluso escrituras externas a Python.

### Resultado · Ver resultado

```text
['id']
clientes
```

## Para recordar

Una restricción de la base protege incluso escrituras externas a Python.

---
titulo: MetaData, Table y Column
orden: 10
busqueda:
  - Definición
  - Inspeccionar las columnas compartidas
plantilla: curso
---

## Explicación

MetaData agrupa definiciones de tablas; Table representa una tabla y Column una columna. Definirlas en Python no crea las tablas por sí solo.

## Ejemplo [1] · Inspeccionar las columnas compartidas

```python probar
print(list(clientes.c.keys()))
print(list(metadata.tables))
```

El esquema Python describe; create_all() crea.

### Resultado · Ver resultado

```text
['id', 'nombre', 'pais', 'alta']
['clientes', 'pedidos', 'productos', 'detalles']
```

## Para recordar

El esquema Python describe; create_all() crea.

---
titulo: Structured arrays
orden: 20
busqueda:
  - Structured arrays
  - crear registros de ventas heterogéneos.
plantilla: curso
---

## Explicación

Un dtype estructurado asigna un tipo y nombre a cada campo. Los campos se acceden por su nombre.

## Ejemplo [1] · Crear registros de ventas heterogéneos

```python probar
a = np.array([(1, 100.0), (2, 250.0)], dtype=[('id', 'i4'), ('importe', 'f8')])
print(a['id'])
print(a['importe'].sum())
```

Cada fila es un registro con un esquema fijo.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[1 2]
350.0
```

## Para recordar

Cada fila es un registro con un esquema fijo.

---
titulo: Record arrays
orden: 30
busqueda:
  - Record arrays
  - consultar campos de registros.
plantilla: curso
---

## Explicación

Un recarray permite acceder a campos mediante atributos además de índices por nombre.

## Ejemplo [1] · Consultar campos de registros

```python probar
a = np.rec.array([(1, 100.0), (2, 200.0)], dtype=[('id', 'i4'), ('importe', 'f8')])
print(a.importe)
print(a['id'])
```

Los atributos pueden chocar con nombres de métodos; el acceso por nombre sigue siendo explícito.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[100. 200.]
[1 2]
```

## Para recordar

Los atributos pueden chocar con nombres de métodos; el acceso por nombre sigue siendo explícito.

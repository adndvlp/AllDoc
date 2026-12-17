---
titulo: at
orden: 40
busqueda:
  - at
  - acumular importes por código de sucursal.
plantilla: curso
---

## Explicación

at actualiza posiciones in-place sin perder repeticiones de índices.

## Ejemplo [1] · Acumular importes por código de sucursal

```python probar
a = np.zeros(3)
np.add.at(a, codigos, importes)
print(a)
```

a[idx] += valores puede no acumular índices repetidos como esperas; add.at sí lo hace.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[250. 550. 600.]
```

## Para recordar

a[idx] += valores puede no acumular índices repetidos como esperas; add.at sí lo hace.

---
titulo: Arrays estructurados y enmascarados
orden: 10
busqueda:
  - Arrays estructurados y enmascarados
  - crear registros de ventas heterogéneos
  - qué es y cómo se usa.
plantilla: curso
---

## Explicación

Los arrays estructurados almacenan registros con campos de distintos tipos; los enmascarados mantienen datos y una máscara de invalidez.

## Ejemplo [1] · Crear registros de ventas heterogéneos

```python probar
a = np.array([(1, 100.0), (2, 250.0)], dtype=[('id', 'i4'), ('importe', 'f8')])
print(a['id'])
print(a['importe'].sum())
```

No son un DataFrame; cada uno responde a necesidades diferentes de representación.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[1 2]
350.0
```

## Para recordar

No son un DataFrame; cada uno responde a necesidades diferentes de representación.

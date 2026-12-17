---
titulo: convert_dtypes
orden: 60
busqueda:
  - convert_dtypes
  - inferir tipos anulables
  - pandas conversión de tipos
plantilla: curso
---

## Explicación

Propone tipos compatibles con ausencias según los valores de cada columna.

## Ejemplo [1] · Inferir tipos anulables

```python probar
leads.convert_dtypes().dtypes.astype(str)
```

No convierte automáticamente todo texto numérico a números.

### Resultado · Ver resultado en pandas 2.2.3

```text
lead_id           Int64
email            string
importe_texto    string
nombre_raw       string
```

## Para recordar

No convierte automáticamente todo texto numérico a números.

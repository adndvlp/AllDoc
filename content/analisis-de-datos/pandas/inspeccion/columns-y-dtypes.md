---
titulo: columns y dtypes
orden: 50
busqueda:
  - columns y dtypes
  - revisar esquema
  - pandas inspección
plantilla: curso
---

## Explicación

columns enumera nombres y dtypes muestra el tipo de cada columna.

## Ejemplo [1] · Revisar esquema

```python probar
leads.dtypes.astype(str)
```

Un número guardado como texto no se suma como número.

### Resultado · Ver resultado en pandas 2.2.3

```text
lead_id           int64
email            object
importe_texto    object
nombre_raw       object
```

## Para recordar

Un número guardado como texto no se suma como número.

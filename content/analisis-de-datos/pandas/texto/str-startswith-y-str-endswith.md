---
titulo: str.startswith y str.endswith
orden: 120
busqueda:
  - str.startswith y str.endswith
  - seleccionar correos del dominio de ejemplo
  - pandas texto
plantilla: curso
---

## Explicación

Prueban el prefijo o sufijo literal de cada texto.

## Ejemplo [1] · Seleccionar correos del dominio de ejemplo

```python probar
leads.loc[leads['email'].str.endswith('@ejemplo.com',na=False),'lead_id'].tolist()
```

No interpretan comodines de SQL.

### Resultado · Ver resultado en pandas 2.2.3

```text
[1, 2, 3, 5]
```

## Para recordar

No interpretan comodines de SQL.

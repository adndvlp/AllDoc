---
titulo: drop_duplicates
orden: 50
busqueda:
  - drop_duplicates
  - conservar un lead por correo
  - pandas duplicados y valores únicos
plantilla: curso
---

## Explicación

Elimina filas repetidas según subset y keep.

## Ejemplo [1] · Conservar un lead por correo

```python probar
leads.drop_duplicates('email',keep='first')[['lead_id','email']]
```

Ordena antes si debes conservar el registro más reciente.

### Resultado · Ver resultado en pandas 2.2.3

```text
   lead_id             email
0        1   ana@ejemplo.com
1        2  luis@ejemplo.com
3        4              None
4        5   eva@ejemplo.com
```

## Para recordar

Ordena antes si debes conservar el registro más reciente.

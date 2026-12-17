---
titulo: is_busday y busday_count
orden: 60
busqueda:
  - is_busday y busday_count
  - contar días hábiles de un periodo.
plantilla: curso
---

## Explicación

is_busday identifica días laborales y busday_count cuenta días hábiles entre dos fechas, excluyendo la final.

## Ejemplo [1] · Contar días hábiles de un periodo

```python probar
print(np.is_busday(np.array(['2026-06-01', '2026-06-06'], dtype='datetime64[D]')))
print(np.busday_count('2026-06-01', '2026-06-08'))
```

Por defecto solo lunes a viernes; configura holidays para excluir festivos.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[ True False]
5
```

## Para recordar

Por defecto solo lunes a viernes; configura holidays para excluir festivos.

---
titulo: Fechas y duraciones
orden: 10
busqueda:
  - Fechas y duraciones
  - convertir fechas a meses
  - qué es y cómo se usa.
plantilla: curso
---

## Explicación

datetime64 representa fechas y horas con una unidad de resolución; timedelta64 representa duraciones.

## Ejemplo [1] · Convertir fechas a meses

```python probar
print(fechas)
print(fechas.astype('datetime64[M]'))
```

No confundas meses o años calendarios con una cantidad fija de días.

### Resultado · Ver resultado en NumPy 2.3.5

```text
['2026-01-05' '2026-01-12' '2026-02-03' '2026-02-10' '2026-03-02'
 '2026-03-09']
['2026-01' '2026-01' '2026-02' '2026-02' '2026-03' '2026-03']
```

## Para recordar

No confundas meses o años calendarios con una cantidad fija de días.

---
titulo: Diferencia en horas
orden: 70
busqueda:
  - diferencia en horas
  - medir tiempo entre recepción y entrega
  - pandas fechas
plantilla: curso
---

## Explicación

dt.total_seconds convierte una duración a segundos; divide por 3600 para horas.

## Ejemplo [1] · Medir tiempo entre recepción y entrega

```python probar
inicio = pd.Timestamp('2026-02-01 08:00')
fin = pd.Timestamp('2026-02-02 10:30')
(fin-inicio).total_seconds()/3600
```

dt.days devuelve días enteros, no horas totales.

### Resultado · Ver resultado en pandas 2.2.3

```text
26.5
```

## Para recordar

dt.days devuelve días enteros, no horas totales.

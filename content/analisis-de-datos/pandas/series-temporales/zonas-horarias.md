---
titulo: Zonas horarias
orden: 60
busqueda:
  - zonas horarias
  - convertir hora de ciudad de méxico a utc
  - pandas series temporales
plantilla: curso
---

## Explicación

tz_localize asigna una zona a fechas sin zona; tz_convert cambia una fecha que ya tiene zona.

## Ejemplo [1] · Convertir hora de Ciudad de México a UTC

```python probar
from pytz import timezone

pd.Timestamp('2026-02-01 09:00').tz_localize(timezone('America/Mexico_City')).tz_convert('UTC')
```

Localizar y convertir son operaciones distintas.

### Resultado · Ver resultado en pandas 2.2.3

```text
Timestamp('2026-02-01 15:00:00+0000', tz='UTC')
```

## Para recordar

Localizar y convertir son operaciones distintas.

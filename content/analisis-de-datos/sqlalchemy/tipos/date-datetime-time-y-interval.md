---
titulo: Date, DateTime, Time y Interval
orden: 40
busqueda:
  - Date, DateTime, Time y Interval
  - Leer una fecha como objeto Python
plantilla: curso
---

## Explicación

Los tipos temporales representan fechas, instantes, horas y duraciones. DateTime(timezone=True) solicita soporte de zona horaria.

## Ejemplo [1] · Leer una fecha como objeto Python

```python probar
with engine.connect() as conn:
    v=conn.execute(select(pedidos.c.fecha).where(pedidos.c.id==101)).scalar_one()
    print(v.isoformat(), type(v).__name__)
```

El soporte de zonas y duraciones depende del dialecto.

### Resultado · Ver resultado

2026-02-01 date

## Para recordar

El soporte de zonas y duraciones depende del dialecto.

---
titulo: Fechas y horas
orden: 10
busqueda:
  - fecha excel
  - datetime
  - serial
plantilla: curso
---

## Explicación

Excel representa fechas y horas con valores seriales o formatos ISO; openpyxl los convierte a objetos de datetime cuando corresponde.

## Ejemplo [1] · Inspeccionar una fecha de venta

```python probar
print(ws['F2'].value, ws['F2'].is_date)
```

### Resultado

2026-08-01 True.

## Para recordar

Excel no admite zonas horarias en sus fechas nativas.

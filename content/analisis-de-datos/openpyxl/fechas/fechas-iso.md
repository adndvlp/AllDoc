---
titulo: ISO 8601
orden: 50
busqueda:
  - iso_dates
  - formato interno de fechas
plantilla: curso
---

## Explicación

iso_dates=True solicita guardar las fechas compatibles como texto ISO en el XML.

## Ejemplo [1] · Guardar fechas en ISO

```python probar
wb.iso_dates = True
wb.save('fechas_iso.xlsx')
print(load_workbook('fechas_iso.xlsx')['Ventas']['F2'].value)
```

### Resultado

2026-08-01.

## Para recordar

El formato visual sigue controlado por number_format.

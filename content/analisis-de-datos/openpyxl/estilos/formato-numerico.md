---
titulo: number_format
orden: 60
busqueda:
  - decimales
  - moneda
  - porcentaje
  - formato fecha
plantilla: curso
---

## Explicación

Controla cómo se presenta un número, porcentaje, moneda o fecha.

## Ejemplo [1] · Mostrar moneda, fecha y porcentaje

```python probar
ws['E2'].number_format = '"$"#,##0.00'
ws['F2'].number_format = 'yyyy-mm-dd'
ws['H2'] = 0.25
ws['H2'].number_format = '0.0%'
print(ws['E2'].value, ws['H2'].value)
```

### Resultado

Valores 800 y 0.25; visualmente $800.00, 2026-08-01 y 25.0% según configuración regional.

## Para recordar

Un porcentaje almacenado como 0.25 se muestra como 25%, no multipliques por 100 antes de formatear.

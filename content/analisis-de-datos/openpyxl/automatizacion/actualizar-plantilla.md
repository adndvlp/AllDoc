---
titulo: Actualizar una plantilla
orden: 20
busqueda:
  - plantilla
  - actualizar reporte mensual
plantilla: curso
---

## Explicación

Carga una plantilla existente, cambia solo las celdas de entrada y guarda en una ruta nueva.

## Ejemplo [1] · Actualizar valores de un reporte existente

```python probar
libro = load_workbook('ventas_base.xlsx')
h = libro['Resumen']
h['A3'] = 'Ventas completadas'
h['B3'] = 1850
h['A4'] = 'Cumplimiento'
h['B4'] = '=B3/B2'
h['B4'].number_format = '0.0%'
libro.save('reporte_agosto.xlsx')
```

### Resultado

B3 = 1850, B4 almacena =B3/B2; Excel mostraría 92.5%.

## Para recordar

Comprueba las fórmulas y estilos existentes; no sobrescribas el original.

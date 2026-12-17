---
titulo: Automatización de reportes
orden: 10
busqueda:
  - automatizar reportes
  - KPI
  - reporte ventas
plantilla: curso
---

## Explicación

Un reporte automatizado combina extracción, reglas de negocio, escritura y formato, con controles antes de entregar.

## Ejemplo [1] · Calcular el importe completado

```python probar
total = sum(r[3]*r[4] for r in ws.iter_rows(min_row=2,values_only=True) if r[6]=='Completado')
resumen.append(['Ventas completadas',total])
print(resumen['B3'].value)
```

### Resultado

1850\.

## Para recordar

Distingue los cálculos de negocio de la presentación del archivo.

---
titulo: Fórmulas de agregación y condición
orden: 20
busqueda:
  - SUM
  - IF
  - AVERAGE
  - fórmula excel
plantilla: curso
---

## Explicación

SUM, AVERAGE, IF y otras funciones se escriben como cadenas de fórmula.

## Ejemplo [1] · Calcular unidades totales y una categoría

```python probar
resumen['B3'] = '=SUM(Ventas!D2:D6)'
resumen['B4'] = '=IF(B3>10,"Alto","Bajo")'
print(resumen['B3'].value, resumen['B4'].value)
```

### Resultado

Fórmulas almacenadas; Excel calcularía 13 y Alto.

## Para recordar

Se guardan las expresiones, no sus resultados calculados.

## Nota

El efecto visual o de cálculo se observa en Excel; el código configura o almacena sus propiedades.

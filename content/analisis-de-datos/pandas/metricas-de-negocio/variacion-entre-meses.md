---
titulo: Variación entre meses
orden: 50
busqueda:
  - variación entre meses
  - comparar ventas completadas mensuales
  - pandas métricas de negocio
plantilla: curso
---

## Explicación

Agrupa primero por periodo y calcula el cambio respecto al periodo anterior.

## Ejemplo [1] · Comparar ventas completadas mensuales

```python probar
t = pedidos.query("estado == 'completado'").set_index('fecha')['monto'].resample('MS').sum()
pd.DataFrame({'ventas':t,'variacion_pct':(t.pct_change(fill_method=None)*100).round(2)})
```

Una ausencia de mes no equivale automáticamente a cero ventas.

### Resultado · Ver resultado en pandas 2.2.3

```text
            ventas  variacion_pct
fecha                            
2026-02-01     500            NaN
2026-03-01     450          -10.0
```

## Para recordar

Una ausencia de mes no equivale automáticamente a cero ventas.

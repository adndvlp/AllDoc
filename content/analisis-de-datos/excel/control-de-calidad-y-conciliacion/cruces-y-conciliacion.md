---
titulo: Cruces y conciliación
orden: 50
busqueda:
  - reconcile
  - comparar archivos
  - cuadre
plantilla: curso
---

## Explicación

Compara registros y totales entre orígenes independientes o niveles de detalle.

## Ejemplo [1] · Conciliar reporte

```excel probar
=SUM(Targets!C2:C3)-SUMIF(tSales[status],"completed",tSales[amount])
```

Usa la misma definición de métrica y periodo.

### Resultado

0; los reales de Targets coinciden con ventas completadas.

## Para recordar

Usa la misma definición de métrica y periodo.

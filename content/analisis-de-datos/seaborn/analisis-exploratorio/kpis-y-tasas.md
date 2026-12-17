---
titulo: KPIs y tasas
orden: 30
busqueda:
  - KPIs y tasas
  - Mostrar ticket promedio ponderado por pedidos
plantilla: curso
---

## Explicación

Un KPI debe tener numerador, denominador, periodo y unidad definidos.

## Ejemplo [1] · Mostrar ticket promedio ponderado por pedidos

```python probar
kpi = ventas.groupby("canal", as_index=False).agg(ingresos=("ingresos", "sum"), pedidos=("pedidos", "sum"))
kpi["ticket"] = kpi["ingresos"] / kpi["pedidos"]
sns.barplot(data=kpi, x="canal", y="ticket", errorbar=None, color="steelblue")
```

Primero se calcula el KPI correcto y luego se visualiza.

### Resultado

Dos barras de ingresos por pedido, una por canal.

## Para recordar

La razón de sumas no equivale necesariamente a la media de razones.

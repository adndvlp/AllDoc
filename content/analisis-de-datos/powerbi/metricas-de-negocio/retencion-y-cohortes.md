---
titulo: Retención y cohortes
orden: 50
busqueda:
  - retention
  - cohort
  - clientes recurrentes
plantilla: curso
---

## Explicación

Una cohorte agrupa entidades por un evento inicial; retención mide cuántas vuelven en un periodo posterior.

## Ejemplo [1] · Medir retención de enero a febrero de 2026

```dax
Retención enero-febrero =
VAR Ene = CALCULATETABLE(VALUES(Pedidos[ClienteID]), REMOVEFILTERS(Calendario), Calendario[AñoMes] = "2026-01", Pedidos[Estado] = "completed")
VAR Feb = CALCULATETABLE(VALUES(Pedidos[ClienteID]), REMOVEFILTERS(Calendario), Calendario[AñoMes] = "2026-02", Pedidos[Estado] = "completed")
RETURN DIVIDE(COUNTROWS(INTERSECT(Ene, Feb)), COUNTROWS(Ene))
```

### Resultado

50%: Ana vuelve en febrero; Luis no.

## Para recordar

Define eventos, población inicial y ventana.

## Nota

Requiere AñoMes; evalúa sin filtros adicionales. No equivale a retención por cohorte de primera compra.

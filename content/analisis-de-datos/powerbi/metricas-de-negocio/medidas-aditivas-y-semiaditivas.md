---
titulo: Medidas aditivas y semiaditivas
orden: 70
busqueda:
  - semi-additive
  - saldo
  - inventario
  - last date
plantilla: curso
---

## Explicación

Una medida aditiva puede sumarse entre dimensiones; una semiaditiva no debe sumarse en algún eje, por ejemplo saldos a través del tiempo.

## Ejemplo [1] · Obtener inventario al cierre

```dax
Inventario = UNION(ROW("Fecha", DATE(2026,1,31), "Unidades", 100), ROW("Fecha", DATE(2026,2,28), "Unidades", 80))
Inventario cierre =
VAR Ultima = MAX(Inventario[Fecha])
RETURN CALCULATE(SUM(Inventario[Unidades]), Inventario[Fecha] = Ultima)
```

### Resultado

En tarjeta sin filtro: 80, no 180; con filtro de enero por Inventario[Fecha]: 100.

## Para recordar

Saldo de cierre no es suma de saldos diarios.

## Nota

Crea Inventario como tabla calculada de ejemplo desconectada y luego la medida por separado. Para inventarios por producto con fechas distintas se requiere lógica por entidad.

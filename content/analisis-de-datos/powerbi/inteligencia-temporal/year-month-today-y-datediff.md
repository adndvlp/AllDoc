---
titulo: YEAR, MONTH, TODAY y DATEDIFF
orden: 20
busqueda:
  - year
  - month
  - today
  - datediff
plantilla: curso
---

## Explicación

Extraen componentes de fecha, devuelven la fecha actual o cuentan límites de un intervalo entre fechas.

## Ejemplo [1] · Calcular demora de envío

```dax
Días envío = IF(ISBLANK(Pedidos[Envio]), BLANK(), DATEDIFF(Pedidos[Fecha], Pedidos[Envio], DAY))
```

### Resultado

Pedido 4: 3; pedido 5: BLANK.

## Para recordar

DATEDIFF cuenta límites de la unidad indicada, no siempre duración exacta.

## Nota

Nueva columna. TODAY() depende del día de evaluación y de la actualización cuando se usa en columnas.

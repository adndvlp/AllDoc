---
titulo: Condiciones encadenadas
orden: 30
busqueda:
  - else if
  - varios niveles
  - segmentación
plantilla: curso
---

## Explicación

Puedes colocar otro `if` en el `else` para evaluar varias categorías.

## Ejemplo [1] · Clasificar pedidos por importe

```powerquery
Table.AddColumn(Pedidos, "segmento", each if [importe] >= 200 then "Alto" else if [importe] >= 100 then "Medio" else "Bajo", type text)
```

Las condiciones se evalúan de mayor a menor umbral.

### Resultado

Alto: 102,107; Medio: 101,104,105; Bajo: 103,106.

## Para recordar

La primera condición verdadera determina el resultado.

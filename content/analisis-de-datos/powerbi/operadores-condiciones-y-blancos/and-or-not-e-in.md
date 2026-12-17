---
titulo: AND, OR, NOT e IN
orden: 20
busqueda:
  - and
  - or
  - not
  - in
  - operadores DAX
plantilla: curso
---

## Explicación

`&&` combina condiciones, `OR` o el operador de disyunción de dos barras verticales permiten alternativas, `NOT` niega y `IN` compara contra un conjunto.

## Ejemplo [1] · Marcar pedidos grandes completados

```dax
Grande completado = Pedidos[Cantidad] >= 2 && Pedidos[Estado] = "completed"
```

### Resultado

TRUE para pedidos 2, 3 y 6; FALSE para el resto.

## Para recordar

Usa paréntesis para hacer explícita la precedencia.

## Nota

Nueva columna.

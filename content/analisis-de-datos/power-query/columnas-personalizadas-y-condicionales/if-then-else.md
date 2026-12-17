---
titulo: if then else
orden: 20
busqueda:
  - columna condicional
  - IF
  - CASE WHEN
plantilla: curso
---

## Explicación

Una expresión condicional elige un resultado según una condición lógica.

## Ejemplo [1] · Marcar pedidos completados

```powerquery
Table.AddColumn(Pedidos, "valido", each if [estado] = "completado" then 1 else 0, Int64.Type)
```

El resultado es un indicador numérico.

### Resultado

Ids 101,102,104,105,107 reciben 1; 103 y 106 reciben 0.

## Para recordar

En M todo if requiere then y else.

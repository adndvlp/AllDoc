---
titulo: COUNT, COUNTA y COUNTROWS
orden: 40
busqueda:
  - count
  - counta
  - countrows
plantilla: curso
---

## Explicación

COUNT cuenta valores no blancos de tipos admitidos; COUNTA cuenta valores no blancos incluyendo booleanos; COUNTROWS cuenta filas de una tabla.

## Ejemplo [1] · Contar pedidos enviados

```dax
Enviados = COUNT(Pedidos[Envio])
Filas pedidos = COUNTROWS(Pedidos)
```

### Resultado

7 fechas no blancas; 8 filas.

## Para recordar

Para contar pedidos usa COUNTROWS; para un campo nullable comprueba blancos.

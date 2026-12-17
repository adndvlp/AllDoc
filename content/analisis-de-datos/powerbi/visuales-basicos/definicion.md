---
titulo: Visuales básicos
orden: 10
busqueda:
  - bar
  - column
  - line
  - pie
  - donut
  - area
plantilla: curso
---

## Explicación

Un gráfico de barras permite comparar cantidades. Cada barra representa una categoría y su longitud muestra cuánto se vendió.

## Ejemplo [1] · Comparar categorías

1. Abre el modelo del laboratorio. Productos y Pedidos se relacionan por ProductoID, el número que identifica cada producto.
2. Elige un gráfico de barras agrupadas. Arrastra Categoria de Productos al eje Y para ver un nombre por fila.
3. Arrastra la medida Ventas al eje X. Para cada pedido completado (completed) multiplica Cantidad por Precio y suma los importes de cada categoría.
4. Ordena de mayor a menor por Ventas. La barra de Tecnologia supera a Muebles por 200. El pedido cancelado de 50 queda fuera.

```grafica
tipo: barras
titulo: Importe de los pedidos completados por categoría
valores:
  - - Tecnologia
    - 650
  - - Muebles
    - 450
```

### Resultado

Tecnologia 650 primero; Muebles 450 segundo.

## Para recordar

Si las barras parten de cero y usan la misma escala, la más larga indica el total mayor.

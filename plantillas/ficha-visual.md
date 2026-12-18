---
titulo: Comparar dos cantidades
orden: 20
busqueda: [comparar, barras, unidades]
ensena: comparar-cantidades
terminos: [comparar cantidades, diferencia]
referencia: https://dle.rae.es/diferencia
---

## Qué aprenderás

A identificar qué producto se vendió más y por cuántas unidades.

## Para qué sirve

Una tienda quiere saber qué producto pedir primero. Para decidirlo compara cuántas unidades vendió de cada uno.

## Idea intuitiva

Comparar dos cantidades es averiguar cuál es mayor y cuánto le falta a la otra para igualarla.

```grafica
tipo: barras
titulo: Canicas de dos amigos
valores:
  - [Ana, 5]
  - [Luis, 2]
```

La barra de Ana es más larga porque tiene más canicas. A Luis le faltan 3 para igualarla.

## Definición precisa

La diferencia entre dos cantidades es el resultado de restar la menor de la mayor.

## Ejemplo · Ventas de una papelería

La hoja muestra una fila por producto. La columna B indica cuántas unidades se vendieron de cada uno. Busca las dos cantidades resaltadas. ¿Se vendieron más lápices o más cuadernos?

```hoja
pestana: Ventas
datos:
  - [Producto, Unidades]
  - [Lápices, 6]
  - [Cuadernos, 4]
mostrar: A1:B3
seleccionar: B2:B3
descripcion: La celda B2 contiene 6 lápices y B3 contiene 4 cuadernos.
```

Cada barra representa una de las dos cantidades. La más larga corresponde al producto que más se vendió.

```grafica
tipo: barras
titulo: Unidades vendidas
valores:
  - [Lápices, 6]
  - [Cuadernos, 4]
```

### Resultado

Se vendieron dos lápices más que cuadernos. La diferencia es 6 − 4 = 2.

## Comprueba

Si se venden 9 gomas y 5 reglas, ¿qué barra sería más larga y por cuántas unidades?

### Respuesta

La de gomas, por 4 unidades, porque 9 − 5 = 4.

## Error frecuente

Restar en el orden contrario: 4 − 6 da un número negativo. Resta siempre la cantidad menor de la mayor para saber por cuántas unidades se diferencian.

## Para recordar

Compara las barras para saber qué cantidad es mayor. Resta la menor de la mayor para saber cuánto se diferencian.

## Ejercicio

Si vendes dos cuadernos más, ¿cómo cambiarían las barras?

### Solución

La barra de cuadernos llegaría a 6 y mediría lo mismo que la de lápices. La diferencia sería 6 − 6 = 0.

---
titulo: Comparar dos cantidades
orden: 20
busqueda: [comparar, barras, unidades]
---

## Qué aprenderás

A identificar qué producto se vendió más y por cuántas unidades.

## Explicación

Cada fila de la hoja muestra un producto. La columna B indica cuántas unidades se vendieron de cada uno.

## Ejemplo · Ventas de una papelería

Busca las dos cantidades resaltadas. ¿Se vendieron más lápices o más cuadernos?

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

Se vendieron dos lápices más que cuadernos. Para saber la diferencia, resta 4 de 6.

## Para recordar

Compara las barras para saber qué cantidad es mayor. Resta la menor de la mayor para saber cuánto se diferencian.

## Ejercicio

Si vendes dos cuadernos más, ¿cómo cambiarían las barras?

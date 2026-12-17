---
titulo: Gráficos básicos
orden: 10
busqueda:
  - chart
  - marcas
  - elegir gráfico
plantilla: curso
---

## Explicación

Para comparar las ventas de dos regiones, dibuja una barra por región. La longitud de cada barra representa la suma de sus ventas.

## Ejemplo [1] · Comparar regiones

Abre ventas.csv en Tableau y crea una hoja. Arrastra Region a Rows (filas) y Ventas a Columns (columnas). Comprueba que aparezca SUM(Ventas), que suma los importes de cada región. En Marks (marcas) elige Bar (barra). Deja las ocho filas sin filtrar, incluida la venta cancelada de 50. La barra del Sur es más larga porque suma 350 más que la del Norte.

```grafica
tipo: barras
titulo: Ventas por región sin filtrar por estado
valores:
  - - Norte
    - 700
  - - Sur
    - 1050
```

### Resultado

Dos barras 700 y 1050.

## Para recordar

Revisa qué filas se suman. Un filtro puede cambiar la comparación.

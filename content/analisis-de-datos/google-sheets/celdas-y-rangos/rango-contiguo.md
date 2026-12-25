---
monta: hoja-de-calculo/rango
titulo: Rango contiguo
orden: 20
referencia: https://developers.google.com/workspace/sheets/api/guides/concepts?hl=es-419
busqueda: [Rango contiguo, leer los dos primeros importes, rango, dos puntos, varias celdas]
---

## Definición precisa

Un rango de celdas es un rectángulo de celdas vecinas de una hoja; por eso se llama contiguo. Se escribe con la celda de la esquina superior izquierda, dos puntos y la de la esquina inferior derecha. En Google Sheets el final puede quedar abierto: A2:A va de A2 a la última fila de la columna A, incluidas las celdas vacías.

## Ejemplo [1] · Leer los dos primeros importes

Los importes de los dos primeros pedidos están en J2 y J3 de Ventas: el rango J2:J3. Para verlos en Practica, A1 y A2 deben estar vacías:

1. Haz clic en A1.
2. Escribe esta fórmula y pulsa Entrar:

```excel probar
=ARRAYFORMULA(Ventas!J2:J3)
```

3. Vuelve a hacer clic en A1.

`ARRAYFORMULA` es una orden de Google Sheets y se escribe tal cual, en inglés. Entre los paréntesis va el rango que debe leer entero. Se estudia más adelante (en «Arrays y expansión»); aquí fíjate en los dos puntos.

### Resultado

```text
200
300
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=ARRAYFORMULA(Ventas!J2:J3)'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['200', '']
    - ['300', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B3
  seleccionar: A1
descripcion: Google Sheets en la hoja Practica después de pulsar Entrar y volver a A1. A1 muestra 200 y A2, 300. La barra de fórmulas muestra =ARRAYFORMULA(Ventas!J2:J3).
```

Una fórmula en A1 llenó dos celdas, tantas como tiene el rango: 200 es el importe de J2 y 300, el de J3.

---
titulo: Formato de número
ensena: formato-de-numero
terminos: [formato de número, formatos de número]
referencia: https://support.microsoft.com/es-es/office/formatos-de-n%C3%BAmero-disponibles-en-excel-0afe8f52-97db-41f1-b972-4b46e9f1e8d2
busqueda: [formato de número, moneda, decimales, valor real]
---

## Qué aprenderás

A cambiar cómo se ve un número sin cambiar el número.

## Para qué sirve

En una lista de precios, 100 no dice si son pesos ni cuántos centavos. Quieres que se lea $100.00, pero que la hoja siga calculando con 100.

## Idea intuitiva

Una celda guarda un valor, y el formato de número decide cómo se muestra. Es como escribir una cantidad con o sin el signo de pesos: la cantidad es la misma.

```datos
tablas:
  - nombre: valor guardado
    columnas: [precio]
    filas: [[100], [300], [50]]
  - nombre: cómo se ve
    columnas: [precio]
    filas: [[$100.00], [$300.00], [$50.00]]
operacion: aplicar el formato Moneda
descripcion: Los precios guardados son 100, 300 y 50. Con el formato Moneda se ven como $100.00, $300.00 y $50.00. El valor guardado no cambia.
```

## Definición precisa

Según la ayuda de Excel, aplicar un formato de número solo cambia la forma en que se muestra el número: no afecta al valor que se usa para calcular. Por ejemplo, el formato Moneda muestra el símbolo de moneda de tu computadora y los decimales que elijas.

## Ejemplo [1] · Mostrar moneda

En la hoja Catálogo, aplicas el formato Moneda a los precios, B2:B4.

```hoja
datos:
  - [Producto, Precio]
  - [Teclado, $100.00]
  - [Monitor, $300.00]
  - [Cable, $50.00]
pestana: Catálogo
mostrar: A1:B4
seleccionar: B2:B4
descripcion: La hoja Catálogo con los precios marcados. Ahora se ven como $100.00, $300.00 y $50.00.
```

### Resultado

Se ven $100.00, $300.00 y $50.00, pero la hoja sigue guardando 100, 300 y 50.

## Comprueba

Una celda guarda 2.5 y su formato no muestra decimales, así que se ve 3. ¿Qué valor usa la hoja para calcular?

### Respuesta

2.5. El formato solo cambia lo que ves.

## Error frecuente

Si dos celdas guardan 0.4 y se muestran sin decimales, ambas parecen contener cero. Su suma es 0.8 y aparece como 1. Para entender de dónde sale ese 1, vuelve a mostrar un decimal. Más adelante usarás una fórmula para cambiar también la cantidad que entra en el cálculo.

## Para recordar

El formato cambia la apariencia; lo guardado sigue igual.

Lo que se ve puede tener menos decimales que lo que se guarda.

## Ejercicio

En la hoja Pedidos, el precio 300 del pedido 102 tiene formato Moneda. ¿Cómo se ve? ¿Qué número guarda?

```hoja
datos:
  - [Pedido, Cantidad, Precio]
  - [101, 2, $100.00]
  - [102, 1, $300.00]
pestana: Pedidos
mostrar: A1:C3
seleccionar: C3
descripcion: La hoja Pedidos con el precio del pedido 102 marcado. Se ve como $300.00.
```

### Solución

Se ve $300.00 y guarda 300. El símbolo, y si los decimales llevan punto o coma, dependen de la configuración de tu computadora.

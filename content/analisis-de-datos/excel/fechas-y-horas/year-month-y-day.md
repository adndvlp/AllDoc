---
titulo: YEAR, MONTH y DAY
orden: 30
busqueda: [AÑO, MES, DIA]
ensena: componentes-fecha
terminos: [YEAR, AÑO, MONTH, MES, DAY, DIA]
referencia: https://support.microsoft.com/es-es/excel/functions/year-function
---

## Qué aprenderás

A obtener por separado el año, el mes y el día de una fecha.

## Para qué sirve

Tienes el día completo del pedido y quieres una columna con el mes para agrupar los pedidos de enero.

## Idea intuitiva

Piensa en una fecha estampada en un sobre. Puedes leer solo el año, el mes o el día sin cambiar el sello.

```datos
tablas:
  - nombre: fecha del pedido 101
    columnas: [parte, lectura]
    filas: [[año, '2026'], [mes, '1'], [día, '5']]
    resaltar: {filas: [2]}
descripcion: El 5 de enero de 2026 da 2026 como año, 1 como mes resaltado y 5 como día.
```

## Definición precisa

YEAR (AÑO) extrae el año. MONTH (MES) devuelve el número del mes, de 1 a 12. DAY (DIA) devuelve el día dentro del mes. Las tres funciones reciben la fecha completa como único argumento.

## Ejemplo [1] · Leer la fecha de una venta

1. En Sales, B2 contiene la fecha del pedido 101, el 5 de enero de 2026.

2. Escribe una fórmula por celda en A761, A762 y A763 de Scratch. Usa la misma referencia para las tres. Pulsa Entrar después de cada fórmula y vuelve a A763.

```excel probar
=YEAR(Sales!B2)
=MONTH(Sales!B2)
=DAY(Sales!B2)
```

### Resultado

```text
2026
1
5
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=DAY(Sales!B2)'
  pestanas:
    - Sales
    - SalesCopy
    - Customers
    - Products
    - Targets
    - Leads
    - Scratch
    - Jan
    - Feb
hoja:
  datos:
    - ['2026', '']
    - ['1', '']
    - ['5', '']
  desde: A761
  pestana: Scratch
  mostrar: A761:B763
  seleccionar: A763
descripcion: En Scratch, tras pulsar Entrar, A761 muestra 2026, A762 muestra 1 y A763 muestra 5. Con A763 seleccionada, la barra de fórmulas muestra =DAY(Sales!B2).
```

El año es 2026, enero es el mes 1 y el día es 5. Se obtienen números separados que puedes comparar. La práctica usa A1, A11 y A21.

## Comprueba

Si se muestra el nombre enero en vez del número en B2, sin cambiar el valor de la fecha, ¿qué devuelve MONTH?

### Respuesta

Sigue dando 1. La función lee el mes de la fecha guardada aunque cambie el formato.

## Error frecuente

`=YEAR(2026)` da 1905 en este libro. La función interpreta 2026 como un número de serie. Pasa una fecha completa, por ejemplo la de B2.

## Para recordar

Usa la fecha como entrada y elige una función para cada parte que necesitas.

## Ejercicio

En B5 de Sales hay una venta del 2 de febrero de 2026. Extrae el mes y el día. ¿Por qué coinciden?

### Solución

`=MONTH(Sales!B5)` y `=DAY(Sales!B5)` devuelven 2. Febrero es el segundo mes y la compra ocurrió el día 2.

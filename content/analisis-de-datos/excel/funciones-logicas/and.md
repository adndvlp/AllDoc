---
titulo: AND
orden: 30
busqueda: [Y, todas condiciones]
ensena: funcion-and
terminos: [AND, función Y]
referencia: https://support.microsoft.com/es-es/excel/functions/and-function
---

## Qué aprenderás

A averiguar si se cumplen todas las condiciones a la vez.

## Para qué sirve

Para conceder un cupón exiges un pedido completado y un importe mínimo de 200. Un importe alto por sí solo no basta.

## Idea intuitiva

Piensa en una lista de requisitos. Para aprobar el pedido debes poder marcar todas las casillas.

```datos
tablas:
  - nombre: cupón
    columnas: [completo, ≥ 200, cupón]
    filas: [[sí, sí, sí], [sí, no, no], [no, sí, no], [no, no, no]]
    resaltar: {filas: [1]}
descripcion: Solo la primera fila, resaltada, reúne los dos requisitos. Las otras tres dejan al menos uno sin cumplir.
```

## Definición precisa

La función AND, llamada Y en español, devuelve TRUE si todas las pruebas son verdaderas. Una sola prueba falsa hace que devuelva FALSE.

## Ejemplo [1] · Comprobar dos requisitos

```datos
tablas:
  - nombre: pedidos de Sales
    fuente: excel-ventas@1/Sales
    columnas: [order_id, status, amount]
    filas: [['101', completed, '200'], ['102', completed, '300'], ['103', cancelled, '600'], ['104', completed, '300']]
descripcion: El número de pedido (order_id), su estado (status) y su importe (amount) están en las columnas A, G e I. El 101 está completado y vale 200. El 103 está cancelado y vale 600.
```

1. En Sales, mira el estado (status) en G y el importe (amount) en I. Comprueba que G2 contiene `completed`, que significa «completado», e I2 contiene 200.

2. En Scratch escribe en A221 las dos comparaciones dentro de AND, separadas por una coma. Pulsa Entrar y selecciona otra vez A221.

```excel probar
=AND(Sales!G2="completed",Sales!I2>=200)
```

### Resultado

```text
TRUE
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=AND(Sales!G2="completed",Sales!I2>=200)'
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
    - ['TRUE', '']
    - ['', '']
  desde: A221
  pestana: Scratch
  mostrar: A221:B222
  seleccionar: A221
descripcion: En Scratch, tras pulsar Entrar, A221 muestra TRUE. Con A221 seleccionada, la barra de fórmulas muestra =AND(Sales!G2="completed",Sales!I2>=200).
```

La primera comparación reconoce el estado y la segunda admite el importe exacto de 200. Ambas dan TRUE.

## Comprueba

El pedido 103 vale 600 y está cancelado. ¿Qué daría la misma fórmula con G4 e I4?

### Respuesta

FALSE. El importe alcanza el mínimo, pero el estado es `cancelled`, que significa «cancelado».

## Error frecuente

Escribir `Sales!I2>200` en la segunda prueba excluye el pedido de 200. Para contar también el límite usa >=.

## Para recordar

Busca primero una condición que falle. Con una sola ya sabes qué responderá AND.

## Ejercicio

El pedido 104 lleva tres unidades en E5 y cuesta 300 en I5. Se exigen al menos tres unidades y un importe máximo de 300. ¿Cómo compruebas ambas cosas con la fila 5?

### Solución

`=AND(Sales!E5>=3,Sales!I5<=300)` da TRUE. Tiene tres unidades y cuesta 300, justo los dos límites permitidos.

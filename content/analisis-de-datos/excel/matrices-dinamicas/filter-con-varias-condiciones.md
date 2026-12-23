---
titulo: FILTER con varias condiciones
orden: 50
busqueda: [filter and or, condiciones múltiples]
ensena: condiciones-filter
terminos: [FILTER con varias condiciones, combinación de condiciones, máscara booleana]
referencia: https://support.microsoft.com/es-es/excel/functions/filter-function
---

## Qué aprenderás

A elegir los pedidos que cumplen dos requisitos a la vez o al menos uno de ellos.

## Para qué sirve

Hay un pedido de 600 que se canceló. Para preparar las entregas gratuitas quieres incluir únicamente las ventas ya completadas de 300 o más.

## Idea intuitiva

Imagina dos casillas junto a cada pedido. Marca una al terminar la compra y la otra al llegar a 300. Para obtener el envío gratuito hacen falta las dos marcas.

```datos
tablas:
  - nombre: Sales
    fuente: excel-ventas@1/Sales
    columnas: [order_id, status, amount]
    filas: [['101', completed, '200'], ['102', completed, '300'], ['103', cancelled, '600'], ['104', completed, '300'], ['105', completed, '100'], ['106', completed, '200'], ['107', pending, '300'], ['108', completed, '100']]
    resaltar: {filas: [2, 4]}
descripcion: Cada fila relaciona pedido (order_id), estado (status) e importe (amount). Los pedidos 102 y 104, resaltados, están completed (completados) con 300. El 103 está cancelled (cancelado) y el 107 está pending (pendiente).
```

## Definición precisa

En una cuenta, TRUE vale 1 y FALSE vale 0. Al multiplicar dos pruebas se obtiene 1 solo si las dos aciertan. Al sumarlas se obtiene 1 o 2 si acierta al menos una. FILTER conserva las filas cuya cuenta no es cero. Esa lista de resultados, uno por fila, se llama máscara booleana porque indica qué filas quedan a la vista.

## Ejemplo [1] · Extraer ventas completadas de al menos 300

1. En Sales, la tabla tSales guarda el pedido, el estado y el importe. La comparación `tSales[status]="completed"` comprueba la compra y `tSales[amount]>=300` admite también el límite de 300.

2. En A1171 de Scratch escribe FILTER con la referencia estructurada del pedido. Entre paréntesis coloca cada prueba. Usa `*` entre ellas y deja `"Sin pedidos"` como aviso si ninguna fila pasa.

3. Deja espacio debajo de la fórmula para el derrame. Pulsa Entrar y selecciona A1171.

```excel probar
=FILTER(tSales[order_id],(tSales[status]="completed")*(tSales[amount]>=300),"Sin pedidos")
```

### Resultado

```text
102
104
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=FILTER(tSales[order_id],(tSales[status]="completed")*(tSales[amount]>=300),"Sin pedidos")'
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
    - ['102', '']
    - ['104', '']
  desde: A1171
  pestana: Scratch
  mostrar: A1171:B1172
  seleccionar: A1171
descripcion: En Scratch, tras pulsar Entrar, A1171 muestra 102 y A1172 muestra 104. Con A1171 seleccionada, la barra de fórmulas muestra =FILTER(tSales[order_id],(tSales[status]="completed")*(tSales[amount]>=300),"Sin pedidos").
```

En el 102 y el 104 aciertan las dos pruebas y 1 por 1 da 1. El 103 llega al importe, pero está cancelado, y 0 por 1 da 0. Con el 107 pasa lo mismo porque está pendiente. Los demás están completados y se quedan por debajo de 300, así que 1 por 0 da 0.

## Comprueba

Si sustituyes `>=300` por `>300`, ¿qué quedará en la lista?

### Respuesta

Se mostrará Sin pedidos. Se pierden los dos pedidos de 300 y el único que supera 300 está cancelado.

## Error frecuente

Al cambiar `*` por `+` se admiten los ocho números. Los pedidos completados pasan por su estado y los otros dos por su importe. Recupera `*` para exigir los dos aciertos.

## Para recordar

El producto exige todas las marcas. La suma se conforma con una.

## Ejercicio

Para revisar incidencias, busca los pedidos cancelados o pendientes, sea cual sea su importe. ¿Cómo combinas las pruebas?

### Solución

`=FILTER(tSales[order_id],(tSales[status]="cancelled")+(tSales[status]="pending"),"Sin pedidos")` devuelve 103 y 107. Cada uno acierta en una de las dos pruebas y su suma da 1. En los pedidos completados la suma da 0.

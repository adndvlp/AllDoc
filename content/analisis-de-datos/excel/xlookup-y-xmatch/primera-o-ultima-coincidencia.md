---
titulo: Primera o última coincidencia
orden: 40
busqueda: [search_mode, último pedido]
ensena: sentido-busqueda
terminos: [sentido de búsqueda, última coincidencia]
referencia: https://support.microsoft.com/es-es/excel/functions/xlookup-function
---

## Qué aprenderás

A elegir qué pedido leer cuando un cliente aparece varias veces.

## Para qué sirve

El cliente C1 tiene varios pedidos. La primera búsqueda devuelve el 101. Quieres conocer el que aparece más abajo en la lista.

## Idea intuitiva

Pasa el dedo desde el final hasta encontrar al cliente. Si empiezas arriba y te detienes al verlo, podrías acabar en otra fila.

```datos
tablas:
  - nombre: Sales
    fuente: excel-ventas@1/Sales
    columnas: [order_id, customer_id]
    filas: [['101', C1], ['102', C2], ['103', C1], ['104', C3], ['105', C2], ['106', C1], ['107', C4], ['108', C3]]
    resaltar: {filas: [1, 3, 6]}
descripcion: En la tabla Sales la columna order_id guarda el número de pedido y customer_id identifica al cliente. Se resaltan los pedidos 101, 103 y 106 de C1. El último de esos tres en la lista es 106.
```

## Definición precisa

En XLOOKUP el quinto argumento indica el tipo de coincidencia. El 0 exige igualdad. El sexto establece el sentido de búsqueda. El valor 1 empieza por arriba y -1 empieza por abajo en una columna.

## Ejemplo [1] · Recuperar la última fila de un cliente

1. En Sales, la referencia estructurada `tSales[customer_id]` señala los clientes. Pide la columna de pedidos order_id como resultado.

2. En A1031 de Scratch busca C1 y, tras las dos columnas, coloca `""` para devolver texto vacío si falta, 0 para la igualdad y -1 para empezar por el final. Pulsa Entrar y selecciona A1031.

```excel probar
=XLOOKUP("C1",tSales[customer_id],tSales[order_id],"",0,-1)
```

### Resultado

```text
106
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=XLOOKUP("C1",tSales[customer_id],tSales[order_id],"",0,-1)'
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
    - ['106', '']
    - ['', '']
  desde: A1031
  pestana: Scratch
  mostrar: A1031:B1032
  seleccionar: A1031
descripcion: En Scratch, tras pulsar Entrar, A1031 muestra 106. Con A1031 seleccionada, la barra de fórmulas muestra =XLOOKUP("C1",tSales[customer_id],tSales[order_id],"",0,-1).
```

Desde el final pasas por 108 y 107. El 106 es el primer pedido de C1 que encuentras en esa dirección.

## Comprueba

¿Qué pedido obtienes si sustituyes el último argumento por 1?

### Respuesta

Obtienes el pedido 101. Es la primera coincidencia empezando desde la parte superior de la lista.

## Error frecuente

La última fila de un cliente puede contener un pedido antiguo. Si mueves el pedido 101 al final, al buscar desde abajo obtendrás 101. Comprueba el orden por fecha antes de usar el resultado como el más reciente.

## Para recordar

Recorrer desde abajo elige una posición. La fecha depende de cómo ordenaste los pedidos.

## Ejercicio

Localiza la última fila del cliente C2. ¿Qué cambiarías para ver en cambio la primera?

### Solución

`=XLOOKUP("C2",tSales[customer_id],tSales[order_id],"",0,-1)` da 105. Con 1 en el último lugar se obtiene 102 porque la lista empieza por ese pedido de C2.

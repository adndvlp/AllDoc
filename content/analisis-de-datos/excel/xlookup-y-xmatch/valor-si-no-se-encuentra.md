---
titulo: Valor si no se encuentra
orden: 30
busqueda: [if_not_found, faltantes]
ensena: aviso-busqueda
terminos: [valor si no se encuentra, aviso de búsqueda]
referencia: https://support.microsoft.com/es-es/excel/functions/xlookup-function
---

## Qué aprenderás

A mostrar un aviso en vez de un precio cuando falta un código.

## Para qué sirve

Un pedido incluye P9, pero el catálogo solo tiene tres productos. El cliente podría interpretar un precio de cero como un regalo.

## Idea intuitiva

Piensa en un mostrador de información. Si el producto figura en la lista, anotas su precio. Si falta, escribes un aviso claro.

```datos
tablas:
  - nombre: Products
    fuente: excel-ventas@1/Products
    columnas: [product_id, price]
    filas: [[P1, '100'], [P2, '300'], [P3, '50']]
descripcion: El catálogo de Products contiene P1, P2 y P3 en product_id, con precios 100, 300 y 50 en price. P9 está ausente.
```

## Definición precisa

El cuarto argumento de XLOOKUP indica qué devolver si no hay coincidencia. Si se omite y la clave no aparece, se obtiene `#N/A`, que significa dato no disponible.

## Ejemplo [1] · Informar de un producto ausente

1. En la hoja Products identifica la tabla tProducts. La referencia estructurada de códigos usa product_id y la de precios usa price.

2. En A1021 de Scratch escribe el código `"P9"` entre comillas, los dos rangos y el aviso `"No existe"` también entre comillas. Pulsa Entrar y selecciona A1021.

```excel probar
=XLOOKUP("P9",tProducts[product_id],tProducts[price],"No existe")
```

### Resultado

```text
No existe
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=XLOOKUP("P9",tProducts[product_id],tProducts[price],"No existe")'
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
    - [No existe, '']
    - ['', '']
  desde: A1021
  pestana: Scratch
  mostrar: A1021:B1022
  seleccionar: A1021
descripcion: En Scratch, tras pulsar Entrar, A1021 muestra No existe. Con A1021 seleccionada, la barra de fórmulas muestra =XLOOKUP("P9",tProducts[product_id],tProducts[price],"No existe").
```

La columna de códigos termina en P3 y ninguna entrada coincide con P9. XLOOKUP devuelve el texto elegido, No existe.

## Comprueba

Si P9 se agrega con un precio de cero, ¿seguirás viendo el aviso?

### Respuesta

Se verá 0. La clave ya existe y cero es el precio registrado.

## Error frecuente

`=XLOOKUP("P9",tProducts[product_id],tProducts[price],0)` devuelve 0. El resultado parece un precio gratuito. Pon un aviso que se distinga de una cantidad.

## Para recordar

Reserva las cantidades para precios registrados y el mensaje para una clave que falta.

## Ejercicio

Busca el precio de P3 y deja el mismo aviso si falta. ¿Qué respuesta recibes?

### Solución

`=XLOOKUP("P3",tProducts[product_id],tProducts[price],"No existe")` devuelve 50 porque la clave está presente.

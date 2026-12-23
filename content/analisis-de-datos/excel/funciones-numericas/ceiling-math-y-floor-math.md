---
titulo: CEILING.MATH y FLOOR.MATH
orden: 50
busqueda: [techo, piso, múltiplos]
ensena: ajuste-a-multiplos
terminos: [CEILING.MATH, FLOOR.MATH, MULTIPLO.SUPERIOR.MAT, MULTIPLO.INFERIOR.MAT, múltiplo, múltiplos]
referencia: https://support.microsoft.com/es-es/excel/functions/ceiling-math-function
---

## Qué aprenderás

A ajustar una cantidad al siguiente paquete permitido o al anterior.

## Para qué sirve

Necesitas doce etiquetas y la tienda solo vende paquetes de cinco. ¿Cuántas etiquetas tendrás que comprar? ¿Cuántas podrías comprar sin sobrepasar doce?

## Idea intuitiva

Cuenta de cinco en cinco. La cantidad 12 queda entre dos opciones de compra.

```datos
tablas:
  - nombre: paquetes de cinco
    columnas: [paquetes, etiquetas, ¿alcanzan?]
    filas: [['1', '5', no], ['2', '10', no], ['3', '15', sí]]
    resaltar: {filas: [3]}
descripcion: La primera opción que alcanza para doce es la fila resaltada con tres paquetes y quince etiquetas. Dos paquetes dan diez.
```

## Definición precisa

Un múltiplo de 5 se obtiene multiplicando 5 por un entero. Con los ajustes habituales, CEILING.MATH (MULTIPLO.SUPERIOR.MAT) da el menor múltiplo que alcanza o supera la cantidad y FLOOR.MATH (MULTIPLO.INFERIOR.MAT) el mayor que no la supera. Aquí usamos cantidades positivas y un segundo argumento que indica el tamaño del paquete.

## Ejemplo [1] · Pedir paquetes completos

1. En Scratch escribe las fórmulas en A651 y A652, una en cada celda. Primero indica las doce etiquetas que buscas y después las cinco que trae cada paquete.

2. Pulsa Entrar después de cada fórmula y selecciona A652.

```excel probar
=CEILING.MATH(12,5)
=FLOOR.MATH(12,5)
```

### Resultado

```text
15
10
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=FLOOR.MATH(12,5)'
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
    - ['15', '']
    - ['10', '']
  desde: A651
  pestana: Scratch
  mostrar: A651:B652
  seleccionar: A652
descripcion: En Scratch, tras pulsar Entrar, A651 muestra 15 y A652 muestra 10. Con A652 seleccionada, la barra de fórmulas muestra =FLOOR.MATH(12,5).
```

La opción superior da 15 etiquetas, tres más de las que necesitas. La inferior da 10 y faltarían dos. En la práctica se muestran en A1 y A11.

## Comprueba

Con un pedido exacto de diez etiquetas, ¿se compraría algo de más usando la primera fórmula?

### Respuesta

No. Diez ya es múltiplo de cinco y ambas fórmulas devuelven 10.

## Error frecuente

Interpretar el 15 como número de paquetes haría que compraras 75 etiquetas. La respuesta viene en etiquetas. Divide 15 entre 5 para conocer los tres paquetes.

## Para recordar

Usa la misma unidad para la necesidad, el tamaño del paquete y el resultado.

## Ejercicio

Ahora necesitas 23 botellas y cada paquete trae cuatro. ¿Qué cantidades quedan a ambos lados y cuál elegirías para cubrir el pedido?

### Solución

`=CEILING.MATH(23,4)` da 24 y `=FLOOR.MATH(23,4)` da 20. Elegiría 24 botellas porque seis paquetes alcanzan y cinco se quedan cortos.

---
titulo: IFERROR
orden: 40
busqueda: [SI.ERROR, controlar error]
ensena: funcion-iferror
terminos: [IFERROR, SI.ERROR]
referencia: https://support.microsoft.com/es-es/excel/functions/iferror-function
---

## Qué aprenderás

A mostrar una respuesta alternativa si falla un cálculo.

## Para qué sirve

Has gastado 100 en un envío y aún no se ha registrado ninguna unidad. ¿Cómo indicar que falta saber entre cuántas unidades repartir el gasto?

## Idea intuitiva

Intenta repartir 100 entre varias cajas. Con cuatro cajas asignas 25 a cada una. Sin cajas, el reparto no está definido.

```datos
tablas:
  - nombre: coste por caja
    columnas: [gasto, cajas, resultado]
    filas: [['100', '4', '25'], ['100', '0', Sin base]]
    resaltar: {filas: [2]}
descripcion: 'Cuatro cajas reciben 25 cada una. En la fila resaltada el divisor cero causaría #DIV/0! y aparece Sin base.'
```

## Definición precisa

IFERROR (SI.ERROR) calcula su primer argumento. Si obtiene un error, devuelve el segundo argumento. Si el cálculo funciona, conserva ese resultado, incluso cuando es cero.

## Ejemplo [1] · Explicar por qué falta un coste por unidad

1. En Scratch selecciona A331. El aviso «Sin base» indica que falta el número de cajas entre las que vas a repartir. Escribe la división `100/0` como primer argumento y el aviso entre comillas como segundo.

2. Pulsa Entrar y vuelve a seleccionar A331 para comparar la fórmula y el mensaje.

```excel probar
=IFERROR(100/0,"Sin base")
```

### Resultado

```text
Sin base
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=IFERROR(100/0,"Sin base")'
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
    - [Sin base, '']
    - ['', '']
  desde: A331
  pestana: Scratch
  mostrar: A331:B332
  seleccionar: A331
descripcion: En Scratch, tras pulsar Entrar, A331 muestra Sin base. Con A331 seleccionada, la barra de fórmulas muestra =IFERROR(100/0,"Sin base").
```

La división entre cero produce el error `#DIV/0!`. IFERROR lo sustituye por Sin base, sin inventar un coste por unidad.

## Comprueba

¿Recibes el aviso al cambiar la división por `0/4`?

### Respuesta

No. Repartir un gasto de cero entre cuatro cajas da 0 y la función conserva ese resultado.

## Error frecuente

`=IFERROR(1+"x","Sin base")` también muestra Sin base. En este caso se intentó sumar una letra. Prueba primero el cálculo solo para corregir la entrada equivocada.

## Para recordar

Usa el aviso después de identificar el motivo del fallo. El mismo texto puede esconder errores diferentes.

## Ejercicio

Reparte 72 entre seis cajas. Si el cálculo falla, muestra «Sin base». ¿Qué escribes y qué ves?

### Solución

`=IFERROR(72/6,"Sin base")` devuelve 12. Seis por doce da 72 y no se necesita el aviso.

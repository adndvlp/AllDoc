---
titulo: Valores vacíos e imputación
orden: 60
busqueda: [missing values, NA, rellenar]
ensena: imputacion
terminos: [imputar, imputación]
referencia: https://csrc.nist.gov/glossary/term/imputation
---

## Qué aprenderás

A decidir qué hacer con un dato que falta y a dejar claro que no lo tenías.

## Para qué sirve

En Customers falta el país de Leo. En un informe por país, esa casilla en blanco puede parecer un descuido tuyo. Quieres que se lea que el dato no se conoce.

## Idea intuitiva

En un álbum falta un cromo. Puedes escribir «falta» en su hueco. También puedes dibujar cómo crees que era, si al lado pones que es un dibujo tuyo. Lo que no vale es hacerlo pasar por el original.

```datos
tablas:
  - nombre: antes
    columnas: [día, ventas]
    filas: [[lunes, '10'], [martes, ''], [miércoles, '20']]
    resaltar: {filas: [2]}
  - nombre: después
    columnas: [día, ventas, nota]
    filas: [[lunes, '10', ''], [martes, '15', estimado], [miércoles, '20', '']]
    resaltar: {filas: [2]}
operacion: imputar la media de los otros dos días
descripcion: Las ventas de tres días. Antes, el lunes tiene 10, el martes está vacío y el miércoles tiene 20. Después, el martes tiene 15, la media de 10 y 20, y una nota que dice estimado.
```

## Definición precisa

Un valor vacío no es un cero: es un dato que no tienes. **Imputar** es escribir en su lugar un valor estimado, con una regla que puedas explicar, como la media de los demás. Sirve para seguir calculando, siempre que lo anotes. No sirve para afirmar algo de una persona, como su país. En ese caso usa una etiqueta, como Unknown (desconocido).

## Ejemplo [1] · Etiquetar país faltante

1. Abre Customers y comprueba que C5, el país de Leo, está vacía.
2. En A1571 de Scratch escribe la fórmula y pulsa Entrar. IF (SI) compara C5 con `""`, dos comillas sin nada dentro, para saber si está vacía. Si lo está, devuelve el texto Unknown (desconocido). Si no, copia lo que haya en C5.

```excel probar
=IF(Customers!C5="","Unknown",Customers!C5)
```

### Resultado

```text
Unknown
```

```interfaz
app: excel
resaltar: [barra-de-formulas, cuadricula]
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=IF(Customers!C5="","Unknown",Customers!C5)'
  pestanas: [Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch, Jan, Feb]
hoja:
  datos:
    - [Unknown, '']
    - ['', '']
  desde: A1571
  pestana: Scratch
  mostrar: A1571:B1572
  seleccionar: A1571
descripcion: En Scratch, con A1571 seleccionada, la celda muestra Unknown y la barra de fórmulas muestra =IF(Customers!C5="","Unknown",Customers!C5).
```

C5 está vacía, así que sale la etiqueta. No se ha estimado nada: solo se dice que el país no se conoce. El dato original no cambia. Si un día alguien escribe Spain en C5, A1571 mostrará Spain.

## Comprueba

Alguien rellena el país de Leo con Mexico porque es el más frecuente. ¿Cuántos clientes de Mexico cuentas antes y después? ¿Qué tiene de malo?

```datos
tablas:
  - nombre: Customers
    fuente: excel-ventas@1/Customers
    columnas: [name, country]
    filas: [[Ana, Mexico], [Luis, Mexico], [Marta, Spain], [Leo, ''], [Eva, Mexico]]
    resaltar: {filas: [4]}
descripcion: Los cinco clientes. Ana, Luis y Eva son de Mexico y Marta, de Spain. El país de Leo, resaltado, está vacío.
```

### Respuesta

Tres antes y cuatro después. Elegir el más frecuente es una regla, pero aquí afirma algo de Leo que nadie comprobó.

## Error frecuente

Escribir 0 donde falta una cantidad. En las ventas de los tres días, con el martes vacío, AVERAGE da 15, la media de los dos días que conoces. Con un 0 da 10, como si el martes no se hubiera vendido nada.

## Para recordar

Un cero dice «ninguno»; un hueco no dice por qué está vacío.

Quien lea tu hoja debe poder separar lo que mediste de lo que calculaste.

## Ejercicio

Un jugador faltó a una de cuatro partidas. Te piden rellenar sus puntos, B3, con la media de las demás.

```datos
tablas:
  - nombre: puntos en cuatro partidas
    columnas: [celda, puntos]
    filas: [[B2, '8'], [B3, ''], [B4, '6'], [B5, '13']]
    resaltar: {filas: [2]}
descripcion: B2 guarda 8, B4 guarda 6 y B5 guarda 13. B3, resaltada, está vacía.
```

¿Qué valor escribes y cómo evitas que parezca un resultado real?

### Solución

En una celda libre, `=AVERAGE(B2:B5)` ignora la celda vacía y da 9: los tres valores suman 27, y 27 entre 3 es 9. Escribe 9 en B3 y, en C3, algo como «estimado: media de las otras tres». Así nadie creerá que jugó esa partida.

---
titulo: Referencias circulares
orden: 40
busqueda: [circular reference, iterative calculation, cálculo iterativo, la suma da 0]
ensena: referencia-circular
terminos: [referencia circular, referencias circulares]
requiere: [analisis-de-datos/excel/auditoria-y-rendimiento/definicion, analisis-de-datos/excel/auditoria-y-rendimiento/precedentes-y-dependientes, analisis-de-datos/excel/auditoria-y-rendimiento/comprobacion-de-errores]
referencia: https://support.microsoft.com/es-es/Excel/remove-or-allow-a-circular-reference-in-excel
---

## Qué aprenderás

A reconocer una fórmula que se necesita a sí misma y a arreglarla.

## Para qué sirve

Escribes la suma de la factura y Excel abre un aviso que no habías visto nunca. Lo cierras. Donde esperabas 140 hay un 0.

## Idea intuitiva

Buscas una palabra en un diccionario mal hecho:

```datos
tablas:
  - nombre: 'diccionario'
    columnas: ['palabra', 'qué dice']
    filas: [['raudo', 'busca «veloz»'], ['veloz', 'busca «raudo»']]
descripcion: 'Dos palabras del diccionario. En raudo dice: busca veloz. En veloz dice: busca raudo.'
```

Cada palabra te manda a la otra. Puedes dar vueltas todo el día y nunca sabrás qué significan. Para salir, una de las dos tiene que decir algo por sí misma.

## Definición precisa

Una **referencia circular** (circular reference) aparece cuando una fórmula necesita su propio resultado para calcularse. Puede pasar de dos maneras:

- **Directa:** la fórmula usa la celda donde está escrita, sola o dentro de un rango.
- **Indirecta:** pasa por otras celdas y vuelve. A1 usa B1, y B1 usa A1.

Excel no puede terminar esa cuenta. Avisa, y la celda muestra 0 o el último valor que tenía calculado.

## Ejemplo [1] · Encontrar el círculo

1. Abre taller.xlsx en la hoja Factura. En D6 escribe esta fórmula, con un 6 al final en vez de un 5, y pulsa Entrar.

```excel
=SUM(D2:D6)
```

```interfaz
app: excel-aviso
resaltar: mensaje
valores:
  mensaje: 'Hay una o más referencias circulares…'
descripcion: Un aviso de Excel. Dice que hay una o más referencias circulares, y sigue. Abajo tiene los botones Aceptar y Ayuda.
```

2. Pulsa Aceptar (OK) y vuelve a seleccionar D6.

### Resultado

```interfaz
app: excel
resaltar: [barra-de-formulas, cuadricula, barra-de-estado]
valores:
  barra-de-titulo: taller.xlsx - Excel
  barra-de-formulas: '=SUM(D2:D6)'
  pestanas: ['Factura', 'Piezas']
  barra-de-estado: 'Referencias circulares: D6'
hoja:
  datos:
    - ['trabajo', 'horas', 'precio', 'importe']
    - ['frenos', '2', '20', '40']
    - ['ruedas', '1', '20', '20']
    - ['pintura', '3', '20', '60']
    - ['cadena', '1', '20', '20']
    - ['suma', '', '', '0']
  desde: A1
  pestana: Factura
  mostrar: A1:D6
  seleccionar: D6
descripcion: 'La hoja Factura hasta la suma. D6 está seleccionada y muestra 0. Su fórmula es =SUM(D2:D6). Abajo, la barra de estado dice Referencias circulares: D6.'
```

La fórmula está en D6 y suma de D2 a D6. Para saber cuánto vale D6 necesita saber cuánto vale D6.

Los importes están bien. El 0 no es el total de nada: es lo que Excel muestra cuando no puede calcular. El impuesto y el total salen de D6, así que tampoco sirven.

La barra de estado (Status Bar), la franja del borde inferior de la ventana, dice qué celda es.

Arréglalo: en D6 escribe `=SUM(D2:D5)` y pulsa Entrar. Vuelve el 140, y el mensaje de abajo desaparece. Guarda el libro.

## Comprueba

Tres celdas contienen esto. ¿Hay una referencia circular? Empieza en B1 y sigue con el dedo de qué celda depende cada una.

```datos
tablas:
  - nombre: 'tres celdas'
    columnas: ['celda', 'contiene']
    filas: [['B1', '=C1*2'], ['C1', '=D1+1'], ['D1', '=B1']]
descripcion: B1 contiene =C1*2. C1 contiene =D1+1. D1 contiene =B1.
```

### Respuesta

Sí, indirecta. B1 necesita C1, C1 necesita D1 y D1 necesita B1. Se arregla cuando una de las tres deja de depender de las otras. Por ejemplo, si D1 guarda un 4, C1 da 5 y B1, 10.

## Error frecuente

Cerrar el aviso y seguir trabajando. Excel suele avisar solo la primera vez. Si después haces otra referencia circular, puede no decir nada: ves un 0 en una celda y un total demasiado bajo.

Cuando un resultado sea 0 y no lo esperes, mira la barra de estado. Si el fallo está en otra hoja, ahí dice «Referencias circulares», sin la celda. Para ir a ella, abre la flecha que está al lado del botón Comprobación de errores, en la pestaña Fórmulas (Formulas), entra en Referencias circulares (Circular References) y haz clic en la celda que aparece ahí.

## Nota

Algunos modelos de ingeniería o de finanzas dan vueltas a propósito hasta acercarse a un resultado. Para eso existe el cálculo iterativo (iterative calculation), que está apagado. Con él encendido, Excel deja de avisar, así que no lo uses para librarte del mensaje.

## Para recordar

El total va fuera de las celdas que suma.

Sigue el camino de la fórmula: si vuelves a la celda de la que saliste, hay un círculo.

## Ejercicio

Una tienda paga a su encargada un bono del 10% de la ganancia. La ganancia es lo que queda después de restar los gastos y también el bono. Hazlo en papel.

```datos
tablas:
  - nombre: 'la tienda'
    columnas: ['celda', 'qué es', 'contiene']
    filas: [['B1', 'ventas', '1000'], ['B2', 'gastos', '600'], ['B3', 'bono', '=B4*10%'], ['B4', 'ganancia', '=B1-B2-B3']]
descripcion: La hoja de la tienda. B1, ventas, 1000. B2, gastos, 600. B3, bono, =B4*10%. B4, ganancia, =B1-B2-B3.
```

1. ¿Qué dos celdas forman el círculo?
2. La dueña aclara que el bono se calcula sobre lo que queda antes de pagarlo. ¿Qué escribes en B3?
3. ¿Cuánto muestran entonces B3 y B4?

### Solución

1. B3 y B4. El bono necesita la ganancia, y la ganancia necesita el bono.
2. `=(B1-B2)*10%`. Ya no usa B4, y el círculo se rompe.
3. B3 muestra 40 y B4, 360.

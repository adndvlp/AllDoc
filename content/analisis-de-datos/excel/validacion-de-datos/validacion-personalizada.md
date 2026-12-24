---
titulo: Validación personalizada
orden: 40
busqueda: [custom validation, id único]
ensena: validacion-personalizada
terminos: [validación personalizada, Personalizada]
requiere: [analisis-de-datos/excel/libro-hojas-y-celdas/gestion-de-hojas, analisis-de-datos/excel/validacion-de-datos/definicion, analisis-de-datos/excel/agregaciones-condicionales/countif, analisis-de-datos/excel/referencias/absolutas]
referencia: https://learn.microsoft.com/es-es/office/dev/add-ins/excel/excel-add-ins-data-validation
---

## Qué aprenderás

A escribir tu propia regla con una fórmula.

## Para qué sirve

Cada pedido necesita un número propio. Si dos llevan el 101 y un cliente pregunta por él, no sabrás de cuál habla. Ninguna opción ya preparada dice «que no se repita», pero puedes escribir esa regla tú.

## Idea intuitiva

En una carrera, cada corredor lleva un número en la camiseta, y antes de dar uno miras que nadie lo tenga ya. La regla hace algo parecido: cuenta cuántas veces está el número en la columna, incluido el que acabas de escribir. Si está una sola vez, nadie más lo tiene:

```datos
tablas:
  - nombre: cambias el 102 por otro número
    columnas: [escribes, veces que está, entra]
    filas:
      - ['109', '1', sí]
      - ['101', '2', 'no']
    resaltar: {filas: [2]}
descripcion: Cambias el pedido 102 por otro número. Si escribes 109, está una sola vez en la columna y entra. Si escribes 101, está dos veces, porque ya había un 101, y no entra. Esta fila está resaltada.
```

## Definición precisa

Una **validación personalizada** usa una fórmula como regla. Si la fórmula da TRUE (VERDADERO), el valor entra. Si da FALSE (FALSO), no. La escribes para la primera celda que seleccionas y Excel la adapta a las demás, como cuando copias una fórmula.

## Ejemplo [1] · Evitar un número repetido

1. En SalesCopy, la copia de Sales, haz clic en A2 y arrastra hasta A9: son los números de pedido (order_id). Empieza por A2, porque la fórmula se escribe para ella.
2. En la pestaña Datos (Data) de la cinta, pulsa Validación de datos (Data Validation).
3. En Permitir (Allow) elige Personalizada (Custom). En Fórmula (Formula) escribe `=COUNTIF($A$2:$A$9,A2)=1`:

```interfaz
app: excel-validacion-de-datos
resaltar: [permitir, formula]
valores:
  pestanas: [Configuración, Mensaje de entrada, Mensaje de error]
  permitir: Personalizada
  casillas: ☑ Omitir blancos
  formula: '=COUNTIF($A$2:$A$9,A2)=1'
  botones: [Borrar todos, Aceptar, Cancelar]
elegir: {pestanas: Configuración, botones: Aceptar}
descripcion: El cuadro Validación de datos en la pestaña Configuración. Permitir, resaltado, dice Personalizada. Fórmula, también resaltada, dice =COUNTIF($A$2:$A$9,A2)=1. El botón Aceptar está elegido.
```

COUNTIF, que en un Excel en español es CONTAR.SI, cuenta cuántas veces está el valor de A2 en A2:A9. El =1 del final pregunta si está una sola vez. Los $ dejan fijo el rango. A2 no los lleva, así que cambia en cada fila:

```datos
tablas:
  - nombre: la regla de cada celda
    columnas: [celda, fórmula]
    filas:
      - [A2, '=COUNTIF($A$2:$A$9,A2)=1']
      - [A3, '=COUNTIF($A$2:$A$9,A3)=1']
      - [A9, '=COUNTIF($A$2:$A$9,A9)=1']
descripcion: La regla de tres celdas. En A2, A3 y A9 el rango es siempre $A$2:$A$9. Lo que cambia es la celda que se cuenta, A2, A3 o A9.
```

4. Pulsa Aceptar (OK). En A3, que dice 102, escribe 101 y pulsa Entrar.

### Resultado

Excel muestra un aviso y no acepta el 101. Pulsa Cancelar (Cancel) y A3 vuelve a decir 102:

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '102'
  pestanas: [Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch, Jan, Feb]
hoja:
  datos:
    - [order_id, order_date]
    - ['101', '2026-01-05']
    - ['102', '2026-01-10']
    - ['103', '2026-01-20']
    - ['104', '2026-02-02']
    - ['105', '2026-02-05']
    - ['106', '2026-02-05']
    - ['107', '2026-02-10']
    - ['108', '2026-02-15']
  pestana: SalesCopy
  mostrar: A1:B9
  seleccionar: A3
  tabla: A1:I9
descripcion: Las columnas order_id y order_date de la hoja SalesCopy. Los ocho pedidos van del 101 al 108, sin repetir. A3, seleccionada, sigue con 102.
```

Con 101 en A3 habría dos: el nuevo y el de A2. La regla de A3 da FALSE.

Déjalo así para la pregunta siguiente. Cuando acabes, escribe 104 en A5. Después selecciona A2:A9, abre otra vez Validación de datos y pulsa Borrar todos (Clear All) y Aceptar.

## Comprueba

Cambias A5, que dice 104. Primero pruebas 108 y después 109. ¿Cuántas veces cuenta la regla cada número, y cuál entra?

### Respuesta

El 108 lo cuenta dos veces, en A5 y en A9: da FALSE y no entra. El 109 lo cuenta una vez, en A5: da TRUE y entra.

## Error frecuente

Escribir el rango sin $: `=COUNTIF(A2:A9,A2)=1`. En A3 la regla pasa a contar en A3:A10, donde ya no está A2. El 101 repetido parece único y entra.

## Para recordar

Escribe la regla como una pregunta de sí o no.

Antes de fiarte, pruébala con un valor bueno y con uno malo.

## Ejercicio

En B1681:B1684 de Scratch vas a apuntar códigos de cliente. Todos empiezan por C, como C1. Escribe la fórmula de la regla para B1681. Te sirve LEFT (IZQUIERDA), y la letra con la que comparas va entre comillas. ¿Entra el código C7? ¿Y P2, que es de un producto? ¿Qué fórmula usa Excel en B1683?

### Solución

`=LEFT(B1681,1)="C"`. LEFT toma el primer carácter y la comparación mira si es una C. Con C7 da TRUE y entra. Con P2 da FALSE y no entra. La regla solo mira la primera letra, no si el cliente existe. En B1683, Excel usa `=LEFT(B1683,1)="C"`: la celda no lleva $, así que cambia con la fila.

---
titulo: Administrar reglas
orden: 50
busqueda: [manage rules, stop if true]
ensena: administrar-reglas
terminos: [administrar reglas, Administrar reglas, Se aplica a, Mostrar reglas de formato para, Detener si es verdad]
requiere: [analisis-de-datos/excel/libro-hojas-y-celdas/gestion-de-hojas, analisis-de-datos/excel/formato-condicional/definicion]
referencia: https://support.microsoft.com/es-es/Excel/conditional-formatting-compatibility-issues-for-excel
---

## Qué aprenderás

A corregir una regla que ya existe: a qué celdas llega y cuál manda cuando hay varias.

## Para qué sirve

Pusiste una regla de color, pero seleccionaste cuatro importes en lugar de los ocho. Los que quedaron fuera no se pintan, aunque cumplan la condición. No hace falta borrar la regla y empezar de nuevo: puedes abrirla y cambiar hasta dónde llega.

## Idea intuitiva

En un almacén hay una hoja con dos instrucciones. La primera: «si pesa más de 20 kilos, al suelo». La segunda: «si pesa más de 5 kilos, a la mesa». Un paquete de 30 kilos cumple las dos. Lees de arriba abajo, haces caso a la primera que sirve y lo dejas en el suelo. Excel hace lo mismo con sus reglas.

```datos
tablas:
  - nombre: dos reglas, de arriba abajo
    columnas: [orden, regla, relleno]
    filas:
      - ['1', mayor que 500, rojo]
      - ['2', mayor que 250, amarillo]
  - nombre: cómo queda cada importe
    columnas: [importe, cumple, relleno]
    filas:
      - ['200', ninguna, ninguno]
      - ['300', la 2, amarillo]
      - ['600', la 1 y la 2, rojo]
    resaltar: {filas: [3]}
descripcion: Dos reglas en orden. La primera pinta de rojo lo mayor que 500 y la segunda, de amarillo lo mayor que 250. Un importe de 200 no cumple ninguna. Uno de 300 cumple la segunda y queda amarillo. Uno de 600, resaltado, cumple las dos y queda rojo, porque la primera está arriba.
```

## Definición precisa

**Administrar reglas** (Manage Rules) abre un cuadro con las reglas de formato condicional de la hoja, por orden de prioridad. Si dos se cumplen y chocan, como dos colores de relleno, gana la de arriba. Si no chocan, como un relleno y una letra en negrita, se ven las dos. Cada regla dice en **Se aplica a** (Applies to) qué celdas puede pintar. Las reglas nuevas entran arriba.

## Ejemplo [1] · Corregir alcance

1. Haz clic en la pestaña SalesCopy, la copia de Sales. Si no la tienes, copia la hoja Sales y ponle ese nombre. Selecciona I2:I5, solo cuatro de los ocho importes (amount). Es a propósito: después corregirás ese rango.
2. En la pestaña Inicio (Home) de la cinta, pulsa Formato condicional (Conditional Formatting). Elige Reglas para resaltar celdas (Highlight Cells Rules) y Es mayor que (Greater Than). Escribe 250. Abre la lista de la derecha y elige Relleno amarillo con texto amarillo oscuro (Yellow Fill with Dark Yellow Text):

```interfaz
app: excel-regla-para-resaltar
resaltar: [valor, formato]
valores:
  barra-de-titulo: Es mayor que
  instruccion: 'Aplicar formato a las celdas que son MAYORES QUE:'
  valor: '250'
  formato: Relleno amarillo con texto amarillo oscuro
  botones: [Aceptar, Cancelar]
elegir: {botones: Aceptar}
descripcion: El cuadro Es mayor que. El valor, resaltado, es 250. El formato, también resaltado, es Relleno amarillo con texto amarillo oscuro. El botón Aceptar está elegido.
```

3. Pulsa Aceptar (OK). Se pintan I3, I4 e I5. I8 también dice 300, pero queda fuera de la regla.
4. Pulsa Formato condicional y elige Administrar reglas, la última opción.
5. El cuadro empieza enseñando solo las reglas de las celdas seleccionadas. Arriba, en Mostrar reglas de formato para (Show formatting rules for), elige Esta hoja (This Worksheet).
6. En Se aplica a, borra lo que hay y escribe `=$I$2:$I$9`. Excel escribe así los rangos de este campo, con = y $:

```interfaz
app: excel-administrador-de-reglas
resaltar: rango-1
valores:
  mostrar: Esta hoja
  acciones: [Nueva regla…, Editar regla…, Eliminar regla, ▲, ▼]
  regla-1: [Valor de celda > 250, relleno amarillo]
  rango-1: =$I$2:$I$9
  botones: [Aceptar, Cancelar, Aplicar]
elegir: {botones: Aceptar}
descripcion: El cuadro Administrador de reglas de formato condicionales con las reglas de esta hoja. Encima de la lista están los botones Nueva regla, Editar regla, Eliminar regla, subir y bajar. Hay una, Valor de celda mayor que 250, con relleno amarillo. Su rango en Se aplica a, resaltado, dice =$I$2:$I$9. El botón Aceptar está elegido.
```

7. Pulsa Aceptar y haz clic en G2.

### Resultado

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  cinta: [Archivo, Inicio, Insertar, Fórmulas, Datos]
  barra-de-formulas: completed
  pestanas: [Sales, SalesCopy, Customers, Products, Targets, Leads, Scratch, Jan, Feb]
hoja:
  datos:
    - [status, channel, amount]
    - [completed, Online, '200']
    - [completed, Store, '300']
    - [cancelled, Online, '600']
    - [completed, Online, '300']
    - [completed, Store, '100']
    - [completed, Online, '200']
    - [pending, Store, '300']
    - [completed, Online, '100']
  desde: G1
  pestana: SalesCopy
  mostrar: G1:I9
  seleccionar: G2
  tabla: A1:I9
  formato: {amarillo: [I3, I4, I5, I8]}
descripcion: Las tres últimas columnas de la hoja SalesCopy. En la columna I tienen relleno amarillo I3, I4, I5 e I8, que dicen 300, 600, 300 y 300. La regla no pinta los demás importes.
```

Ahora también se pinta I8. La condición es la misma; lo que cambió es hasta dónde llega la regla.

Déjalo así para la pregunta siguiente. Al acabar la ficha, con el ejercicio incluido, quita las reglas: Formato condicional, Borrar reglas (Clear Rules) y Borrar reglas de toda la hoja (Clear Rules from Entire Sheet). Para quitar una sola, selecciónala en Administrar reglas y pulsa Eliminar regla (Delete Rule).

## Comprueba

Añades otra regla en I2:I9: mayor que 500, con relleno rojo. Entra arriba de la amarilla. ¿De qué color queda I4, que dice 600? ¿Y I3, que dice 300?

### Respuesta

I4 queda roja: cumple las dos y gana la de arriba. I3 sigue amarilla, porque 300 solo cumple la de 250.

## Error frecuente

Dejar arriba la regla menos exigente. Todo lo que es mayor que 500 también es mayor que 250, así que con la amarilla arriba el rojo no se ve nunca. Selecciona la regla más exigente en el cuadro y súbela con el botón ▲ (Move Up).

## Nota

A la derecha de cada regla hay un cuadrito que se marca, Detener si es verdad (Stop if true). Imagina que la regla de arriba pone relleno rojo y la de abajo, negrita. Una celda que cumple las dos lleva ambas cosas. Si marcas el cuadrito de la de arriba, esa celda solo lleva el relleno: Excel no sigue con las de abajo.

## Para recordar

Si un color no cuadra, abre este cuadro antes de añadir otra regla.

Pocas reglas se entienden mejor: borra las que ya nadie necesita.

## Ejercicio

En las cantidades de SalesCopy, E2:E9, hay dos reglas. De arriba abajo: mayor que 1, relleno verde; mayor que 3, relleno rojo. Las cantidades son, por orden, 2, 1, 2, 3, 2, 4, 1 y 2. Querías ver en rojo el pedido de 4 unidades. ¿De qué color está E7, que dice 4, y qué cambias? ¿Qué celdas no pinta ninguna regla?

### Solución

E7 está verde: 4 cumple las dos reglas y gana la de arriba. Subes la regla de mayor que 3:

```interfaz
app: excel-administrador-de-reglas
resaltar: [regla-1, regla-2]
valores:
  regla-1: [Valor de celda > 3, relleno rojo]
  rango-1: =$E$2:$E$9
  regla-2: [Valor de celda > 1, relleno verde]
  rango-2: =$E$2:$E$9
  botones: [Aceptar, Cancelar, Aplicar]
elegir: {botones: Aceptar}
descripcion: El Administrador de reglas de formato condicionales con dos reglas, resaltadas. La primera es Valor de celda mayor que 3, con relleno rojo. La segunda es Valor de celda mayor que 1, con relleno verde. Las dos se aplican a =$E$2:$E$9.
```

Ahora E7 queda roja y E2, E4, E5, E6 y E9, verdes. A E3 y E8 no las pinta ninguna, porque 1 no es mayor que 1.

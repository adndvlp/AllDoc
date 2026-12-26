---
titulo: Agregación
orden: 10
ensena: agregacion
terminos: [agregación, agregaciones]
anticipa: [funcion-sum]
requiere: [analisis-de-datos/google-sheets/operadores-y-formulas/funciones-y-argumentos]
referencia: https://support.google.com/docs/answer/66032?hl=es-419&co=GENIE.Platform%3DDesktop
busqueda: [Agregación, sumar pedidos de cualquier estado, resumir números, suma rápida, total, promedio, recuento]
---

## Qué aprenderás

A resumir una lista de números en uno solo: su total, su promedio o cuántos son.

## Para qué sirve

En Ventas hay ocho pedidos, cada uno con su importe. Si alguien te pregunta cómo va la tienda, no le lees los ocho: le das un número.

## Idea intuitiva

Es como el marcador de un partido, que resume muchas jugadas en un número. Los importes de Ventas son 200, 300, 600, 100, 300, 400, 200 y 300, y el resumen depende de lo que quieras saber:

```datos
tablas:
  - nombre: los ocho importes
    columnas: [pregunta, resumen]
    filas:
      - ['¿cuánto en total?', '2400']
      - ['¿cuánto por pedido?', '300']
      - ['¿cuántos son?', '8']
descripcion: Tres resúmenes de los mismos ocho importes. En total son 2400. Por pedido, 300. Y son 8.
```

## Definición precisa

Una **agregación** toma varios valores y devuelve uno solo que los resume. La suma da el total. El promedio reparte ese total a partes iguales. El recuento dice cuántos hay.

El rango que eliges decide qué valores entran en el resumen.

## Ejemplo [seleccion] · Ver el total sin escribir nada

Google Sheets resume solo los números que seleccionas. Sigue los pasos con la vista, o hazlos en una hoja tuya que tenga números.

1. En Ventas, haz clic en J2 y arrastra hasta J9.
2. Mira abajo a la derecha, en la línea de las pestañas. Ahí está la suma:

```interfaz
app: google-sheets-resumen
resaltar: suma
valores:
  suma: 'Suma: 2400 ▾'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos: google-ventas@1
  pestana: Ventas
  mostrar: J1:J9
  seleccionar: J2:J9
descripcion: La hoja Ventas con los ocho importes seleccionados, de J2 a J9. Abajo a la derecha, en la línea de las pestañas, el botón resaltado muestra Suma 2400.
```

3. Haz clic en ella. Se abre una lista con otros cálculos de los mismos números.

### Resultado

```interfaz
app: google-sheets-resumen
resaltar: [suma, lista]
valores:
  suma: 'Suma: 2400 ▾'
  lista: ['Suma: 2400', 'Promedio: 300', 'Mínimo: 100', 'Máximo: 600', 'Recuento: 8', 'Contar números: 8']
  pestanas: [Ventas, Clientes, Productos, Practica]
elegir: {lista: 'Suma: 2400'}
hoja:
  datos: google-ventas@1
  pestana: Ventas
  mostrar: J1:J9
  seleccionar: J2:J9
descripcion: La misma selección con la lista abierta. Muestra Suma 2400, Promedio 300, Mínimo 100, Máximo 600, Recuento 8 y Contar números 8. Suma está elegida.
```

El promedio es 300 porque 2400 ÷ 8 = 300. Recuento cuenta las celdas con algo escrito, y Contar números, solo las que guardan un número; aquí son las mismas ocho. Si haces clic en Promedio, será ese el cálculo que veas abajo. Nada se guarda en la hoja: al hacer clic en otra celda, el resumen desaparece.

## Ejemplo [1] · Sumar pedidos de cualquier estado

Para que el total se quede en una celda, hace falta una fórmula. SUM es la función que suma un rango, y tiene su propia ficha, la siguiente.

1. En Practica, haz clic en A1.
2. Escribe esta fórmula y pulsa Entrar:

```excel probar
=SUM(Ventas!J2:J9)
```

3. Vuelve a hacer clic en A1.

### Resultado

```text
2400
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=SUM(Ventas!J2:J9)'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['2400', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica después de pulsar Entrar y volver a A1. La celda muestra 2400 y la barra de fórmulas, =SUM(Ventas!J2:J9).
```

Es el mismo total que viste abajo, ahora guardado en A1. Dos de los pedidos están cancelados: lo dice la columna H, estado, con la palabra cancelled. Aun así se suman, porque la fórmula solo mira las celdas de J2 a J9.

## Comprueba

Si seleccionas solo J2 y J3, que valen 200 y 300, ¿qué suma y qué promedio verás abajo?

### Respuesta

Suma: 500 y Promedio: 250. Solo entran las dos celdas seleccionadas.

## Error frecuente

Dejar una fila fuera del rango. `=SUM(Ventas!J2:J8)` muestra 2100, y nada te avisa de que falta J9, con 300. Suele pasar cuando agregas una fila debajo de la última.

Compara el final del rango con la última fila que tiene datos. Aquí es la 9: cambia J8 por J9 y verás 2400.

## Para recordar

Primero decide la pregunta; el cálculo sale de ella.

Lo de abajo a la derecha es para mirar un momento; la fórmula, para que se quede.

## Ejercicio

Anotas los pasos que das cada día. ¿Qué cálculo de la lista contesta cada pregunta, y cuánto muestra?

- ¿Cuántos pasos diste en total?
- ¿Cuántos das al día, más o menos?
- ¿Cuántos días anotaste?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Caminata
  pestanas: [Pasos]
hoja:
  datos:
    - ['día', 'pasos']
    - ['lunes', 4000]
    - ['martes', 6500]
    - ['miércoles', 3500]
    - ['jueves', 6000]
  pestana: Pasos
  mostrar: A1:B5
  seleccionar: B2:B5
descripcion: La hoja Pasos del archivo Caminata, con B2 a B5 seleccionadas. El lunes son 4000 pasos; el martes, 6500; el miércoles, 3500, y el jueves, 6000.
```

### Solución

La suma, 20000. El promedio, 20000 ÷ 4 = 5000. El recuento, 4.

---
titulo: AVERAGEIF y AVERAGEIFS
orden: 40
ensena: promedio-con-condicion
terminos: [AVERAGEIF, AVERAGEIFS, PROMEDIO.SI, PROMEDIO.SI.CONJUNTO]
requiere: [analisis-de-datos/google-sheets/agregacion/average]
referencia: https://support.google.com/docs/answer/3256534?hl=es-419
busqueda: [AVERAGEIF y AVERAGEIFS, promediar pedidos web completados, PROMEDIO.SI, PROMEDIO.SI.CONJUNTO, promedio con condiciones]
---

## Qué aprenderás

A sacar el promedio solo de las filas que cumplen una condición, o varias.

## Para qué sirve

El promedio de los ocho pedidos de Ventas es 300. ¿Gasta lo mismo quien compra por internet? Para saberlo hay que promediar solo esos pedidos, y sin los cancelados.

## Idea intuitiva

Dos grupos hicieron el mismo examen. Para saber cómo le fue al grupo A, juntas solo sus notas, 8 y 6, y las repartes entre dos, no entre cuatro. Da 7.

```datos
tablas:
  - nombre: las notas del examen
    columnas: [grupo, nota]
    filas:
      - [A, 8]
      - [B, 5]
      - [A, 6]
      - [B, 7]
    resaltar: {filas: [1, 3]}
descripcion: Cuatro notas. Las del grupo A, resaltadas, son 8 y 6, y su promedio es 7. Las del grupo B son 5 y 7 y no entran.
```

## Definición precisa

La función **AVERAGEIF** (PROMEDIO.SI en español) saca el promedio de las filas que cumplen un criterio. **AVERAGEIFS** (PROMEDIO.SI.CONJUNTO en español) admite varios criterios.

Los argumentos van como en las funciones de sumar. AVERAGEIF se escribe como SUMIF, con los números al final. AVERAGEIFS se escribe como SUMIFS, con los números al principio.

## Ejemplo [1] · Promediar pedidos web completados

El estado está en la columna H; el canal, en la I, y el importe, en la J.

1. En Practica, haz clic en A1.
2. Escribe esta fórmula y pulsa Entrar:

```excel probar
=AVERAGEIFS(Ventas!J2:J9,Ventas!H2:H9,"completed",Ventas!I2:I9,"web")
```

3. Vuelve a hacer clic en A1.

### Resultado

```text
350
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=AVERAGEIFS(Ventas!J2:J9,Ventas!H2:H9,"completed",Ventas!I2:I9,"web")'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['350', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica después de pulsar Entrar y volver a A1. La celda muestra 350 y la barra de fórmulas, la fórmula con AVERAGEIFS.
```

Cumplen cuatro pedidos, de 200, 600, 400 y 200. Suman 1400, y 1400 ÷ 4 = 350. Es más que el promedio general.

## Comprueba

`=AVERAGEIF(Ventas!I2:I9,"web",Ventas!J2:J9)` da 300, no 350. ¿Por qué?

### Respuesta

Porque solo pide que el pedido sea de internet. Entra también el cancelado de la fila 5, que vale 100: 1500 ÷ 5 = 300.

## Error frecuente

Escribir el criterio de otra manera que en la lista. B6 muestra un error:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Examen
  barra-de-formulas: "=AVERAGEIF(A2:A5,\"grupo A\",B2:B5)"
  pestanas: [Notas]
hoja:
  datos:
    - ['grupo', 'nota']
    - ['A', 8]
    - ['B', 5]
    - ['A', 6]
    - ['B', 7]
    - ['promedio de A', '#DIV/0!']
  pestana: Notas
  mostrar: A1:B6
  seleccionar: B6
descripcion: 'La hoja Notas del archivo Examen. En la columna A, el grupo dice solo A o B. Las notas son 8, 5, 6 y 7. B6 contiene una fórmula con AVERAGEIF que busca grupo A, y muestra el error #DIV/0!.'
```

Ninguna celda dice «grupo A»: dicen A. Sin filas que promediar, tendría que dividir entre 0, y eso no se puede. Escribe `"A"` y B6 mostrará 7.

## Para recordar

Cuando no encuentra nada, SUMIF contesta 0 y AVERAGEIF, un error.

Un promedio general puede esconder dos grupos muy distintos.

## Ejercicio

Los huéspedes puntúan dos cabañas. ¿Qué escribes en C7 para el promedio de Lago en todo el año? ¿Y en C8 para el de Lago solo en verano? ¿Cuánto da cada uno?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Cabañas
  pestanas: [Opiniones]
hoja:
  datos:
    - ['cabaña', 'época', 'puntos']
    - ['Lago', 'verano', 9]
    - ['Bosque', 'verano', 7]
    - ['Lago', 'invierno', 6]
    - ['Lago', 'verano', 9]
    - ['Bosque', 'invierno', 8]
    - ['Lago', '', '']
    - ['y en verano', '', '']
  pestana: Opiniones
  mostrar: A1:C8
  seleccionar: C7
descripcion: La hoja Opiniones del archivo Cabañas. Lago tiene 9 puntos en verano, 6 en invierno y 9 en verano. Bosque tiene 7 en verano y 8 en invierno. C7, la del promedio de Lago, y C8, la de Lago en verano, están vacías.
```

### Solución

En C7, `=AVERAGEIF(A2:A6,"Lago",C2:C6)`, que da 8: 24 ÷ 3. En C8, `=AVERAGEIFS(C2:C6,A2:A6,"Lago",B2:B6,"verano")`, que da 9: 18 ÷ 2.

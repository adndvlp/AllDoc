---
titulo: OR
orden: 45
ensena: funcion-or
terminos: [OR]
requiere: [analisis-de-datos/google-sheets/celdas-y-rangos/autorrelleno, analisis-de-datos/google-sheets/funciones-logicas/if]
referencia: https://support.google.com/docs/answer/3093306?hl=es-419
busqueda: [OR, O, una de varias condiciones, alguna condición, basta con una]
---

## Qué aprenderás

A comprobar si se cumple al menos una de varias condiciones.

## Para qué sirve

La tienda regala una bolsa a quien compra por internet o gasta 300 o más. Con una de las dos cosas basta, y AND pediría las dos.

## Idea intuitiva

Una casa tiene dos puertas, la de delante y la de atrás. Para entrar te sirve cualquiera que esté abierta. Solo te quedas fuera si las dos están cerradas.

```datos
tablas:
  - nombre: ¿está abierta?
    columnas: [delante, atrás, ¿entras?]
    filas:
      - [sí, sí, sí]
      - [sí, no, sí]
      - [no, sí, sí]
      - [no, no, no]
    resaltar: {filas: [4]}
descripcion: Las cuatro maneras de tener dos puertas. Entras en las tres primeras. En la última, resaltada, las dos están cerradas y no entras.
```

## Definición precisa

La función **OR** (O en español) devuelve TRUE cuando al menos una de sus condiciones da TRUE. Solo devuelve FALSE si todas dan FALSE.

Se escribe como AND: las condiciones, separadas por comas.

## Ejemplo [una-de-dos] · Cumplir uno de dos requisitos

El canal del pedido 102 está en I3, y su importe, en J3. El canal dice web si se compró por internet y store si fue en el local:

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Tienda
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos: google-ventas@1
  pestana: Ventas
  mostrar: I1:J5
  seleccionar: I3:J3
descripcion: La hoja Ventas del archivo Tienda con la fila 3 seleccionada, de I3 a J3. Dice store y 300. La fila 5 dice web y 100.
```

1. En Practica, haz clic en A1.
2. Escribe esta fórmula y pulsa Entrar:

```excel probar
=OR(Ventas!I3="web",Ventas!J3>=300)
```

3. Vuelve a hacer clic en A1.

### Resultado

```text
TRUE
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=OR(Ventas!I3="web",Ventas!J3>=300)'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['TRUE', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica después de pulsar Entrar y volver a A1. La celda muestra TRUE y la barra de fórmulas, la fórmula con OR.
```

I3 dice store: FALSE. J3 vale 300, que llega a 300: TRUE. Con una basta, y el pedido 102 lleva bolsa.

## Comprueba

¿Cómo tendría que ser un pedido para quedarse sin bolsa?

### Respuesta

Comprado en el local y de menos de 300. Tiene que fallar en las dos cosas a la vez.

## Error frecuente

Usar OR para decir «ni sábado ni domingo». La oficina cierra el fin de semana, y la columna B dice que abre siempre:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Oficina
  barra-de-formulas: "=OR(A3<>\"sábado\",A3<>\"domingo\")"
  pestanas: [Horario]
hoja:
  datos:
    - ['día', '¿abre?']
    - ['viernes', 'TRUE']
    - ['sábado', 'TRUE']
    - ['domingo', 'TRUE']
  pestana: Horario
  mostrar: A1:B4
  seleccionar: B3
descripcion: La hoja Horario del archivo Oficina. En la columna B, viernes, sábado y domingo muestran TRUE. B3, la del sábado, está seleccionada.
```

El sábado no es domingo, y esa condición sola ya da TRUE. Pasa con cualquier día: siempre es distinto de alguno de los dos. Aquí tiene que ser distinto de ambos, y eso lo comprueba AND: `=AND(A3<>"sábado",A3<>"domingo")`. Así, el sábado y el domingo dan FALSE, y el viernes, TRUE.

## Para recordar

Antes de elegir, pregúntate si quien cumple una sola condición debe pasar.

## Ejercicio

Un teatro cobra 50 a los menores de 12 años y a los estudiantes, y 80 a los demás. ¿Qué escribes en D2 para que muestre el precio, y copiarlo hasta D4? ¿Qué muestran las tres celdas?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Teatro
  pestanas: [Entradas]
hoja:
  datos:
    - ['persona', 'edad', 'estudia', 'precio']
    - ['Eva', 10, 'sí', '']
    - ['Raúl', 30, 'no', '']
    - ['Nora', 22, 'sí', '']
  pestana: Entradas
  mostrar: A1:D4
  seleccionar: D2
descripcion: La hoja Entradas del archivo Teatro. Eva tiene 10 años y estudia. Raúl tiene 30 y no estudia. Nora tiene 22 y estudia. La columna D, precio, está vacía.
```

### Solución

`=IF(OR(B2<12,C2="sí"),50,80)`. Muestran 50, 80 y 50. Eva cumple las dos condiciones y paga 50, igual que Nora, que solo cumple una.

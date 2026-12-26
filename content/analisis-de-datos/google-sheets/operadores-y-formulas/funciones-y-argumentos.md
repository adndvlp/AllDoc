---
titulo: Funciones y argumentos
orden: 60
ensena: funcion
terminos: [función, funciones, argumento, argumentos]
anticipa: [prueba-de-tipo]
referencia: https://support.google.com/docs/answer/3093436?hl=es-419
busqueda: [función, argumentos, sintaxis, QUOTIENT, COCIENTE, cuántas veces cabe, '#NAME?']
requiere: [analisis-de-datos/google-sheets/tipos-y-formatos/definicion, analisis-de-datos/google-sheets/tipos-y-formatos/configuracion-regional, analisis-de-datos/google-sheets/operadores-y-formulas/prioridad-y-parentesis]
---

## Qué aprenderás

A usar una función: un cálculo que Google Sheets ya sabe hacer y al que solo le das los datos.

## Para qué sirve

La tienda regala una taza por cada 250 de compra. El pedido 103 suma 600, y 600 ÷ 250 es 2.4. Nadie regala 0.4 tazas: necesitas solo las completas. Ningún signo hace esa cuenta; una función, sí.

## Idea intuitiva

Una función es como una máquina con nombre. Le metes los datos en el orden que pide y sale un resultado. No necesitas saber qué ocurre dentro.

```diagrama
tipo: flujo
nodos:
  - {id: datos, rotulo: 600 y 250}
  - {id: maquina, rotulo: QUOTIENT}
  - {id: salida, rotulo: '2'}
flechas:
  - [datos, maquina, entran en ese orden]
  - [maquina, salida, cuántas veces cabe]
descripcion: Los números 600 y 250 entran, en ese orden, en la función QUOTIENT. Sale 2, las veces completas que 250 cabe en 600.
```

## Definición precisa

Una **función** es un cálculo ya preparado que tiene un nombre. Se escribe el nombre y, entre paréntesis, sus **argumentos**: los datos que necesita, separados por comas y en el orden que la función pide. Cada argumento puede ser una constante, una referencia u otra cuenta.

Ya usaste una, de un solo argumento, en «Tipos y formatos»: la que responde si una celda guarda un número (`ISNUMBER`).

## Ejemplo [1] · Contar regalos completos

`QUOTIENT` (COCIENTE en español) dice cuántas veces cabe entero un número en otro. Pide dos argumentos: primero, lo que repartes; después, lo que toma cada parte. Aquí, el importe del pedido 103, J4 de Ventas, y 250.

1. En Practica, haz clic en A1.
2. Escribe esta fórmula y pulsa Entrar:

```excel probar
=QUOTIENT(Ventas!J4,250)
```

3. Vuelve a hacer clic en A1.

Mientras escribes el nombre, Google Sheets abre un recuadro de ayuda que dice qué argumentos pide.

### Resultado

```text
2
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=QUOTIENT(Ventas!J4,250)'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['2', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica después de pulsar Entrar y volver a A1. La celda muestra 2 y la barra de fórmulas, =QUOTIENT(Ventas!J4,250).
```

250 cabe 2 veces en 600: van 500, y los 100 que sobran no alcanzan para otra taza.

## Comprueba

¿Qué muestra `=QUOTIENT(250,Ventas!J4)`, con los argumentos al revés?

### Respuesta

0: ahora pregunta cuántas veces cabe 600 en 250, y no cabe ninguna.

## Error frecuente

Escribir mal el nombre, como `=QUOTIEN(Ventas!J4,250)`. La celda muestra `#NAME?`:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=QUOTIEN(Ventas!J4,250)'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['#NAME?', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: 'La hoja Practica con el nombre mal escrito. A1 muestra #NAME? y la barra de fórmulas, =QUOTIEN(Ventas!J4,250), sin la T final.'
```

Google Sheets no conoce ninguna función con ese nombre. Haz doble clic en la celda, corrige el nombre y pulsa Entrar.

## Nota

El curso separa los argumentos con comas. Si tu archivo usa la coma para los decimales, escribe punto y coma: `=QUOTIENT(Ventas!J4;250)`. Se explica en «Configuración regional».

## Para recordar

Nombre, paréntesis y argumentos, sin cambiar el orden.

Si una cuenta no tiene signo propio, busca si hay una función.

## Ejercicio

Una panadería tiene 40 panes y los vende en bolsas de 6. ¿Qué escribes en B4 para saber cuántas bolsas llena, y cuántas son? ¿Qué escribes en B5, solo con operadores, para saber cuántos panes sobran?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Panadería
  pestanas: [Bolsas]
hoja:
  datos:
    - ['dato', 'valor']
    - ['panes', 40]
    - ['por bolsa', 6]
    - ['bolsas', '']
    - ['sobran', '']
  pestana: Bolsas
  mostrar: A1:B5
  seleccionar: B4
descripcion: La hoja Bolsas del archivo Panadería. B2 son 40 panes y B3, 6 panes por bolsa. B4, las bolsas llenas, y B5, los panes que sobran, están vacías.
```

### Solución

En B4, `=QUOTIENT(B2,B3)`: 6 bolsas llenas. En B5, `=B2-B4*B3`: 40 − 36 = 4 panes. Se multiplica antes de restar, así que no hacen falta paréntesis.

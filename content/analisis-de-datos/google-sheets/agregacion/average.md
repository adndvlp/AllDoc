---
titulo: AVERAGE
orden: 30
ensena: funcion-average
terminos: [AVERAGE, PROMEDIO]
referencia: https://support.google.com/docs/answer/3093615?hl=es-419
busqueda: [AVERAGE, calcular importe medio, PROMEDIO, media, sacar el promedio]
---

## Qué aprenderás

A calcular el promedio de un rango y a decidir qué hacer con las celdas vacías.

## Para qué sirve

Tienda vendió 2400 en 8 pedidos. Otra tienda vendió 3000, pero en 20. ¿En cuál se gasta más en cada pedido? Los totales no lo dicen: hay que repartirlos entre los pedidos.

## Idea intuitiva

Tres amigos tienen 2, 6 y 4 caramelos. Los juntan, son 12, y los reparten por igual. A cada uno le tocan 4, y ese es el promedio.

```datos
tablas:
  - nombre: antes y después de repartir
    columnas: [amigo, tenía, le tocan]
    filas:
      - [Eva, 2, 4]
      - [Raúl, 6, 4]
      - [Nora, 4, 4]
    resaltar: {columnas: [le tocan]}
descripcion: Eva tenía 2 caramelos, Raúl 6 y Nora 4. Al repartirlos por igual, a cada uno le tocan 4. Esa columna está resaltada.
```

## Definición precisa

La función **AVERAGE** (PROMEDIO en español) suma los números y divide el total entre cuántos números hay.

En un rango se salta las celdas vacías y los textos: ni los suma ni los cuenta para dividir. Un 0 escrito sí cuenta, porque es un número.

## Ejemplo [1] · Calcular importe medio

Los ocho importes están en la columna J de Ventas, de J2 a J9.

1. En Practica, haz clic en A1.
2. Escribe esta fórmula y pulsa Entrar:

```excel probar
=AVERAGE(Ventas!J2:J9)
```

3. Vuelve a hacer clic en A1.

### Resultado

```text
300
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=AVERAGE(Ventas!J2:J9)'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['300', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica después de pulsar Entrar y volver a A1. La celda muestra 300 y la barra de fórmulas, =AVERAGE(Ventas!J2:J9).
```

2400 ÷ 8 = 300: es lo que costaría cada pedido si todos costaran lo mismo. En la otra tienda, 3000 ÷ 20 = 150. Aunque vende más, cada pedido es la mitad.

## Comprueba

Llega un cuarto amigo sin caramelos. ¿Qué da `=AVERAGE(2,6,4,0)`?

### Respuesta

Da 3. Hay 12 caramelos, como antes, pero ahora se reparten entre cuatro.

## Error frecuente

Dejar vacía una celda que vale 0. El martes hubo clase y no fue nadie, pero B3 quedó sin nada, y el promedio de personas por clase sale 15:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Yoga
  barra-de-formulas: "=AVERAGE(B2:B4)"
  pestanas: [Clases]
hoja:
  datos:
    - ['día', 'personas']
    - ['lunes', 12]
    - ['martes', '']
    - ['miércoles', 18]
    - ['promedio', 15]
  pestana: Clases
  mostrar: A1:B5
  seleccionar: B5
descripcion: La hoja Clases del archivo Yoga. El lunes fueron 12 personas y el miércoles, 18. La celda del martes, B3, está vacía. B5 contiene =AVERAGE(B2:B4) y muestra 15.
```

AVERAGE se salta B3 y divide 30 entre 2. Escribe 0 en B3: ahora divide 30 entre 3 y muestra 10.

## Para recordar

Vacío quiere decir «no lo sé»; 0 quiere decir «ninguno».

Antes de fiarte de un promedio, pregunta entre cuántos se dividió.

## Ejercicio

Mides la temperatura cada tarde, pero el jueves se te olvidó. ¿Qué escribes en B7 para el promedio, y qué muestra? ¿Qué mostraría con un 0 el jueves, y por qué aquí sería un error?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Clima
  pestanas: [Semana]
hoja:
  datos:
    - ['día', 'grados']
    - ['lunes', 18]
    - ['martes', 22]
    - ['miércoles', 20]
    - ['jueves', '']
    - ['viernes', 24]
    - ['promedio', '']
  pestana: Semana
  mostrar: A1:B7
  seleccionar: B7
descripcion: La hoja Semana del archivo Clima. El lunes hizo 18 grados; el martes, 22; el miércoles, 20, y el viernes, 24. La celda del jueves, B5, está vacía, y B7, la del promedio, también.
```

### Solución

`=AVERAGE(B2:B6)`, que da 21: 84 ÷ 4. Con un 0 daría 16.8, porque dividiría entre 5. Sería un error: el jueves no hizo 0 grados, solo que no lo mediste.

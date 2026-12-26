---
titulo: IFS
orden: 30
ensena: funcion-ifs
terminos: [IFS]
requiere: [analisis-de-datos/google-sheets/celdas-y-rangos/autorrelleno]
referencia: https://support.google.com/docs/answer/7014145?hl=es-419
busqueda: [IFS, clasificar importes en tres niveles, SI.CONJUNTO, varios niveles, varias condiciones en orden]
---

## Qué aprenderás

A repartir valores en tres niveles o más con una sola fórmula.

## Para qué sirve

IF elige entre dos resultados. Ahora quieres tres: alto desde 500, medio desde 200 y bajo todo lo demás.

## Idea intuitiva

En una feria, el premio depende de tus puntos. Quien atiende lee la lista desde arriba y te da el primero al que llegas:

```datos
tablas:
  - nombre: la lista de premios
    columnas: [necesitas, premio, ejemplo]
    filas:
      - [9 o más, un oso, 10 puntos]
      - [7 o más, una pelota, 8 puntos]
      - [nada, un caramelo, 6 puntos]
descripcion: Una lista de tres premios. Con 9 puntos o más, un oso; lo gana quien tiene 10. Con 7 o más, una pelota; la gana quien tiene 8. La última línea no pide nada, y quien tiene 6 se lleva un caramelo.
```

Con 10 puntos también llegas a 7. Pero ya tienes el oso, y nadie sigue leyendo la lista.

## Definición precisa

La función **IFS** (SI.CONJUNTO en español) revisa varias preguntas en orden y devuelve el resultado de la primera que da TRUE. Las que siguen ya no se miran.

Sus argumentos van en parejas: una pregunta y su resultado, otra pregunta y el suyo. Si ninguna da TRUE, muestra el error `#N/A`. Para evitarlo, se escribe TRUE como última pregunta: recoge todo lo que llegue hasta ahí, como la última línea de la lista.

## Ejemplo [1] · Clasificar importes en tres niveles

El importe del pedido 101 está en J2 y vale 200:

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Tienda
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos: google-ventas@1
  pestana: Ventas
  mostrar: I1:K5
  seleccionar: J2
descripcion: La hoja Ventas del archivo Tienda, con el importe J2 seleccionado. Los importes de las filas 2 a 5 son 200, 300, 600 y 100.
```

1. En Practica, haz clic en A1.
2. Escribe esta fórmula y pulsa Entrar:

```excel probar
=IFS(Ventas!J2>=500,"Alto",Ventas!J2>=200,"Medio",TRUE,"Bajo")
```

3. Vuelve a hacer clic en A1.

### Resultado

```text
Medio
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=IFS(Ventas!J2>=500,"Alto",Ventas!J2>=200,"Medio",TRUE,"Bajo")'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['Medio', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica después de pulsar Entrar y volver a A1. La celda muestra Medio y la barra de fórmulas, la fórmula con IFS.
```

Primera pregunta: ¿200 llega a 500? No, y pasa a la siguiente. ¿200 llega a 200? Sí, y devuelve Medio. A la última ya no llega.

La segunda pregunta no necesita decir «y menos de 500». Los importes de 500 o más se quedaron en la primera.

## Comprueba

¿Qué devuelve la misma fórmula con J4, que vale 600? ¿Y con J5, que vale 100?

### Respuesta

Con J4, Alto, en la primera pregunta. Con J5, Bajo: 100 no llega a 500 ni a 200, y lo recoge la pareja de TRUE.

## Error frecuente

Preguntar primero por el límite más bajo. El pedido 103 vale 600, y A1 muestra Medio:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=IFS(Ventas!J4>=200,"Medio",Ventas!J4>=500,"Alto",TRUE,"Bajo")'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['Medio', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica con las dos primeras parejas cambiadas de orden. A1 muestra Medio, aunque J4 vale 600.
```

600 llega a 200, así que IFS se detiene en la primera pregunta y nunca mira la de 500. Con ese orden, ningún pedido saldría Alto. Pon delante el límite de 500.

## Para recordar

Cuando preguntas «este número o más», el límite más alto va delante.

La pareja de TRUE va al final; si la pones antes, se queda con todo.

## Ejercicio

En una oficina de correos, el envío cuesta 40 si el paquete pesa hasta 1 kg, 70 si pesa hasta 5 kg y 120 si pesa más. ¿Qué escribes en C2 para copiarlo hasta C4? ¿Qué muestran las tres celdas? ¿Por qué aquí no empiezas por el límite más alto?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Correo
  pestanas: [Tarifas]
hoja:
  datos:
    - ['paquete', 'kilos', 'precio']
    - ['libros', 5, '']
    - ['carta', 1, '']
    - ['lámpara', 8, '']
  pestana: Tarifas
  mostrar: A1:C4
  seleccionar: C2
descripcion: La hoja Tarifas del archivo Correo. Los libros pesan 5 kilos; la carta, 1, y la lámpara, 8. La columna C, precio, está vacía.
```

### Solución

`=IFS(B2<=1,40,B2<=5,70,TRUE,120)`. Muestran 70, 40 y 120. Ahora la pregunta es «este peso o menos», y la carta de 1 kg también cumple la de 5. Si esa fuera delante, la carta pagaría 70.

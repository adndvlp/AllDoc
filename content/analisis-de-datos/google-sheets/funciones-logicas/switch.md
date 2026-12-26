---
titulo: SWITCH
orden: 40
ensena: funcion-switch
terminos: [SWITCH, CAMBIAR]
requiere: [analisis-de-datos/google-sheets/celdas-y-rangos/autorrelleno]
referencia: https://support.google.com/docs/answer/7013690?hl=es-419
busqueda: [SWITCH, traducir estado, CAMBIAR, cambiar un código por un nombre, equivalencias]
---

## Qué aprenderás

A cambiar un código o una palabra por lo que significa.

## Para qué sirve

En Ventas los estados están en inglés, y tu equipo los quiere en español. No hay límites que comparar, como en «IFS»: cada palabra tiene su traducción.

## Idea intuitiva

Es un diccionario muy pequeño. Buscas la palabra en la primera columna y lees lo que tiene al lado:

```datos
tablas:
  - nombre: diccionario de estados
    columnas: [si dice, muestra]
    filas:
      - [completed, Realizado]
      - [cancelled, Cancelado]
      - [otra cosa, Otro]
descripcion: Tres líneas. Si dice completed, muestra Realizado. Si dice cancelled, muestra Cancelado. Si dice otra cosa, muestra Otro.
```

## Definición precisa

La función **SWITCH** (CAMBIAR en español) compara un valor con una lista y devuelve el resultado que va junto al primero que es igual. Sus argumentos son, en orden:

1. el valor que buscas;
2. las parejas: un valor posible y su resultado, otro y el suyo;
3. al final, un resultado suelto para cuando no coincide ninguno.

El último se puede omitir. Pero entonces, si el valor no está en la lista, la celda muestra el error `#N/A`.

## Ejemplo [1] · Traducir estado

El estado del pedido 101 está en H2 y dice completed.

1. En Practica, haz clic en A1.
2. Escribe esta fórmula y pulsa Entrar:

```excel probar
=SWITCH(Ventas!H2,"completed","Realizado","cancelled","Cancelado","Otro")
```

3. Vuelve a hacer clic en A1.

### Resultado

```text
Realizado
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=SWITCH(Ventas!H2,"completed","Realizado","cancelled","Cancelado","Otro")'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['Realizado', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica después de pulsar Entrar y volver a A1. La celda muestra Realizado y la barra de fórmulas, la fórmula con SWITCH.
```

H2 se escribe una sola vez, al principio. SWITCH la compara con completed, es igual y devuelve Realizado. Con IFS tendrías que repetir `Ventas!H2=` en cada pregunta.

## Comprueba

¿Qué devuelve la fórmula con H5, que dice cancelled? ¿Y si mañana aparece un pedido que dice waiting, «en espera»?

### Respuesta

Con H5, Cancelado. Con waiting, Otro: no está en la lista, y sale el resultado suelto del final.

## Error frecuente

No prever qué pasa con lo que falta en la lista. Traduces las tallas de unos uniformes, y C4 muestra `#N/A`:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Uniformes
  barra-de-formulas: "=SWITCH(B4,\"S\",\"chica\",\"M\",\"mediana\",\"L\",\"grande\")"
  pestanas: [Tallas]
hoja:
  datos:
    - ['persona', 'talla', 'en español']
    - ['Eva', 'M', 'mediana']
    - ['Raúl', 'S', 'chica']
    - ['Nora', 'XL', '#N/A']
  pestana: Tallas
  mostrar: A1:C4
  seleccionar: C4
descripcion: 'La hoja Tallas del archivo Uniformes. Eva usa la M y sale mediana; Raúl, la S y sale chica. Nora usa la XL y C4, seleccionada, muestra el error #N/A.'
```

La lista tiene S, M y L, pero no XL. Agrega la pareja que falta y termina con un resultado suelto, como «revisar». Así, si llega otra talla nueva, la celda dirá revisar y sabrás que falta en la lista.

## Para recordar

IFS sirve para límites; SWITCH, para nombres y códigos.

## Ejercicio

En la terminal, cada línea de autobús va a un lugar: la A, al centro; la B, a la playa. Las demás están fuera de servicio. ¿Qué escribes en C2 para copiarlo hasta C4? ¿Qué muestran las tres celdas?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Autobuses
  pestanas: [Líneas]
hoja:
  datos:
    - ['persona', 'línea', 'destino']
    - ['Eva', 'B', '']
    - ['Raúl', 'A', '']
    - ['Iván', 'D', '']
  pestana: Líneas
  mostrar: A1:C4
  seleccionar: C2
descripcion: La hoja Líneas del archivo Autobuses. Eva espera la línea B; Raúl, la A, e Iván, la D. La columna C, destino, está vacía.
```

### Solución

`=SWITCH(B2,"A","centro","B","playa","sin servicio")`:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Autobuses
  barra-de-formulas: "=SWITCH(B2,\"A\",\"centro\",\"B\",\"playa\",\"sin servicio\")"
  pestanas: [Líneas]
hoja:
  datos:
    - ['persona', 'línea', 'destino']
    - ['Eva', 'B', 'playa']
    - ['Raúl', 'A', 'centro']
    - ['Iván', 'D', 'sin servicio']
  pestana: Líneas
  mostrar: A1:C4
  seleccionar: C2
descripcion: La hoja Líneas con la fórmula copiada hasta C4. Eva va a la playa; Raúl, al centro, e Iván recibe sin servicio.
```

La D no está en la lista, así que a Iván le toca el resultado del final.

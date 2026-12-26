---
titulo: MINIFS y MAXIFS
orden: 50
ensena: extremo-con-condicion
terminos: [MINIFS, MAXIFS, MIN.SI.CONJUNTO, MAX.SI.CONJUNTO]
requiere: [analisis-de-datos/google-sheets/agregacion/min-y-max]
referencia: https://support.google.com/docs/answer/7014063?hl=es-419
busqueda: [MINIFS y MAXIFS, obtener extremos de pedidos completados, MIN.SI.CONJUNTO, MAX.SI.CONJUNTO, el más barato que cumple]
---

## Qué aprenderás

A encontrar el número menor y el mayor entre las filas que cumplen un criterio.

## Para qué sirve

MIN dice que el pedido más pequeño de Ventas valió 100, pero ese se canceló. ¿Cuál fue el más pequeño de los que sí se vendieron?

## Idea intuitiva

Buscas el vuelo más barato sin escalas. Primero tachas los que hacen escala, aunque cuesten poco. Después comparas los que quedan.

```datos
tablas:
  - nombre: vuelos del sábado
    columnas: [sale, escala, precio]
    filas:
      - ['6:00', sí, 150]
      - ['10:00', no, 260]
      - ['15:00', sí, 180]
      - ['20:00', no, 310]
    resaltar: {filas: [2, 4]}
descripcion: Cuatro vuelos. Los dos que no hacen escala, resaltados, cuestan 260 y 310, y el más barato es el de 260. Los de 150 y 180 hacen escala y no entran.
```

## Definición precisa

La función **MINIFS** (MIN.SI.CONJUNTO en español) devuelve el número menor de las filas que cumplen todos los criterios. **MAXIFS** (MAX.SI.CONJUNTO en español) devuelve el mayor.

Los argumentos van como en SUMIFS: primero los números y después las parejas de rango y criterio. Con una pareja basta. Si los rangos no tienen el mismo tamaño, muestran un error (#VALUE!).

## Ejemplo [1] · Obtener extremos de pedidos completados

El estado está en la columna H de Ventas, y el importe, en la J:

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Tienda
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos: google-ventas@1
  pestana: Ventas
  mostrar: H1:J9
  seleccionar: J2:J9
descripcion: La hoja Ventas con los ocho importes seleccionados, de J2 a J9. El menor es 100, en la fila 5, que dice cancelled. El mayor es 600, en la fila 4, que dice completed. La otra fila cancelled es la 9, con 300.
```

En Practica, escribe la primera fórmula en A1 y la segunda en A2, y pulsa Entrar después de cada una. Luego vuelve a hacer clic en A2.

```excel probar
=MINIFS(Ventas!J2:J9,Ventas!H2:H9,"completed")
=MAXIFS(Ventas!J2:J9,Ventas!H2:H9,"completed")
```

### Resultado

```text
200
600
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=MAXIFS(Ventas!J2:J9,Ventas!H2:H9,"completed")'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['200', '']
    - ['600', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A2
descripcion: La hoja Practica después de pulsar Entrar en las dos celdas y volver a A2. A1 muestra 200. A2, seleccionada, muestra 600, y la barra de fórmulas, la fórmula con MAXIFS.
```

El más pequeño de los que se vendieron valió 200, no 100. El mayor sigue siendo 600, así que ese pedido sí se completó.

## Comprueba

Los dos pedidos cancelados valían 100 y 300. ¿Qué da `=MAXIFS(Ventas!J2:J9,Ventas!H2:H9,"cancelled")`?

### Respuesta

Da 300: es el mayor de los dos.

## Error frecuente

Creer que un 0 es un precio. Comparas zapatos y B6 dice que los rojos más baratos cuestan 0:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Zapatos
  barra-de-formulas: "=MINIFS(B2:B4,C2:C4,\"rojo\")"
  pestanas: [Tiendas]
hoja:
  datos:
    - ['tienda', 'precio', 'color']
    - ['Centro', 60, 'negro']
    - ['Norte', 75, 'café']
    - ['Sur', 55, 'negro']
    - ['', '', '']
    - ['rojos', 0, '']
  pestana: Tiendas
  mostrar: A1:C6
  seleccionar: B6
descripcion: La hoja Tiendas del archivo Zapatos. En Centro cuestan 60 y son negros; en Norte, 75, de color café, y en Sur, 55, negros. B6 contiene una fórmula con MINIFS que busca rojo, y muestra 0.
```

Nadie los regala: en la lista no hay zapatos rojos. Cuando ninguna fila cumple, MINIFS devuelve 0. Antes de creer un 0, cuenta las filas que cumplen. Aquí, `=COUNTIF(C2:C4,"rojo")` da 0: no hay ninguna fila roja que comparar.

## Para recordar

El más barato de todos no siempre es el que te sirve.

## Ejercicio

En un club de natación anotas los segundos de cada prueba. ¿Qué escribes en C7 para el mejor tiempo en estilo libre? ¿Y en C8 para el peor tiempo en estilo pecho? ¿Qué muestran?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Natación
  pestanas: [Tiempos]
hoja:
  datos:
    - ['nadador', 'estilo', 'segundos']
    - ['Eva', 'libre', 35]
    - ['Raúl', 'pecho', 48]
    - ['Nora', 'libre', 33]
    - ['Eva', 'pecho', 45]
    - ['Raúl', 'libre', 38]
    - ['mejor, libre', '', '']
    - ['peor, pecho', '', '']
  pestana: Tiempos
  mostrar: A1:C8
  seleccionar: C7
descripcion: La hoja Tiempos del archivo Natación. En estilo libre, Eva tarda 35 segundos, Nora 33 y Raúl 38. En pecho, Raúl tarda 48 y Eva 45. C7, la del mejor tiempo en libre, y C8, la del peor en pecho, están vacías.
```

### Solución

En C7, `=MINIFS(C2:C6,B2:B6,"libre")`, que da 33: en una carrera, el mejor tiempo es el menor. En C8, `=MAXIFS(C2:C6,B2:B6,"pecho")`, que da 48.

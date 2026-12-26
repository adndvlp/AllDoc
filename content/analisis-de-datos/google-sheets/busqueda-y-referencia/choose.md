---
titulo: CHOOSE
orden: 90
ensena: funcion-choose
terminos: [CHOOSE, ELEGIR]
requiere: [analisis-de-datos/google-sheets/funciones-logicas/switch]
referencia: https://support.google.com/docs/answer/3093371?hl=es-419
busqueda: [CHOOSE, traducir prioridad, ELEGIR, elegir de una lista por su número, cambiar 1 2 3 por palabras]
---

## Qué aprenderás

A cambiar un número por la opción que ocupa ese lugar en una lista.

## Para qué sirve

Un formulario guarda la prioridad de cada pedido como 1, 2 o 3. Quien lee la hoja quiere ver Baja, Media o Alta.

## Idea intuitiva

Llamas a una empresa y oyes: «para ventas, marque 1; para pagos, marque 2; para otra cosa, marque 3». Marcas un número y te atiende quien está en ese lugar.

```datos
tablas:
  - nombre: el menú del teléfono
    columnas: ['marcas', 'te atiende']
    filas:
      - ['1', 'ventas']
      - ['2', 'pagos']
      - ['3', 'otra cosa']
descripcion: El menú de una llamada. Si marcas 1, te atiende ventas; si marcas 2, pagos, y si marcas 3, otra cosa.
```

## Definición precisa

La función **CHOOSE** (ELEGIR en español) recibe primero un número y después las opciones, en orden. Con 1 devuelve la primera; con 2, la segunda, y así.

El número tiene que señalar una opción que exista. Con tres opciones, un 0 o un 4 dan un error.

SWITCH compara valores y sirve con cualquier código. CHOOSE solo cuenta, y por eso es más corta cuando los códigos son 1, 2, 3.

## Ejemplo [1] · Traducir prioridad

1. En Practica, haz clic en A1.
2. Escribe esta fórmula y pulsa Entrar:

```excel probar
=CHOOSE(2,"Baja","Media","Alta")
```

3. Vuelve a hacer clic en A1.

### Resultado

```text
Media
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=CHOOSE(2,"Baja","Media","Alta")'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['Media', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica después de pulsar Entrar y volver a A1. La celda muestra Media y la barra de fórmulas, la fórmula con CHOOSE.
```

El 2 elige la segunda opción. Baja es la primera y Alta, la tercera.

## Comprueba

¿Qué muestra `=CHOOSE(1+2,"Baja","Media","Alta")`?

### Respuesta

Muestra Alta. Primero se hace la cuenta, que da 3. El número puede salir de una cuenta o de una celda.

## Error frecuente

Escribir las opciones en un orden distinto al de los números. En otra oficina, el 1 es lo más urgente. Llega un pedido con un 1 y la hoja lo manda al final:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=CHOOSE(1,"Baja","Media","Alta")'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['Baja', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica con el número 1. A1 muestra Baja.
```

CHOOSE no sabe qué significa el 1; solo da la primera opción. Pregunta qué quiere decir cada número y escribe las opciones en ese orden: `=CHOOSE(1,"Alta","Media","Baja")`.

## Para recordar

El orden en que escribes las opciones es lo único que les da sentido a los números.

## Ejercicio

Un coro apuntó las tallas de las camisas con números: 1 es chica, 2 es mediana y 3 es grande. ¿Qué escribes en C2 para ver la palabra y poder copiarlo hasta C4? ¿Qué muestran? Si las tallas fueran 36, 38 y 40, ¿usarías CHOOSE?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Camisas
  pestanas: [Tallas]
hoja:
  datos:
    - ['persona', 'talla', 'palabra']
    - ['Eva', 2, '']
    - ['Raúl', 3, '']
    - ['Nora', 1, '']
  pestana: Tallas
  mostrar: A1:C4
  seleccionar: C2
descripcion: La hoja Tallas del archivo Camisas. Eva usa la talla 2; Raúl, la 3, y Nora, la 1. La columna C está vacía.
```

### Solución

En C2, `=CHOOSE(B2,"chica","mediana","grande")`:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Camisas
  barra-de-formulas: "=CHOOSE(B2,\"chica\",\"mediana\",\"grande\")"
  pestanas: [Tallas]
hoja:
  datos:
    - ['persona', 'talla', 'palabra']
    - ['Eva', 2, 'mediana']
    - ['Raúl', 3, 'grande']
    - ['Nora', 1, 'chica']
  pestana: Tallas
  mostrar: A1:C4
  seleccionar: C2
descripcion: La hoja Tallas con la fórmula copiada hasta C4. Eva, mediana; Raúl, grande, y Nora, chica.
```

Con 36, 38 y 40 no. CHOOSE necesitaría 40 opciones para llegar a la última. Ahí conviene SWITCH, que compara la talla con cada valor.

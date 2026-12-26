---
titulo: IFNA e ISNA
orden: 50
ensena: error-no-disponible
terminos: [IFNA, SI.ND, ISNA, ESNOD]
requiere: [analisis-de-datos/google-sheets/celdas-y-rangos/autorrelleno, analisis-de-datos/google-sheets/funciones-logicas/switch, analisis-de-datos/google-sheets/vacios-errores-y-diagnostico/iferror, analisis-de-datos/google-sheets/vacios-errores-y-diagnostico/iserror]
referencia: https://support.google.com/docs/answer/9365944?hl=es-419
busqueda: [IFNA e ISNA, gestionar ausencia, SI.ND, ESNOD, no encontrado, '#N/A']
---

## Qué aprenderás

A separar «no lo encontré» de los demás errores.

## Para qué sirve

Una fórmula busca un código en una lista. Si no está, quieres leer «No encontrado». Pero si la fórmula está mal escrita, quieres enterarte. IFERROR taparía las dos cosas con el mismo mensaje.

## Idea intuitiva

Llamas a un hotel y preguntas por un huésped. «No está en la lista» es una respuesta: buscaron y no apareció. «Se cayó el sistema» es otra cosa: ni siquiera pudieron buscar.

```datos
tablas:
  - nombre: dos llamadas al hotel
    columnas: ['te dicen', 'error']
    filas:
      - ['no está en la lista', '#N/A']
      - ['se cayó el sistema', 'otro error']
descripcion: 'Dos respuestas del hotel. No está en la lista es como el error #N/A. Se cayó el sistema es como cualquier otro error.'
```

## Definición precisa

El error `#N/A` quiere decir «no disponible» (not available): la fórmula buscó algo y no lo encontró. Dos funciones se ocupan solo de él:

- **IFNA** (SI.ND en español) lo cambia por lo que tú digas, como IFERROR.
- **ISNA** (ESNOD en español) contesta TRUE si el valor es ese error, como ISERROR.

Con cualquier otro error, IFNA lo deja a la vista e ISNA contesta FALSE.

## Ejemplo [1] · Gestionar ausencia

La función `NA()` (NOD en español) produce ese error a propósito, y sirve para hacer pruebas. No necesita ningún dato, y por eso sus paréntesis van vacíos.

1. En Practica, haz clic en A1.
2. Escribe esta fórmula y pulsa Entrar:

```excel probar
=IFNA(NA(),"No encontrado")
```

3. Vuelve a hacer clic en A1.

### Resultado

```text
No encontrado
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=IFNA(NA(),"No encontrado")'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['No encontrado', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica después de pulsar Entrar y volver a A1. La celda muestra No encontrado y la barra de fórmulas, la fórmula con IFNA.
```

`NA()` entrega un `#N/A`, e IFNA lo cambia por el mensaje. En una hoja de verdad, en el lugar de `NA()` irá la fórmula que busca.

## Comprueba

¿Qué muestra `=IFNA(100/0,"No encontrado")`? ¿Y `=ISNA(100/0)`?

### Respuesta

La primera muestra el error de dividir entre 0 (`#DIV/0!`). No es el que IFNA cambia, y lo deja pasar. La segunda, FALSE.

## Error frecuente

Usar IFERROR para una búsqueda. El pedido 101 sí tiene estado, y A1 dice que no lo encontró:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=IFERROR(SWITC(Ventas!H2,"completed","Realizado"),"No encontrado")'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['No encontrado', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica con SWITCH mal escrita, sin la hache final, dentro de IFERROR. A1 muestra No encontrado.
```

El nombre de SWITCH está mal escrito, sin la H final, y no se buscó nada. Con IFNA verías el error (`#NAME?`) y corregirías el nombre.

## Para recordar

«No encontrado» es una respuesta; los demás errores son una avería.

## Ejercicio

Una fábrica anota el color de cada pieza con una letra: A es azul y R, rojo. ¿Qué escribes en C2 con SWITCH e IFNA para que diga el color, o «preguntar» si la letra no está en la lista, y copiarlo hasta C4? ¿Qué muestran las tres celdas? ¿Qué daría en cada fila ISNA con el mismo SWITCH?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Fábrica
  pestanas: [Colores]
hoja:
  datos:
    - ['pieza', 'letra', 'color']
    - ['tapa', 'R', '']
    - ['base', 'V', '']
    - ['asa', 'A', '']
  pestana: Colores
  mostrar: A1:C4
  seleccionar: C2
descripcion: La hoja Colores del archivo Fábrica. La tapa tiene la letra R; la base, la V, y el asa, la A. La columna C, color, está vacía.
```

### Solución

En C2, `=IFNA(SWITCH(B2,"A","azul","R","rojo"),"preguntar")`:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Fábrica
  barra-de-formulas: "=IFNA(SWITCH(B2,\"A\",\"azul\",\"R\",\"rojo\"),\"preguntar\")"
  pestanas: [Colores]
hoja:
  datos:
    - ['pieza', 'letra', 'color']
    - ['tapa', 'R', 'rojo']
    - ['base', 'V', 'preguntar']
    - ['asa', 'A', 'azul']
  pestana: Colores
  mostrar: A1:C4
  seleccionar: C2
descripcion: La hoja Colores con la fórmula copiada hasta C4. La tapa es de color rojo; la base dice preguntar, y el asa, azul.
```

ISNA daría FALSE, TRUE y FALSE: solo la V se queda sin color.

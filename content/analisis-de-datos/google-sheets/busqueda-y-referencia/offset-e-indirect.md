---
titulo: OFFSET e INDIRECT
orden: 100
ensena: funcion-indirect
terminos: [INDIRECT, INDIRECTO]
requiere: [analisis-de-datos/google-sheets/busqueda-y-referencia/offset, analisis-de-datos/google-sheets/vacios-errores-y-diagnostico/isref, analisis-de-datos/google-sheets/operadores-y-formulas/concatenacion-con]
referencia: https://support.google.com/docs/answer/3093377?hl=es-419
busqueda: [OFFSET e INDIRECT, leer un importe dinámicamente, INDIRECTO, convertir texto en referencia, elegir la hoja escribiendo su nombre]
---

## Qué aprenderás

A leer una celda cuya dirección está escrita como texto.

## Para qué sirve

Tienes una hoja por mes: Enero, Febrero, Marzo. Quieres escribir el nombre del mes en una celda y que la fórmula lea esa hoja, sin cambiarla.

## Idea intuitiva

En «ISREF», una dirección entre comillas era un papel con palabras. INDIRECT toma ese papel, va a la casa y te dice qué hay dentro.

```datos
tablas:
  - nombre: del papel a la casa
    columnas: ['en la calle', 'en la hoja']
    filas:
      - ['el papel', '"Ventas!J3"']
      - ['la casa', 'J3 de Ventas']
      - ['qué hay dentro', '300']
descripcion: La comparación paso a paso. El papel es el texto Ventas!J3 entre comillas. La casa es la celda J3 de Ventas. Lo que hay dentro es 300.
```

## Definición precisa

La función **INDIRECT** (INDIRECTO en español) recibe un texto que contiene una dirección y devuelve lo que hay en esa celda.

Como es un texto, puedes armarlo con `&`: una parte fija y otra que sale de una celda. Es otra forma de llegar que OFFSET: OFFSET cuenta pasos, e INDIRECT lee una dirección.

## Ejemplo [1] · Leer un importe dinámicamente

Llega a J3 de Ventas, el importe del pedido 102, de las dos maneras. En Practica, escribe la primera fórmula en A1 y la segunda en A2, y pulsa Entrar después de cada una. Luego vuelve a hacer clic en A2.

```excel probar
=OFFSET(Ventas!J2,1,0)
=INDIRECT("Ventas!J3")
```

### Resultado

```text
300
300
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=INDIRECT("Ventas!J3")'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - [300, '']
    - [300, '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A2
descripcion: La hoja Practica después de pulsar Entrar en las dos celdas y volver a A2. A1 y A2 muestran 300. La barra de fórmulas muestra la fórmula con INDIRECT.
```

La primera sale de J2 y baja una fila. La segunda lee el texto `"Ventas!J3"` y va a esa celda.

## Comprueba

¿Qué texto forma `"Ventas!J"&4`? ¿Y qué muestra `=INDIRECT("Ventas!J"&4)`?

### Respuesta

Forma el texto Ventas!J4, y la fórmula muestra 600, el importe del pedido 103.

## Error frecuente

Olvidar las comillas. `=INDIRECT(Ventas!J3)` muestra `#REF!`:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=INDIRECT(Ventas!J3)'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['#REF!', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: 'La hoja Practica con INDIRECT y la referencia sin comillas. A1 muestra #REF!.'
```

Sin comillas, primero se lee lo que hay en J3, que es 300. INDIRECT recibe 300 y lo toma por una dirección, pero no hay ninguna celda que se llame así. Escribe la dirección entre comillas.

## Nota

Si solo quieres leer siempre la misma celda, escribe la referencia normal. Cuando insertas una fila encima, la referencia se corrige sola; el texto entre comillas se queda como estaba.

## Para recordar

INDIRECT vale la pena cuando la dirección cambia y tú solo quieres cambiar una palabra.

## Ejercicio

Guardas los recibos de la luz en un archivo, con una hoja por mes. En todas, el total está en B5. En la hoja Resumen, la columna A tiene los nombres de los meses. ¿Qué escribes en B2 para traer el total de cada mes y poder copiarlo hasta B4? Los totales son 300, 280 y 310.

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Luz
  pestanas: [Resumen]
hoja:
  datos:
    - ['mes', 'total']
    - ['Enero', '']
    - ['Febrero', '']
    - ['Marzo', '']
  pestana: Resumen
  mostrar: A1:B4
  seleccionar: B2
descripcion: La hoja Resumen del archivo Luz. La columna A dice Enero, Febrero y Marzo. La columna B está vacía y B2 está seleccionada.
```

### Solución

En B2, `=INDIRECT(A2&"!B5")`:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Luz
  barra-de-formulas: "=INDIRECT(A2&\"!B5\")"
  pestanas: [Resumen]
hoja:
  datos:
    - ['mes', 'total']
    - ['Enero', 300]
    - ['Febrero', 280]
    - ['Marzo', 310]
  pestana: Resumen
  mostrar: A1:B4
  seleccionar: B2
descripcion: La hoja Resumen con la fórmula copiada hasta B4. Enero muestra 300; Febrero, 280, y Marzo, 310.
```

En la fila 2 forma el texto Enero!B5; en la 3, Febrero!B5. A2 cambia con cada copia. B5 no, porque va entre comillas, y eso es lo que necesitas.

---
titulo: Texto vacío
orden: 15
ensena: texto-vacio
terminos: [texto vacío, cadena vacía, textos vacíos]
requiere: [analisis-de-datos/google-sheets/celdas-y-rangos/autorrelleno, analisis-de-datos/google-sheets/funciones-logicas/if]
referencia: https://support.google.com/docs/answer/3093364?hl=es-419
busqueda: [texto vacío, cadena vacía, dos comillas seguidas, dejar la celda en blanco, quitar los ceros]
---

## Qué aprenderás

A hacer que una fórmula deje la celda en blanco cuando todavía no hay nada que calcular.

## Para qué sirve

Preparas una lista de compras y copias la fórmula del total en todas las filas. Donde aún no escribiste la cantidad, sale 0, como si fuera gratis. Quieres que ahí no se vea nada.

## Idea intuitiva

Un texto va entre comillas. Quítale letras una por una, sin tocar las comillas. Al final quedan dos comillas sin nada en medio:

```datos
tablas:
  - nombre: cada vez más corto
    columnas: ['escribes', 'letras']
    filas:
      - ['"sol"', '3']
      - ['"so"', '2']
      - ['"s"', '1']
      - ['""', '0']
descripcion: Cuatro textos entre comillas, cada uno con una letra menos. sol tiene 3; so, 2, y s, 1. El último son dos comillas seguidas y tiene 0 letras.
```

## Definición precisa

El **texto vacío** es un texto que no tiene ninguna letra. Se escribe con dos comillas seguidas, `""`. También se llama cadena vacía.

Si una fórmula lo devuelve, la celda se ve en blanco. Y sirve para preguntar: `B2=""` da TRUE cuando B2 está vacía o tiene un texto vacío.

## Ejemplo [sin-cantidad] · Dejar en blanco lo que falta

Hazlo en Papelería, el archivo que creaste en «Autorrelleno».

1. Agrega una hoja y llámala Hoy. Escribe esta tabla empezando en A1, y deja vacía la cantidad de la regla:

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Papelería
  pestanas: [Hoy]
hoja:
  datos:
    - ['artículo', 'cantidad', 'precio', 'total']
    - ['lápiz', 4, 5, '']
    - ['regla', '', 12, '']
    - ['goma', 2, 8, '']
  pestana: Hoy
  mostrar: A1:D4
  seleccionar: D2
descripcion: La hoja Hoy del archivo Papelería. El lápiz lleva cantidad 4 y precio 5; la goma, 2 y 8. La regla tiene precio 12, pero su cantidad, B3, está vacía. La columna D, total, está vacía y D2 está seleccionada.
```

2. En D2 escribe esta fórmula y pulsa Entrar:

```excel
=IF(B2="","",B2*C2)
```

3. Vuelve a hacer clic en D2 y arrastra la marca azul de su esquina hasta D4.

### Resultado

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Papelería
  barra-de-formulas: "=IF(B3=\"\",\"\",B3*C3)"
  pestanas: [Hoy]
hoja:
  datos:
    - ['artículo', 'cantidad', 'precio', 'total']
    - ['lápiz', 4, 5, 20]
    - ['regla', '', 12, '']
    - ['goma', 2, 8, 16]
  pestana: Hoy
  mostrar: A1:D4
  seleccionar: D3
descripcion: La hoja Hoy después de pulsar Entrar, arrastrar la fórmula hasta D4 y hacer clic en D3. D2 muestra 20 y D4, 16. D3 se ve en blanco, pero la barra de fórmulas muestra que contiene la fórmula.
```

Léela por partes: si B2 está vacía, texto vacío; si no, cantidad por precio. En la fila de la regla se cumple la condición, y D3 se ve en blanco. Sin esa pregunta saldría 0, porque en una cuenta una celda vacía vale 0.

## Comprueba

Imagina, sin tocar la hoja, que escribes 3 en B3 y que borras el 4 de B2. ¿Qué mostrarían D2 y D3?

### Respuesta

D2 se vería en blanco: falta la cantidad del lápiz. D3 mostraría 36, que es 3 × 12. Las dos fórmulas siguen en su sitio.

## Error frecuente

Dejar un espacio entre las comillas, como en `=IF(B2=""," ",B2*C2)`. En D3 no se nota. Pero supón que E2 tiene `=D2=""`, copiada hasta E4, para saber qué totales faltan. Contesta que ninguno:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Papelería
  barra-de-formulas: "=D3=\"\""
  pestanas: [Hoy]
hoja:
  datos:
    - ['artículo', 'cantidad', 'precio', 'total', '¿falta?']
    - ['lápiz', 4, 5, 20, 'FALSE']
    - ['regla', '', 12, ' ', 'FALSE']
    - ['goma', 2, 8, 16, 'FALSE']
  pestana: Hoy
  mostrar: B1:E4
  seleccionar: E3
descripcion: La hoja Hoy con un espacio entre las comillas de la fórmula del total. D3 parece vacía, pero E3, que pregunta si falta, muestra FALSE.
```

Un espacio cuenta como texto, igual que una letra, aunque no se vea. Junta las dos comillas y E3 dirá TRUE.

## Nota

Con un texto vacío no se pueden hacer cuentas: `=D3+1` muestra un error (`#VALUE!`). SUM sí funciona, porque se salta los textos.

## Para recordar

Que una celda se vea en blanco no quiere decir que esté libre: haz clic en ella y mira la barra de fórmulas.

## Ejercicio

En una biblioteca, cada día de retraso cuesta 2. De un libro todavía no sabes cuántos días lleva. ¿Qué escribes en C2 para copiarlo hasta C4 y que solo ese quede en blanco? ¿Qué muestran las tres celdas? ¿Por qué C3 y C4 no salen iguales?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Préstamos
  pestanas: [Retrasos]
hoja:
  datos:
    - ['libro', 'días', 'multa']
    - ['Momo', 3, '']
    - ['Drácula', '', '']
    - ['Emma', 0, '']
  pestana: Retrasos
  mostrar: A1:C4
  seleccionar: C2
descripcion: La hoja Retrasos del archivo Préstamos. Momo lleva 3 días. La celda de Drácula está vacía. Emma lleva 0. La columna C, multa, está vacía.
```

### Solución

`=IF(B2="","",B2*2)`. Muestran 6, nada y 0. De Drácula falta el dato. De Emma sí se sabe: llegó a tiempo, y su multa es 0.

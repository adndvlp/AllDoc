---
titulo: Errores de fórmula
orden: 35
ensena: error-de-formula
terminos: [error de fórmula, errores de fórmula]
requiere: [analisis-de-datos/google-sheets/celdas-y-rangos/autorrelleno]
referencia: https://developers.google.com/workspace/sheets/api/reference/rest/v4/spreadsheets/other
busqueda: [error de fórmula, dónde empezó el error, el total muestra un error, seguir un error, origen del error]
---

## Qué aprenderás

A encontrar la celda donde empezó un error.

## Para qué sirve

El total de tu hoja muestra `#DIV/0!` en lugar de un número. Miras su fórmula y está bien: es una suma. El problema está en otra parte.

## Idea intuitiva

En una fila de fichas de dominó, la primera que cae tira a las demás. La última está en el suelo, pero nadie la empujó a ella. Con las fórmulas pasa igual:

```diagrama
tipo: flujo
nodos:
  - {id: a, rotulo: un precio falla}
  - {id: b, rotulo: el total falla}
  - {id: c, rotulo: el informe falla}
flechas:
  - [a, b, lo suma el total]
  - [b, c, lo copia el informe]
descripcion: Un precio falla. El total lo suma, y también falla. El informe copia el total, y falla a su vez.
```

## Definición precisa

Un **error de fórmula** es lo que muestra una celda cuando su fórmula no puede dar un resultado. Empieza por # y no es un texto, sino un valor especial.

Pasa de celda en celda: si una fórmula usa una celda con error, casi siempre muestra el mismo error. Para encontrar el origen, retrocede. Haz clic en la celda, mira qué celdas usa y ve a la que tenga un error. Repite hasta llegar a una fórmula que use solo celdas sin error: ahí empezó.

## Ejemplo [origen] · Seguir un error hasta su origen

Hazlo en Papelería, el archivo que creaste en «Autorrelleno». Armas un paquete con una pieza de cada caja y quieres saber cuánto te cuesta.

1. Agrega una hoja y llámala Costos. Escribe esta tabla empezando en A1. No sabes cuántos sobres trae su caja, así que C3 queda vacía:

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Papelería
  pestanas: [Costos]
hoja:
  datos:
    - ['caja', 'costo', 'trae', 'c/u']
    - ['clips', 60, 12, '']
    - ['sobres', 90, '', '']
    - ['notas', 40, 8, '']
    - ['paquete', '', '', '']
  pestana: Costos
  mostrar: A1:D5
  seleccionar: D2
descripcion: La hoja Costos del archivo Papelería. La caja de clips costó 60 y trae 12. La de sobres costó 90 y C3, cuántos trae, está vacía. La de notas costó 40 y trae 8. En la última fila dice paquete. La columna D, c/u, está vacía.
```

2. En D2 escribe `=B2/C2`, el costo de cada uno (c/u). Pulsa Entrar, vuelve a hacer clic en D2 y arrastra la marca azul de su esquina hasta D4.
3. En D5 escribe `=SUM(D2:D4)`, el costo del paquete. Pulsa Entrar y vuelve a hacer clic en D5:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Papelería
  barra-de-formulas: "=SUM(D2:D4)"
  pestanas: [Costos]
hoja:
  datos:
    - ['caja', 'costo', 'trae', 'c/u']
    - ['clips', 60, 12, 5]
    - ['sobres', 90, '', '#DIV/0!']
    - ['notas', 40, 8, 5]
    - ['paquete', '', '', '#DIV/0!']
  pestana: Costos
  mostrar: A1:D5
  seleccionar: D5
descripcion: 'La hoja Costos después de escribir las fórmulas y pulsar Entrar. D2 y D4 muestran 5. D3 y D5 muestran #DIV/0!. D5 está seleccionada y la barra de fórmulas muestra =SUM(D2:D4).'
```

4. D5 suma de D2 a D4. De esas tres, la que tiene un error es D3. Haz clic en ella.
5. La barra muestra `=B3/C3`. B3 tiene 90 y C3 está vacía, y ninguna de las dos muestra un error. Aquí empezó: no se puede dividir entre una celda vacía.
6. Averiguas que la caja trae 30 sobres. Escribe 30 en C3 y pulsa Entrar.

### Resultado

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Papelería
  pestanas: [Costos]
hoja:
  datos:
    - ['caja', 'costo', 'trae', 'c/u']
    - ['clips', 60, 12, 5]
    - ['sobres', 90, 30, 3]
    - ['notas', 40, 8, 5]
    - ['paquete', '', '', 13]
  pestana: Costos
  mostrar: A1:D5
  seleccionar: C4
descripcion: La hoja Costos con 30 en C3. D3 muestra 3 y D5, el paquete, muestra 13. Ya no hay errores.
```

Corregiste una sola celda y se arreglaron dos: D3 muestra 3, y el paquete, 13.

## Comprueba

Imagina que en D6 está `=D5*2`, el costo de dos paquetes. ¿Qué mostraba antes de escribir el 30? ¿Y después?

### Respuesta

Antes, `#DIV/0!`, porque usa D5. Después, 26, sin tocar D6.

## Error frecuente

Tapar el error en la última celda, escribiendo el total a mano. Con 13 en lugar de la fórmula, el error de D5 desaparece. Pero después corriges el costo de los clips a 120, y el paquete sigue en 13:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Papelería
  barra-de-formulas: "13"
  pestanas: [Costos]
hoja:
  datos:
    - ['caja', 'costo', 'trae', 'c/u']
    - ['clips', 120, 12, 10]
    - ['sobres', 90, 30, 3]
    - ['notas', 40, 8, 5]
    - ['paquete', '', '', 13]
  pestana: Costos
  mostrar: A1:D5
  seleccionar: D5
descripcion: La hoja Costos con el costo de los clips en 120. D2 ya muestra 10. D5 contiene 13 escrito a mano, sin fórmula, y no cambió. Debería ser 18.
```

El resultado correcto es 18. El error estaba avisando de algo; el 13 no avisa de nada.

## Nota

Deja el mouse quieto encima de una celda con error. Aparece un cuadro que explica, en una frase, qué falló.

## Para recordar

No arregles la celda donde viste el error, sino aquella donde nació.

## Ejercicio

Quieres saber cuántos kilómetros hace tu moto con un litro (B4), cuántos haría con 5 litros (B5) y cuántos son ida y vuelta (B6). Los litros aún no los sabes, y alguien puso 0:

```datos
tablas:
  - nombre: hoja Moto
    columnas: ['celda', 'contenido', 'muestra']
    filas:
      - ['B2, km', '300', '300']
      - ['B3, litros', '0', '0']
      - ['B4', '=B2/B3', '#DIV/0!']
      - ['B5', '=B4*5', '#DIV/0!']
      - ['B6', '=B2*2', '600']
descripcion: 'Cinco celdas. B2, los kilómetros, tiene 300. B3, los litros, tiene 0. B4 divide B2 entre B3 y muestra #DIV/0!. B5 multiplica B4 por 5 y muestra #DIV/0!. B6 multiplica B2 por 2 y muestra 600.'
```

¿En qué celda empezó el error? ¿Por qué B6 no lo muestra? Si escribes 10 en B3, ¿qué muestran B4, B5 y B6?

### Solución

Empezó en B4: B2 y B3 no muestran ningún error, y es ella la que divide entre 0. B6 solo usa B2, que está bien. Con 10 litros, B4 muestra 30; B5, 150, y B6 sigue en 600.

---
titulo: Integridad referencial
orden: 30
busqueda: [foreign key, orphan, missing lookup, códigos que no existen, registro huérfano]
ensena: integridad-referencial
terminos: [integridad referencial, fila huérfana, filas huérfanas]
requiere: [analisis-de-datos/excel/modelo-de-datos-y-power-pivot/clave-principal-y-clave-externa, analisis-de-datos/excel/agregaciones-condicionales/countif, analisis-de-datos/excel/referencias/absolutas, analisis-de-datos/excel/referencias/entre-hojas-y-libros, analisis-de-datos/excel/edicion-y-pegado/autorrelleno-y-series, analisis-de-datos/excel/control-de-calidad-y-conciliacion/definicion]
referencia: https://support.microsoft.com/es-es/access/guide-to-table-relationships
---

## Qué aprenderás

A encontrar las filas que usan un código que no existe en la otra tabla.

## Para qué sirve

Tu tía hornea pasteles por encargo. Apunta cada encargo con el código del cliente, y los nombres están en otra hoja. Vas a entregar un pastel y el código no está en esa hoja. ¿De quién es?

## Idea intuitiva

En el guardarropa de un teatro cuelgan tu abrigo en una percha con número y te dan un papel con el mismo número.

```datos
tablas:
  - nombre: 'papeles'
    columnas: ['persona', 'número']
    filas: [['Eva', '7'], ['Leo', '8'], ['Ana', '9']]
    resaltar: {filas: [2]}
  - nombre: 'perchas ocupadas'
    columnas: ['número', 'abrigo']
    filas: [['7', 'rojo'], ['9', 'gris'], ['10', 'negro']]
descripcion: Los papeles. Eva tiene el 7, Leo el 8 y Ana el 9. Las perchas ocupadas. En la 7, un abrigo rojo. En la 9, uno gris. En la 10, uno negro. Está resaltado el papel de Leo.
```

El papel de Leo lleva a una percha que no está en la lista. Ese es el problema. El abrigo de la percha 10 será de otra persona, y no estorba a nadie.

## Definición precisa

Recuerda: la clave externa de una tabla guarda la clave principal de otra. Hay **integridad referencial** (referential integrity) cuando todos los valores de la clave externa existen en la otra tabla.

Una fila que apunta a algo que no existe es una **fila huérfana** (orphan record).

La regla va en una sola dirección. Cada encargo necesita un cliente que exista. Un cliente sin encargos no rompe nada.

En una hoja, Excel no vigila esto por ti: puedes escribir cualquier código. El control lo pones tú.

## Ejemplo [1] · Comprobar clientes

1. Crea un libro en blanco (Archivo > Nuevo > Libro en blanco; en inglés, File > New > Blank workbook). Haz doble clic en la pestaña Hoja1 (Sheet1), escribe Clientes y pulsa Entrar.
2. Guárdalo con el nombre encargos (Archivo > Guardar como; en inglés, File > Save As). Con el botón para buscar una carpeta (Examinar, Browse), elige la de tus documentos (Documentos, Documents), y pulsa el botón para guardar (Guardar, Save). Usarás encargos.xlsx en otras fichas de este grupo.
3. En la hoja Clientes, escribe la primera tabla, con sus títulos, empezando en A1.
4. Añade una hoja con el botón + (Nueva hoja), a la derecha de las pestañas, y llámala Encargos. Escribe la segunda tabla, también desde A1. Escríbela tal cual, aunque algo te parezca raro.

```datos
tablas:
  - nombre: 'Clientes'
    columnas: ['cliente', 'nombre']
    filas: [['11', 'Rosa'], ['12', 'Iván'], ['13', 'Nora'], ['14', 'Hugo']]
  - nombre: 'Encargos'
    columnas: ['encargo', 'cliente', 'importe']
    filas: [['1', '11', '30'], ['2', '12', '45'], ['3', '11', '20'], ['4', '15', '35'], ['5', '13', '250'], ['6', '12', '40']]
descripcion: La hoja Clientes. 11 Rosa, 12 Iván, 13 Nora y 14 Hugo. La hoja Encargos, con encargo, cliente e importe. 1, 11, 30. 2, 12, 45. 3, 11, 20. 4, 15, 35. 5, 13, 250. 6, 12, 40.
```

5. En D1 de Encargos escribe ¿está? y en D2, esta fórmula. Pulsa Entrar.

```excel
=COUNTIF(Clientes!$A$2:$A$5,B2)
```

COUNTIF (CONTAR.SI) cuenta cuántas veces está el cliente de B2 en la lista de la hoja Clientes. 1 quiere decir que existe y 0, que no. Los signos `$` fijan la lista, y así todas las filas miran las mismas cuatro celdas.

6. Selecciona D2 y arrastra el controlador de relleno, el cuadrito de su esquina, hasta D7.
7. En A9 escribe huérfanas y en B9, `=COUNTIF(D2:D7,0)`. Cuenta los ceros de la columna. Pulsa Entrar y vuelve a seleccionar B9.

### Resultado

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: encargos.xlsx - Excel
  barra-de-formulas: '=COUNTIF(D2:D7,0)'
  pestanas: ['Clientes', 'Encargos']
hoja:
  datos:
    - ['encargo', 'cliente', 'importe', '¿está?']
    - ['1', '11', '30', '1']
    - ['2', '12', '45', '1']
    - ['3', '11', '20', '1']
    - ['4', '15', '35', '0']
    - ['5', '13', '250', '1']
    - ['6', '12', '40', '1']
    - ['', '', '', '']
    - ['huérfanas', '1', '', '']
  desde: A1
  pestana: Clientes
  mostrar: A1:D9
  seleccionar: B9
descripcion: La hoja Encargos del libro encargos.xlsx. En la columna ¿está? hay un 1 en los encargos 1, 2, 3, 5 y 6, y un 0 en el encargo 4, que es del cliente 15. En la fila 9 dice huérfanas y 1. B9 está seleccionada y su fórmula es =COUNTIF(D2:D7,0).
```

Hay una fila huérfana, la del encargo 4: el cliente 15 no existe. La hoja no sabe cuál es el correcto. Buscas en la libreta de tu tía y dice 14, Hugo.

Corrígelo: en B5 escribe 14 y pulsa Entrar. D5 pasa a 1 y B9, a 0. Guarda el libro (Archivo > Guardar).

## Comprueba

Imagina, sin tocar la hoja, que Hugo se muda y borras su fila de Clientes. ¿Qué mostrarían D5 y B9 en Encargos? ¿Qué convendría mirar antes de borrar a un cliente?

### Respuesta

D5 mostraría 0 y B9, 1. El encargo 4 sigue diciendo 14, pero ya no hay ningún cliente 14.

Antes de borrarlo hay que mirar si algún encargo usa su código. Si lo usa, es mejor no borrarlo.

## Error frecuente

Escribir la lista sin los signos `$` y arrastrar: `=COUNTIF(Clientes!A2:A5,B2)`. Con el encargo 4 ya corregido, los encargos 3, 5 y 6 muestran 0, y los tres clientes existen.

La causa: al bajar una fila, la lista también baja. En la fila del encargo 3 ya es A4:A7, que empieza en Nora y deja fuera a Rosa. Fija la lista con `$` y vuelve a arrastrar.

## Para recordar

Una fila huérfana puede quedarse fuera de un reporte sin que nadie lo note.

Cuando encuentres uno, busca el papel o a la persona que lo escribió. No elijas tú el que más se parece.

## Ejercicio

Un centro de barrio tiene estas dos tablas. Hazlo en papel.

```datos
tablas:
  - nombre: 'Talleres'
    columnas: ['código', 'taller']
    filas: [['T1', 'barro'], ['T2', 'vidrio'], ['T3', 'papel']]
  - nombre: 'Inscritos'
    columnas: ['persona', 'código']
    filas: [['Lía', 'T1'], ['Omar', 'T3'], ['Sara', 'T4'], ['Teo', 'T1']]
descripcion: Los talleres. T1 barro, T2 vidrio y T3 papel. Los inscritos. Lía en T1, Omar en T3, Sara en T4 y Teo en T1.
```

1. ¿Qué fila es huérfana?
2. El centro va a quitar un taller de la tabla. ¿Qué filas nuevas quedarían huérfanas si quita T1? ¿Y si quita T2?
3. Las dos tablas están en hojas con su nombre y empiezan en A1. ¿Qué fórmula escribes en C2 de Inscritos, si después la vas a arrastrar?

### Solución

1. La de Sara: T4 no está en la tabla Talleres.
2. Con T1, las de Lía y Teo. Con T2, ninguna: nadie se inscribió en vidrio.
3. `=COUNTIF(Talleres!$A$2:$A$4,B2)`. En la fila de Sara dará 0.

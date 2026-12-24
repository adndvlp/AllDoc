---
titulo: Lista de excepciones
orden: 60
busqueda: [exception report, validar fórmulas, control de errores, filas con problemas, excepciones]
ensena: lista-de-excepciones
terminos: [lista de excepciones, listas de excepciones]
requiere: [analisis-de-datos/excel/control-de-calidad-y-conciliacion/cruzar-dos-listas, analisis-de-datos/excel/matrices-dinamicas/filter, analisis-de-datos/excel/matrices-dinamicas/filter-con-varias-condiciones, analisis-de-datos/excel/edicion-y-pegado/pegado-especial, analisis-de-datos/excel/nulos-tipos-y-errores/iferror, analisis-de-datos/excel/formulas-y-operadores/comparaciones]
referencia: https://learn.microsoft.com/es-es/purview/unified-catalog-data-quality-error-records
---

## Qué aprenderás

A sacar en una lista aparte solo las filas que hay que revisar y a apuntar qué decides con cada una.

## Para qué sirve

El cruce de los encargos tiene siete filas y tres no cuadran. Con siete se ven de un vistazo. Con setecientas, no. Y si corriges según las vas viendo, mañana nadie sabrá qué cambiaste ni por qué.

## Idea intuitiva

En el control del aeropuerto, todas las maletas pasan por una máquina. Solo algunas se apartan:

```datos
tablas:
  - nombre: 'maletas'
    columnas: ['maleta', 'la máquina', 'va a']
    filas: [['azul', 'nada', 'el avión'], ['verde', 'algo raro', 'la mesa'], ['gris', 'nada', 'el avión']]
    resaltar: {filas: [2]}
descripcion: Tres maletas. En la azul la máquina no ve nada y va al avión. En la verde ve algo raro y va a la mesa. En la gris no ve nada y va al avión. Está resaltada la verde.
```

En la mesa una persona abre la maleta, mira y decide. La máquina no tira nada: solo aparta.

## Definición precisa

Una **lista de excepciones** (exception report) contiene solo las filas que no pasaron un control. Sirve para revisarlas y tiene tres reglas:

- **Aparta, no borra:** los datos originales se quedan como están hasta que sepas qué pasó.
- **Dice qué decidiste:** cada fila lleva al lado qué hay que hacer con ella.
- **Avisa si está vacía:** muestra Ninguna. Así sabes que el control se hizo.

## Ejemplo [1] · Separar los encargos que no cuadran

1. Abre encargos.xlsx, añade una hoja y llámala Excepciones. En la fila 1 escribe encargo, lista, banco y diferencia.
2. En A2 escribe esta fórmula y pulsa Entrar. Vuelve a seleccionar A2.

```excel
=FILTER(Cruce!A2:D8,Cruce!D2:D8<>0,"Ninguna")
```

FILTER (FILTRAR) mira la columna diferencia de la hoja Cruce y devuelve las filas donde no vale 0. El signo `<>` quiere decir distinto de, y la palabra falta también es distinta de 0. El último dato es lo que muestra si no hay ninguna.

### Resultado

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: encargos.xlsx - Excel
  barra-de-formulas: '=FILTER(Cruce!A2:D8,Cruce!D2:D8<>0,"Ninguna")'
  pestanas: ['Clientes', 'Encargos', 'Banco', 'Cruce', 'Excepciones']
hoja:
  datos:
    - ['encargo', 'lista', 'banco', 'diferencia']
    - ['2', '45', '54', '-9']
    - ['3', '20', 'falta', 'falta']
    - ['7', 'falta', '15', 'falta']
    - ['', '', '', '']
  desde: A1
  pestana: Excepciones
  mostrar: A1:D5
  seleccionar: A2
descripcion: La hoja Excepciones. Encargo 2, 45, 54, -9. Encargo 3, 20, falta, falta. Encargo 7, falta, 15, falta. A2 está seleccionada y su fórmula es =FILTER(Cruce!A2:D8,Cruce!D2:D8<>0,"Ninguna").
```

De siete filas quedan tres. Las otras cuatro pasaron este control.

Falta apuntar qué haces con cada una. Antes, cambia la fórmula por sus valores: selecciona A2:D4, pulsa Ctrl+C y haz clic en A2. Abre la flecha ▾ del botón Pegar (pestaña Inicio), elige Pegado especial, marca Valores y pulsa el botón de aceptar.

Ahora escribe decisión en E1 y, debajo, lo que decidas. Para saber de quién es un encargo, busca el código del cliente en la hoja Encargos y su nombre en la hoja Clientes:

```datos
tablas:
  - nombre: 'Excepciones'
    columnas: ['encargo', 'decisión']
    filas: [['2', 'devolver 9 a Iván'], ['3', 'recordárselo a Rosa'], ['7', 'preguntar de quién es']]
descripcion: Las decisiones. Encargo 2, devolver 9 a Iván. Encargo 3, recordárselo a Rosa. Encargo 7, preguntar de quién es.
```

Pegar los valores importa. Con la fórmula, la lista cambia sola cuando cambian los datos, pero lo que escribes en la columna E se queda quieto. Guarda el libro.

## Comprueba

Imagina que no pegaste los valores y escribiste las notas junto a la fórmula. Mañana Rosa paga los 20, y en la hoja Cruce el encargo 3 pasa a tener diferencia 0. ¿Qué filas quedan en la lista? ¿Al lado de cuál queda «recordárselo a Rosa»?

### Respuesta

Quedan los encargos 2 y 7. El 7 sube a la fila 3, y al lado tiene ahora «recordárselo a Rosa», que era del 3. En la fila 4 queda «preguntar de quién es», sin ningún encargo. Las notas ya no dicen la verdad.

## Error frecuente

Tapar los errores con un 0. En vez de la fórmula con IF, alguien escribe en la columna diferencia `=IFERROR(B2-C2,0)`. La hoja Cruce queda muy limpia, pero la lista solo muestra el encargo 2.

La causa: en los encargos 3 y 7, restar la palabra falta da un error, `#VALUE!`, y IFERROR (SI.ERROR) lo cambia por 0. Para la lista, 0 es «todo bien». Desaparecen justo las filas más graves. Si quieres quitar un error de la vista, pon una palabra, no un 0.

## Para recordar

Que la lista tenga filas no es un fracaso. Es el control haciendo su trabajo.

Guarda las listas viejas. Si cada mes sale el mismo problema, arregla lo que lo causa.

## Ejercicio

Un hotel cobra entre 10 y 90 por noche. Hazlo en papel.

```datos
tablas:
  - nombre: 'habitaciones'
    columnas: ['habitación', 'precio']
    filas: [['101', '25'], ['102', '2'], ['103', '(vacío)'], ['104', '30'], ['105', '240']]
descripcion: Cinco habitaciones con su precio. 101, 25. 102, 2. 103, vacío. 104, 30. 105, 240.
```

1. ¿Qué habitaciones van a la lista de excepciones?
2. La tabla está en A1:B6 de una hoja. Escribe la fórmula en esa misma hoja, con los dos límites unidos por el signo + y el aviso Ninguna.
3. En la 102, ¿apuntas «cambiar a 20» en la columna decisión?

### Solución

1. La 102, la 103 y la 105.
2. `=FILTER(A2:B6,(B2:B6<10)+(B2:B6>90),"Ninguna")`. La 103 entra sola: al comparar con `<`, Excel toma la celda vacía como 0. COUNTIF, en cambio, se la salta. En la lista verás 0 en su precio.
3. No. Quizá falta un cero o quizá falta otra cifra. Apunta «preguntar en recepción».

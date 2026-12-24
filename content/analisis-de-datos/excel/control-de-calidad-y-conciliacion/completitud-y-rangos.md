---
titulo: Completitud
orden: 40
busqueda: [completeness, valid range, missing, faltantes, celdas vacías, porcentaje completo]
ensena: completitud
terminos: [completitud, campo obligatorio, campos obligatorios]
requiere: [analisis-de-datos/excel/agregaciones/counta-y-countblank, analisis-de-datos/excel/agregaciones/count, analisis-de-datos/excel/nulos-tipos-y-errores/definicion, analisis-de-datos/excel/metricas-de-negocio/porcentaje-y-ratio, analisis-de-datos/excel/modelo-de-datos-y-power-pivot/clave-principal-y-clave-externa, analisis-de-datos/excel/control-de-calidad-y-conciliacion/definicion]
referencia: https://learn.microsoft.com/es-es/purview/unified-catalog-data-quality-rules
---

## Qué aprenderás

A medir qué parte de una columna está llena y a decidir si lo que falta importa.

## Para qué sirve

Vas a repartir las ventas por país. Un cliente no tiene país. Su compra no cabe en ningún país de tu reporte, y eso hay que saberlo antes de entregarlo, no después.

## Idea intuitiva

En la inscripción a una carrera, las casillas con asterisco hay que llenarlas:

```datos
tablas:
  - nombre: 'inscripción de Rui'
    columnas: ['casilla', 'escribió']
    filas: [['nombre *', 'Rui'], ['teléfono *', '(vacío)'], ['apodo', '(vacío)']]
    resaltar: {filas: [2]}
descripcion: La inscripción de Rui. En nombre, con asterisco, escribió Rui. El teléfono, con asterisco, está vacío. El apodo, sin asterisco, también está vacío. Está resaltado el teléfono.
```

Hay dos casillas vacías y solo una es un problema. Sin el teléfono no se le puede avisar si cambia la hora de salida. Sin el apodo se corre igual.

## Definición precisa

La **completitud** (completeness) de una columna es la parte de sus filas que tiene dato:

completitud = celdas con dato ÷ filas

Un **campo obligatorio** (required field) es una columna que no puede quedar vacía para lo que vas a hacer. La misma columna puede serlo en un trabajo y no en otro. La clave principal lo es siempre.

La completitud solo mira si hay algo escrito. No dice si es correcto.

## Ejemplo [1] · Controlar países faltantes

```datos
tablas:
  - nombre: 'Customers, tabla tCustomers'
    columnas: ['name', 'country']
    filas: [['Ana', 'Mexico'], ['Luis', 'Mexico'], ['Marta', 'Spain'], ['Leo', '(vacío)'], ['Eva', 'Mexico']]
    resaltar: {filas: [4]}
descripcion: Los cinco clientes de tCustomers. Ana, Mexico. Luis, Mexico. Marta, Spain. Leo, sin país. Eva, Mexico. Está resaltado Leo.
```

En tCustomers, country es el país del cliente. Quieres saber cuántos faltan y qué parte está llena.

1. En ventas.xlsx, abre Scratch y ve a A2531 con el cuadro de nombres.
2. Escribe la primera fórmula en A2531 y la segunda en A2532. Pulsa Entrar después de cada una y vuelve a seleccionar A2532.

```excel probar
=COUNTBLANK(tCustomers[country])
=COUNTA(tCustomers[country])/ROWS(tCustomers[country])
```

- **COUNTBLANK** (CONTAR.BLANCO) cuenta las celdas vacías.
- **COUNTA** (CONTARA) cuenta las que tienen dato y **ROWS** (FILAS), todas las filas. Al dividir sale la completitud.

### Resultado

```text
1
0.8
```

```interfaz
app: excel
resaltar: [barra-de-formulas, cuadricula]
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=COUNTA(tCustomers[country])/ROWS(tCustomers[country])'
  pestanas: ['Sales', 'SalesCopy', 'Customers', 'Products', 'Targets', 'Leads', 'Scratch', 'Jan', 'Feb']
hoja:
  datos:
    - ['1', '']
    - ['0.8', '']
    - ['', '']
  desde: A2531
  pestana: Scratch
  mostrar: A2531:B2533
  seleccionar: A2532
descripcion: Excel en la hoja Scratch. A2531 muestra 1 y A2532, seleccionada, muestra 0.8. La barra de fórmulas contiene =COUNTA(tCustomers[country])/ROWS(tCustomers[country]).
```

Falta un país, y la columna está llena al 80 %: 4 de 5. Para un reporte por país, country es un campo obligatorio, así que hay que preguntarle a Leo. Para mandarles un correo a todos, no haría falta.

## Comprueba

Tienes 200 clientes. A 10 les falta el teléfono y a 150, el apodo. ¿Qué completitud tiene cada columna? Vas a llamarlos a todos. ¿Cuál de las dos te preocupa?

### Respuesta

- Teléfono: 190 de 200, el 95 %.
- Apodo: 50 de 200, el 25 %.

Te preocupa el teléfono, aunque su porcentaje sea mucho más alto. Para llamar es un campo obligatorio, y a 10 clientes no podrás llamarlos.

## Error frecuente

Llenar los huecos con «sin dato» para que la tabla se vea terminada. Si escribes «sin dato» en el país de Leo, COUNTBLANK da 0 y la completitud sube a 1, el 100 %. Sigues sin saber el país.

La causa: para las dos funciones, «sin dato» es un dato como cualquier otro. Deja la celda vacía. Si la tabla ya te llegó así, cuenta esos textos con `=COUNTIF(tCustomers[country],"sin dato")` y réstalos de lo que da COUNTA antes de dividir.

## Para recordar

Mide la completitud cada vez que te llegue un archivo nuevo. Si ayer era 95 % y hoy es 60 %, pregunta qué cambió al enviarlo.

## Ejercicio

Una veterinaria guarda esta tabla. Hazlo en papel.

```datos
tablas:
  - nombre: 'mascotas'
    columnas: ['mascota', 'peso', 'vacuna']
    filas: [['Luna', '12', '2026-03-02'], ['Toby', '(vacío)', '2026-04-10'], ['Nube', '4', 'pendiente'], ['Rocky', '20', '(vacío)'], ['Kira', '8', '2026-05-21']]
descripcion: Cinco mascotas con su peso y la fecha de su vacuna. Luna, 12, 2026-03-02. Toby, sin peso, 2026-04-10. Nube, 4, pendiente. Rocky, 20, sin nada en vacuna. Kira, 8, 2026-05-21.
```

1. ¿Qué completitud tiene la columna peso?
2. ¿Y vacuna, si la mides con COUNTA?
3. ¿Qué parte de las mascotas tiene de verdad una fecha de vacuna?
4. Para que la columna vacuna dé ese resultado, ¿la medirías con COUNTA o con COUNT (CONTAR)? ¿Por qué?

### Solución

1. 4 de 5, el 80 %. Falta Toby.
2. También 4 de 5, el 80 %: COUNTA cuenta «pendiente».
3. 3 de 5, el 60 %. Nube está pendiente y Rocky, vacío.
4. Con COUNT. Para Excel una fecha es un número y «pendiente», no. Da 3 ÷ 5 = 0.6.

---
titulo: Relleno rápido
orden: 50
ensena: relleno-rapido
terminos: [Relleno rápido]
requiere: [analisis-de-datos/excel/edicion-y-pegado/definicion]
referencia: https://support.microsoft.com/es-es/office/usar-relleno-r%C3%A1pido-en-excel-3f9bcf1e-db93-4890-94a0-1578341f73f7
busqueda: [relleno rápido, flash fill, extraer texto]
---

## Qué aprenderás

A sacar una parte de cada texto escribiendo solo un par de ejemplos.

## Para qué sirve

Leads guarda correos como ana@example.com. Quieres solo el usuario, lo que va antes de @. Son cinco correos, pero podrían ser quinientos.

## Idea intuitiva

Le muestras a Excel el resultado de dos filas y él deduce la regla para las demás. Es como alguien que te ve hacerlo dos veces y sigue solo.

```datos
tablas:
  - nombre: escribes
    columnas: [correo, usuario]
    filas:
      - [ana@example.com, ana]
      - [luis@example.com, luis]
      - [ana@example.com, ""]
      - [eva@example.com, ""]
  - nombre: Relleno rápido
    columnas: [usuario]
    filas: [[ana], [luis], [ana], [eva]]
    resaltar: {filas: [3, 4]}
operacion: seguir el patrón
descripcion: Escribes ana y luis junto a sus correos. Relleno rápido completa los dos usuarios que faltan, ana y eva, que van resaltados.
```

## Definición precisa

Según la ayuda de Excel, **Relleno rápido** (Flash Fill) completa una columna siguiendo el patrón de los ejemplos que escribes. Se ejecuta desde la pestaña Datos. Lo que escribe son textos fijos, no una regla.

## Ejemplo [1] · Extraer usuario de correo

1. Copia B2:B6 de Leads, los correos. En Scratch, escribe O2 en el cuadro de nombres, pulsa Entrar y pega: quedan en O2:O6.
2. Escribe ana en P2 y luis en P3. Mientras escribes luis, Excel puede proponer el resto en gris:

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: luis
  pestanas: [Sales, Customers, Products, Targets, Leads, Scratch]
hoja:
  datos:
    - ['', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '']
    - ['', '', '', '', '', '', '', '', '', '', '', '', '', '', ana@example.com, ana]
    - ['', '', '', '', '', '', '', '', '', '', '', '', '', '', luis@example.com, luis]
    - ['', '', '', '', '', '', '', '', '', '', '', '', '', '', ana@example.com, ana]
    - ['', '', '', '', '', '', '', '', '', '', '', '', '', '', eva@example.com, eva]
    - ['', '', '', '', '', '', '', '', '', '', '', '', '', '', ana@example.com, ana]
  pestana: Scratch
  mostrar: O1:P6
  seleccionar: P3
  propuesta: P4:P6
descripcion: Excel en la hoja Scratch mientras escribes luis en P3. Debajo, en P4:P6, Excel propone en gris ana, eva y ana; Entrar las acepta.
```

3. Si aparece la propuesta, pulsa Entrar para aceptarla.
4. Si no aparece, selecciona P2:P6. En la cinta, pulsa Datos (Data) y luego Relleno rápido.

```interfaz
app: excel-menu
resaltar: boton
valores:
  cinta: [Archivo, Inicio, Insertar, Fórmulas, Datos]
  boton: Relleno rápido
elegir:
  cinta: Datos
descripcion: La pestaña Datos elegida. Debajo, el botón Relleno rápido.
```

### Resultado

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: ana
  pestanas: [Sales, Customers, Products, Targets, Leads, Scratch]
hoja:
  datos:
    - ['', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '']
    - ['', '', '', '', '', '', '', '', '', '', '', '', '', '', ana@example.com, ana]
    - ['', '', '', '', '', '', '', '', '', '', '', '', '', '', luis@example.com, luis]
    - ['', '', '', '', '', '', '', '', '', '', '', '', '', '', ana@example.com, ana]
    - ['', '', '', '', '', '', '', '', '', '', '', '', '', '', eva@example.com, eva]
    - ['', '', '', '', '', '', '', '', '', '', '', '', '', '', ana@example.com, ana]
  pestana: Scratch
  mostrar: O1:P6
  seleccionar: P2:P6
descripcion: Excel en la hoja Scratch después de aceptar con Entrar o con Relleno rápido. La columna O muestra los cinco correos y P2:P6, seleccionadas, muestran ana, luis, ana, eva y ana.
```

P4:P6 se llenan con ana, eva y ana: lo que va antes de @ en cada correo.

## Comprueba

Después cambias O5 a lucia@example.com. ¿Cambia P5?

### Respuesta

No: P5 sigue diciendo eva, porque Relleno rápido escribió textos fijos. Para corregirlo, borra P4:P6 (selecciónalas y pulsa Supr) y vuelve a ejecutarlo.

## Error frecuente

Dar por bueno el resultado sin mirarlo. Relleno rápido deduce una regla y puede equivocarse con un texto distinto, como un correo con punto o guion. Revisa cada fila.

## Para recordar

Un par de ejemplos suele bastar para mostrar el patrón.

Lo que escribe son textos fijos.

Se revisa fila por fila.

## Ejercicio

En R2:R6 de Scratch pegas los nombres de Customers. Quieres sus iniciales en S2:S6. ¿Qué escribes y qué haces después?

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  pestanas: [Sales, Customers, Products, Targets, Leads, Scratch]
hoja:
  datos:
    - ['', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '']
    - ['', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', Ana, '']
    - ['', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', Luis, '']
    - ['', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', Marta, '']
    - ['', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', Leo, '']
    - ['', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', Eva, '']
  pestana: Scratch
  mostrar: R1:S6
  seleccionar: S2
descripcion: Excel en la hoja Scratch. R2:R6 muestran Ana, Luis, Marta, Leo y Eva; la columna S está vacía y S2 seleccionada.
```

### Solución

Escribe A en S2 y L en S3. Acepta la propuesta en gris con Entrar o elige Datos > Relleno rápido. Aparecen M, L y E en S4:S6.

---
titulo: DATE y DATEVALUE
orden: 40
busqueda: [FECHA, FECHANUMERO]
ensena: fecha-desde-texto
terminos: [DATEVALUE, FECHANUMERO, fecha de texto]
referencia: https://support.microsoft.com/es-es/excel/functions/datevalue-function
---

## Qué aprenderás

A distinguir una fecha creada con números de una fecha leída como texto.

## Para qué sirve

Una factura trae tres datos separados y otra trae todo el día escrito en una sola etiqueta. Quieres comprobar si corresponden a la misma fecha.

## Idea intuitiva

Piensa en dos formas de pedir una cita. Puedes indicar el año, el mes y el día uno a uno o presentar una tarjeta que alguien debe interpretar.

```datos
tablas:
  - nombre: dos entradas
    columnas: [entrada, lectura]
    filas: [['2026, 2, 1', 1 de febrero], ['2026-02-01', 1 de febrero]]
    resaltar: {filas: [1]}
descripcion: La primera fila, resaltada, aporta tres números. En la segunda, la práctica lee el texto como año, mes y día. Las dos entradas señalan el 1 de febrero de 2026.
```

## Definición precisa

DATE (FECHA) crea una fecha con tres argumentos numéricos. El día 0 retrocede una jornada desde el día 1 hasta el último día del mes anterior. DATEVALUE (FECHANUMERO) interpreta texto que Excel reconoce como fecha y devuelve su número de serie. El idioma y el orden habitual del día y el mes en tu equipo influyen en los textos que reconoce.

## Ejemplo [1] · Construir el primer día de febrero

1. En A771 de Scratch escribe DATE con 2026 como año, 2 como mes y 1 como día. Los números van separados por comas.

2. Pulsa Entrar y selecciona A771 para comprobar la fecha.

```excel probar
=DATE(2026,2,1)
```

### Resultado

```text
2/1/2026
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=DATE(2026,2,1)'
  pestanas:
    - Sales
    - SalesCopy
    - Customers
    - Products
    - Targets
    - Leads
    - Scratch
    - Jan
    - Feb
hoja:
  datos:
    - [2/1/2026, '']
    - ['', '']
  desde: A771
  pestana: Scratch
  mostrar: A771:B772
  seleccionar: A771
descripcion: En Scratch, tras pulsar Entrar, A771 muestra 2/1/2026. Con A771 seleccionada, la barra de fórmulas muestra =DATE(2026,2,1).
```

La práctica muestra primero el mes, luego el día y finalmente el año. El segundo mes y su primer día aparecen como 2/1/2026.

## Ejemplo [2] · Leer el texto de una factura

1. En A775 de Scratch usa DATEVALUE con el texto completo 2026-02-01 entre comillas. Los guiones separan sus tres partes.

2. Pulsa Entrar y selecciona A775.

```excel probar
=DATEVALUE("2026-02-01")
```

### Resultado

```text
46054
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=DATEVALUE("2026-02-01")'
  pestanas:
    - Sales
    - SalesCopy
    - Customers
    - Products
    - Targets
    - Leads
    - Scratch
    - Jan
    - Feb
hoja:
  datos:
    - ['46054', '']
    - ['', '']
  desde: A775
  pestana: Scratch
  mostrar: A775:B776
  seleccionar: A775
descripcion: En Scratch, tras pulsar Entrar, A775 muestra 46054. Con A775 seleccionada, la barra de fórmulas muestra =DATEVALUE("2026-02-01").
```

La práctica presenta el número de serie 46054. Corresponde al 1 de febrero de 2026. Con `=DATE(2026,2,1)=DATEVALUE("2026-02-01")` se obtiene TRUE y se comprueba que ambas formas guardan el mismo día.

## Comprueba

¿Qué sucede al usar 0 como día en `=DATE(2026,2,0)`? Ten en cuenta que el día 1 empieza febrero.

### Respuesta

Se retrocede un día desde el 1 de febrero y se llega al 31 de enero. DATE ajusta el mes cuando el día rebasa sus límites.

## Error frecuente

`=DATE(2026,2,29)` da el 1 de marzo de 2026. Febrero solo tiene 28 días ese año. Para detectar un dato incorrecto revisa que el mes final coincida con el que pediste.

## Para recordar

Usa los tres componentes si ya los tienes. Cuando recibas texto, comprueba primero cómo lo lee la hoja.

## Ejercicio

Construye el 1 de marzo de 2026 de las dos formas. ¿Cómo compruebas la igualdad sin depender de la presentación?

### Solución

`=DATE(2026,3,1)=DATEVALUE("2026-03-01")` devuelve TRUE en la práctica porque ambos lados tienen el número de serie 46082.

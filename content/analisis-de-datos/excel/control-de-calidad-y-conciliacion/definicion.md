---
titulo: Control de calidad y conciliación
orden: 10
busqueda: [data quality, control totals, reconciliación, calidad de datos, comprobar datos]
ensena: control-de-calidad
terminos: [control de calidad, controles de calidad]
anticipa: [conciliacion]
requiere: [analisis-de-datos/excel/agregaciones/sum, analisis-de-datos/excel/agregaciones-condicionales/sumproduct, analisis-de-datos/excel/tablas-de-excel/definicion]
referencia: https://learn.microsoft.com/es-es/purview/unified-catalog-data-quality
---

## Qué aprenderás

A escribir una cuenta que te avisa cuando tus datos no están bien.

## Para qué sirve

Entregas un reporte con ventas de 2100. Alguien pregunta: «¿Seguro?». Excel no mostró ningún error, pero eso solo dice que pudo hacer la suma. Si alguien escribió 20 en vez de 200, sumó 20.

## Idea intuitiva

Por la mañana suben 30 personas al autobús de una excursión. Antes de volver, la guía cuenta los asientos ocupados.

```datos
tablas:
  - nombre: 'antes de arrancar'
    columnas: ['qué cuenta', 'espera', 'hay']
    filas: [['personas', '30', '29'], ['maletas', '12', '12']]
    resaltar: {filas: [1]}
descripcion: Dos cuentas antes de arrancar. Personas, espera 30 y hay 29. Maletas, espera 12 y hay 12. Está resaltada la de personas.
```

El 30 viene de la lista de la mañana y el 29, de mirar los asientos. Como no coinciden, el autobús no arranca. La cuenta no dice quién falta. Solo dice que hay que buscar.

## Definición precisa

Un **control de calidad** (quality check) es una cuenta que haces solo para saber si tus datos están bien. Tiene tres partes:

- **Una pregunta:** ¿la suma de los importes es correcta?
- **Lo que esperas:** un número al que llegas por otro camino, o el que marca una regla.
- **Lo que hay:** el número que sale de tus datos.

Si los dos números coinciden, el control pasa. Si no, hay algo que buscar antes de usar los datos.

Las fichas que siguen hacen otras preguntas a los datos: qué es cada fila, si los códigos existen, si falta algo, si algún valor es imposible y si dos fuentes dicen lo mismo. La última reúne en una lista lo que haya fallado.

## Ejemplo [1] · Comprobar total

```datos
tablas:
  - nombre: 'Sales, tabla tSales'
    columnas: ['quantity', 'unit_price', 'amount']
    filas: [[2, 100, 200], [1, 300, 300], [2, 300, 600]]
descripcion: Las tres primeras filas de tSales. 2 por 100, amount 200. 1 por 300, amount 300. 2 por 300, amount 600.
```

En tSales, la tabla de pedidos, amount es el importe de cada pedido. Hay otro camino para llegar a él: multiplicar las unidades (quantity) por el precio de cada una (unit_price).

1. Abre ventas.xlsx en Scratch, la hoja de pruebas. Escribe A2521 en el cuadro de nombres y pulsa Entrar.
2. Escribe esta fórmula y pulsa Entrar. Después vuelve a seleccionar A2521.

```excel probar
=SUM(tSales[amount])-SUMPRODUCT(tSales[quantity],tSales[unit_price])
```

- **SUM** (SUMA) suma los importes escritos: lo que hay.
- **SUMPRODUCT** (SUMAPRODUCTO) multiplica cada cantidad por su precio y suma los resultados: lo que esperas.
- El signo menos resta los dos. Así solo tienes que mirar si queda 0.

### Resultado

```text
0
```

```interfaz
app: excel
resaltar: [barra-de-formulas, cuadricula]
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=SUM(tSales[amount])-SUMPRODUCT(tSales[quantity],tSales[unit_price])'
  pestanas: ['Sales', 'SalesCopy', 'Customers', 'Products', 'Targets', 'Leads', 'Scratch', 'Jan', 'Feb']
hoja:
  datos:
    - ['0', '']
    - ['', '']
    - ['', '']
  desde: A2521
  pestana: Scratch
  mostrar: A2521:B2523
  seleccionar: A2521
descripcion: Excel en la hoja Scratch. A2521, seleccionada, muestra 0. La barra de fórmulas contiene =SUM(tSales[amount])-SUMPRODUCT(tSales[quantity],tSales[unit_price]).
```

Los dos caminos llegan a 2100, y la resta da 0. El control pasa.

## Comprueba

Imagina, sin tocar la hoja, que en el pedido 102 alguien escribió 30 en amount en vez de 300. ¿Qué mostraría A2521? ¿Sabrías por ese número qué pedido está mal?

### Respuesta

Mostraría −270. Los importes sumarían 1830 y las multiplicaciones seguirían dando 2100.

No sabrías cuál es. El control dice que a los importes les faltan 270, y para encontrar el pedido hay que mirar fila por fila.

## Error frecuente

Comparar un número consigo mismo. `=SUM(tSales[amount])-SUM(Sales!I2:I9)` da 0 siempre, también si el pedido 102 dice 30.

La causa: tSales[amount] y Sales!I2:I9 son las mismas ocho celdas. Si una está mal, las dos sumas se equivocan igual. Lo que esperas tiene que salir de otros datos.

Para saber si tu control funciona, estropea un dato a propósito y mira si deja de dar 0. Enseguida pulsa Ctrl+Z (Deshacer).

## Nota

Un 0 contesta a una sola pregunta. Si alguien olvidó anotar un pedido entero, falta en las dos sumas y este control pasa igual. Por eso se usan varios.

## Para recordar

Decide qué número esperas antes de mirar el que hay. Al revés, casi cualquiera parece bueno.

## Ejercicio

Una tienda abre la caja con 100 en efectivo. Durante el día cobra 340 en efectivo y paga 60 a un repartidor. Al cerrar, en la caja hay 370.

1. ¿Cuánto esperas encontrar?
2. ¿Pasa el control?
3. La dueña cuenta el dinero otra vez y vuelven a salir 370. ¿Ya está todo bien?

### Solución

1. 100 + 340 − 60 = 380.
2. No pasa: 370 − 380 = −10. Faltan 10.
3. No. Contar dos veces el mismo dinero solo comprueba que los contó bien. Siguen faltando 10, y hay que buscar un pago sin anotar o un cambio mal dado.

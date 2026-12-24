---
titulo: Presupuesto
orden: 50
busqueda: [budget, forecast, desviación, plan de gastos, ingresos y gastos, real contra presupuesto]
ensena: presupuesto
terminos: [presupuesto, presupuestos]
requiere: [analisis-de-datos/excel/funciones-financieras-y-presupuestos/definicion, analisis-de-datos/excel/metricas-de-negocio/cumplimiento-de-meta, analisis-de-datos/excel/referencias/relativas]
referencia: https://learn.microsoft.com/es-es/dynamics365/project-operations/pro/budget/keyconcepts-projectbudget
---

## Qué aprenderás

A comparar el dinero que planeaste con el que hubo y a encontrar dónde está la diferencia.

## Para qué sirve

Para abril contabas con que te quedaran 500 después de vender tus tazas y pagar los gastos. Llega el día 30 y te quedan 350. ¿Qué pasó? ¿Vendiste menos, gastaste más o las dos cosas?

## Idea intuitiva

Vas al mercado con una lista y lo que piensas gastar en cada cosa. Al volver, pones al lado lo que dice el ticket:

```datos
tablas:
  - nombre: 'la lista del mercado'
    columnas: ['cosa', 'pensabas', 'ticket']
    filas: [['pan', '3', '3'], ['fruta', '6', '9'], ['queso', '5', '4']]
    resaltar: {filas: [2]}
descripcion: 'La lista de la compra. Pan: pensabas 3 y el ticket dice 3. Fruta, resaltada: pensabas 6 y dice 9. Queso: pensabas 5 y dice 4.'
```

Pensabas gastar 14 y gastaste 16. Línea por línea se ve el motivo: la fruta costó 3 más, y el queso, 1 menos.

## Definición precisa

Un **presupuesto** (budget) es un plan de dinero para un tiempo: cuánto esperas que entre y cuánto esperas que salga, línea por línea. Se escribe antes de empezar y después no se toca, aunque cambien los precios.

Cuando pasa ese tiempo, al lado se escribe lo real. La **desviación** (variance) de cada línea es la diferencia:

desviación = real − presupuesto

El signo se lee según la línea. Vender de más es bueno; gastar de más, malo.

En un presupuesto es normal escribir los gastos sin el signo menos, porque la línea ya dice que son gastos. La resta se hace en la fórmula de lo que queda.

## Ejemplo [1] · Comparar el plan con lo real

1. En dinero.xlsx añade una hoja con el botón + (Nueva hoja) y llámala Abril. Copia el plan y lo real:

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: dinero.xlsx - Excel
  barra-de-formulas: ''
  pestanas: ['Flujos', 'Bici', 'Fechas', 'Abril']
hoja:
  datos:
    - ['concepto', 'plan', 'real']
    - ['Ventas', '1500', '1400']
    - ['Material', '500', '560']
    - ['Alquiler', '400', '400']
    - ['Luz', '100', '90']
    - ['Queda', '', '']
  desde: A1
  pestana: Abril
  mostrar: A1:C6
  seleccionar: B6
descripcion: La hoja Abril con tres columnas, concepto, plan y real. Ventas, 1500 y 1400. Material, 500 y 560. Alquiler, 400 y 400. Luz, 100 y 90. En la fila 6 pone Queda, con B6 y C6 vacías. B6 está seleccionada.
```

2. En B6 escribe `=B2-SUM(B3:B5)` y pulsa Entrar: las ventas menos la suma de los tres gastos. Vuelve a seleccionar B6 y arrastra el controlador de relleno, el cuadrito de su esquina, hacia la derecha, hasta C6. Al pasar de una columna a la siguiente, la fórmula cambia B por C.
3. En D1 escribe desviación. En D2 escribe `=C2-B2` y pulsa Entrar. Vuelve a seleccionar D2 y arrastra su controlador de relleno hasta D6.

### Resultado

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: dinero.xlsx - Excel
  barra-de-formulas: '=C2-B2'
  pestanas: ['Flujos', 'Bici', 'Fechas', 'Abril']
hoja:
  datos:
    - ['concepto', 'plan', 'real', 'desviación']
    - ['Ventas', '1500', '1400', '-100']
    - ['Material', '500', '560', '60']
    - ['Alquiler', '400', '400', '0']
    - ['Luz', '100', '90', '-10']
    - ['Queda', '500', '350', '-150']
  desde: A1
  pestana: Abril
  mostrar: A1:D6
  seleccionar: D2
descripcion: La hoja Abril completa. Ventas, desviación -100. Material, 60. Alquiler, 0. Luz, -10. Queda, 500 en el plan, 350 en lo real y desviación -150. D2 está seleccionada y su fórmula es =C2-B2.
```

Ahora sabes de dónde salen los 150 que faltan. Vendiste 100 menos y gastaste 60 más en material. La luz costó 10 menos y ayudó un poco: 100 + 60 − 10 = 150. Guarda el libro.

## Comprueba

En mayo usas el mismo presupuesto. Vendes 1700, y gastas 590 en material, 400 en alquiler y 110 en luz. Calcula las desviaciones a mano. ¿Cuáles son malas? ¿Cuánto queda de más o de menos?

### Respuesta

Ventas, +200. Material, +90. Alquiler, 0. Luz, +10. Son malas las de material y luz: son gastos y salieron más altos que el plan.

Quedan 600: 1700 − 1100. Son 100 más que en el plan. La desviación dice cuánto cambió el material, no por qué: puede que hicieras más tazas o que subiera el precio.

## Error frecuente

Sumar todas las desviaciones para saber cuánto falta. `=SUM(D2:D5)` da −50, pero faltan 150.

La causa: en las ventas, un número negativo es malo; en los gastos, es bueno. Al sumarlos juntos, los 60 de más en material parecen dinero ganado. Resta en la fila de lo que queda, como en D6.

## Para recordar

Empieza por la línea que más se alejó del plan, sin mirar si es + o −. Y pregunta también por las buenas: un gasto que no llegó puede ser una factura sin pagar.

## Ejercicio

Organizas una cena para tus amigos. Pensabas juntar 500 y gastar 250 en comida, 120 en música y 100 en el local. Al final juntaste 450 y gastaste 230 en comida, 120 en música y 130 en el local.

1. ¿Cuánto debía sobrar y cuánto sobró?
2. Calcula la desviación de cada línea.
3. ¿Qué dos líneas explican que falte dinero?

### Solución

1. Debían sobrar 30: 500 − 470. Faltaron 30: 450 − 480 = −30.
2. Lo que juntaste, −50. Comida, −20. Música, 0. Local, +30.
3. Juntar 50 menos y pagar 30 más por el local. La comida costó 20 menos y lo suavizó: 50 + 30 − 20 = 60, los 60 que hay entre 30 y −30.

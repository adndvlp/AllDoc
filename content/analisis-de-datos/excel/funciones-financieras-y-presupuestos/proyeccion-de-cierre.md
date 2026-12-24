---
titulo: Proyección de cierre
orden: 55
busqueda: [forecast, previsión, proyección, estimación de cierre, rolling forecast]
ensena: proyeccion-de-cierre
terminos: [proyección de cierre, proyecciones de cierre]
requiere: [analisis-de-datos/excel/funciones-financieras-y-presupuestos/presupuesto-y-forecast, analisis-de-datos/excel/pronosticos-y-analisis-estadistico/definicion, analisis-de-datos/excel/agregaciones/average]
referencia: https://learn.microsoft.com/es-es/dynamics365/fin-ops-core/fin-ops/analytics/column-definitions-financial-reports
---

## Qué aprenderás

A calcular con cuánto acabarás un período cuando aún no ha terminado.

## Para qué sirve

Una tienda planeó vender 1950 entre enero y marzo. Han pasado enero y febrero, y lleva 1200. ¿Llegará? Si espera a que acabe marzo para mirarlo, ya no podrá hacer nada.

## Idea intuitiva

Pensabas tardar 60 minutos en auto. A mitad de camino, el mapa del celular dice que llegarás más tarde. Ha juntado lo que ya has tardado con lo que calcula que falta.

```diagrama
tipo: flujo
nodos:
  - {id: lleva, rotulo: 'Llevas 40 minutos'}
  - {id: falta, rotulo: 'Faltan 35, con este tráfico'}
  - {id: total, rotulo: 'Total: 75 minutos'}
flechas:
  - [lleva, falta, 'esto ya pasó']
  - [falta, total, 'esto se calcula']
descripcion: Tres pasos unidos por flechas. Llevas 40 minutos, que ya pasaron. Faltan 35 con este tráfico, que se calculan. Total, 75 minutos.
```

Tu plan sigue siendo 60. El mapa no lo borra: te dice que vas 15 minutos tarde, a tiempo para avisar.

## Definición precisa

Una **proyección de cierre** (forecast) es el resultado que esperas al final de un período, calculado antes de que acabe:

proyección = lo real hasta hoy + un pronóstico de lo que falta

No es el presupuesto. El presupuesto dice lo que querías y se queda quieto. La proyección dice lo que crees que pasará, y se rehace cada vez que termina un mes. Muchas empresas la llaman *forecast*, la misma palabra inglesa que para un pronóstico. Aquí los separamos: el pronóstico es solo lo que falta; la proyección le suma lo que ya pasó.

Como todo pronóstico, depende de una suposición. Dila siempre junto al número.

## Ejemplo [1] · Cerrar el trimestre

1. Abre ventas.xlsx en la hoja de metas (Targets). Guarda el plan de cada mes en la columna target y lo vendido en la columna actual:

```hoja
datos: excel-ventas@1
pestana: Targets
mostrar: A1:C3
seleccionar: C2:C3
descripcion: La hoja Targets. En la fila 2, enero, el plan es 600 y se vendieron 500. En la fila 3, febrero, el plan es 650 y se vendieron 700. Están seleccionadas C2 y C3, lo vendido.
```

2. El plan de marzo es 700. Ese mes aún no está en la hoja, por eso lo escribes tú en la fórmula. En A2511 de Scratch, la hoja de pruebas, escribe la primera fórmula y pulsa Entrar. Es el presupuesto de los tres meses.
3. En A2512 escribe la segunda. Suma lo vendido en enero y febrero y supone que marzo será como la media de los dos. AVERAGE (PROMEDIO) calcula esa media.

```excel probar
=SUM(Targets!B2:B3)+700
=SUM(Targets!C2:C3)+AVERAGE(Targets!C2:C3)
```

### Resultado

```text
1950
1800
```

```interfaz
app: excel
resaltar: [barra-de-formulas, cuadricula]
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=SUM(Targets!C2:C3)+AVERAGE(Targets!C2:C3)'
  pestanas: ['Sales', 'SalesCopy', 'Customers', 'Products', 'Targets', 'Leads', 'Scratch', 'Jan', 'Feb']
hoja:
  datos:
    - ['1950', '']
    - ['1800', '']
    - ['', '']
  desde: A2511
  pestana: Scratch
  mostrar: A2511:B2513
  seleccionar: A2512
descripcion: Excel en la hoja Scratch. A2511 muestra 1950 y A2512, 1800. A2512 está seleccionada y la barra de fórmulas contiene =SUM(Targets!C2:C3)+AVERAGE(Targets!C2:C3).
```

Lleva 1200 y supone 600 para marzo: 1800. Son 150 menos que el presupuesto. La tienda aún tiene todo marzo para hacer algo.

## Comprueba

El dueño cree que marzo irá según el plan y venderá 700. ¿Qué proyección sale? ¿Cuánto falta para el presupuesto?

### Respuesta

1200 + 700 = 1900. Faltan 50. La parte real es la misma en las dos proyecciones; lo que cambia es la suposición sobre marzo.

## Error frecuente

Cambiar el presupuesto para que coincida. Escribes 1800 donde ponía 1950, restas los dos números y sale 0 en vez de −150. Parece que todo va como se planeó.

La causa: has borrado el número con el que te comparas. Deja el presupuesto en su celda y escribe la proyección en otra.

## Para recordar

Al cerrar cada mes, guarda la proyección que tenías. Si siempre fallas hacia el mismo lado, corrige la suposición.

## Ejercicio

Un café tiene este presupuesto de ventas: 300, 300, 350 y 450 en los cuatro trimestres. El último siempre es el mejor, por las fiestas. En los dos primeros vendió 280 y 260.

1. ¿Cuánto es el presupuesto del año y cuánto lleva vendido?
2. Haz una proyección si lo que falta sale según el presupuesto.
3. Haz otra si los dos trimestres que faltan son como la media de los dos primeros.
4. ¿Cuál de las dos suposiciones te parece peor? ¿Por qué?

### Solución

1. El presupuesto es 1400 y lleva 540.
2. 540 + 350 + 450 = 1340. Faltarían 60.
3. La media es 270. 540 + 270 + 270 = 1080. Faltarían 320.
4. La media: olvida que el último trimestre es el mejor, así que seguramente se queda corta. La otra tampoco es segura, porque hasta ahora el café ha vendido menos de lo previsto.

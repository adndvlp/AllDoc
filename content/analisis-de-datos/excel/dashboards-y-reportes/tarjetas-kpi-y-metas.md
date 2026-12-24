---
titulo: Tarjetas KPI y metas
orden: 20
busqueda: [KPI card, actual target, indicador clave, objetivo]
ensena: tarjeta-de-kpi
terminos: [tarjeta de KPI, tarjetas de KPI, Tarjetas KPI]
requiere: [analisis-de-datos/excel/dashboards-y-reportes/definicion, analisis-de-datos/excel/metricas-de-negocio/cumplimiento-de-meta, analisis-de-datos/excel/formulas-y-operadores/concatenacion-con]
referencia: https://support.microsoft.com/es-es/excel/key-performance-indicators-kpis-in-power-pivot
---

## Qué aprenderás

A mostrar una cifra junto a su meta, para que se entienda sin preguntar.

## Para qué sirve

Tu tablero dice que has vendido 1200. Quien lo mira pregunta: ¿eso es mucho o poco? Con la meta al lado no tendría que preguntarlo.

## Idea intuitiva

El contador de pasos del celular no enseña solo 8800. Dice también que querías llegar a 8000 y que te pasaste un 10 %.

```interfaz
app: excel-tarjeta
resaltar: [nombre, cifra, meta, diferencia]
valores:
  nombre: 'Pasos, hoy'
  cifra: '8800'
  meta: 'Meta: 8000'
  diferencia: '+10 %'
descripcion: 'Una tarjeta con cuatro partes resaltadas. Arriba, el nombre y el periodo: pasos, hoy. En el centro, en grande, la cifra: 8800. Abajo a la izquierda, la meta: 8000. Abajo a la derecha, la diferencia: +10 %.'
```

## Definición precisa

Una **tarjeta de KPI** es un recuadro con una sola métrica y con lo que hace falta para valorarla. KPI son las siglas en inglés de indicador clave: una métrica que has decidido vigilar. La tarjeta tiene cuatro partes:

- Nombre y periodo: qué se cuenta y de cuándo.
- Cifra: el resultado, en grande.
- Meta: adónde querías llegar.
- Diferencia: a qué distancia quedaste de la meta. En una tarjeta suele ir en porcentaje: cifra ÷ meta − 1.

Ese porcentaje es el cumplimiento de meta menos 100. Un cumplimiento del 110 % es una diferencia de +10 %, y uno del 90 %, de −10 %. En Excel, una tarjeta puede ser un grupo de celdas juntas y nada más.

## Ejemplo [1] · Tarjeta de febrero

1. En tablero.xlsx, mira la hoja de metas (Targets). Febrero está en la fila 3. En B3 está la meta (target) y en C3, lo que se vendió (actual), contando solo pedidos completados:

```hoja
datos: excel-ventas@1
pestana: Targets
mostrar: A1:C3
seleccionar: B3:C3
descripcion: La hoja Targets. En la fila 3, febrero, B3 guarda la meta, 650, y C3 guarda la venta real, 700. En la fila 2, enero, la meta es 600 y la venta, 500.
```

2. Vuelve a la hoja Tablero. En E4 escribe el nombre y el periodo: Vendido en febrero.
3. En E5 escribe `=Targets!C3`, la cifra. Pulsa Entrar después de cada fórmula.
4. En E6 escribe `="Meta: "&Targets!B3`. El signo & une el texto con el número. Deja un espacio antes de cerrar las comillas, para que no queden pegados.
5. En E7 escribe la diferencia, `=E5/Targets!B3-1`. La meta se vuelve a leer en Targets porque E6 es ahora un texto, y con un texto no se puede dividir. Selecciona otra vez E7 y pulsa el botón % de la cinta (pestaña Inicio, Home).

### Resultado

```interfaz
app: excel
resaltar: [barra-de-formulas, cuadricula]
valores:
  barra-de-titulo: tablero.xlsx - Excel
  barra-de-formulas: '=E5/Targets!B3-1'
  pestanas: ['Tablero', 'Sales', 'SalesCopy', 'Customers', 'Products', 'Targets', 'Leads', 'Scratch', 'Jan', 'Feb']
hoja:
  datos:
    - ['Vendido en febrero', '']
    - ['700', '']
    - ['Meta: 650', '']
    - ['8%', '']
  desde: E4
  pestana: Tablero
  mostrar: E4:F7
  seleccionar: E7
descripcion: 'Las celdas de la tarjeta, en la columna E de la hoja Tablero. E4 dice Vendido en febrero, E5 dice 700, E6 dice Meta: 650 y E7, seleccionada, 8%. La barra de fórmulas contiene =E5/Targets!B3-1.'
```

Febrero quedó un 8 % por encima de su meta. Excel no escribe el signo más: si no hay un menos delante, te pasaste. El número sin redondear tanto es +7.69 %: 700 ÷ 650 = 1.0769, y al restar 1 queda 0.0769.

La cifra todavía se ve pequeña. El tamaño lo cambiarás más adelante, en este mismo grupo de fichas.

## Comprueba

En enero se vendió 500 y la meta era 600. ¿Qué diría cada una de las cuatro partes en la tarjeta de enero?

### Respuesta

- Nombre: Vendido en enero.
- Cifra: 500.
- Meta: 600.
- Diferencia: −17 %, porque 500 ÷ 600 − 1 = −0.1667. El signo menos avisa de que no se llegó.

## Error frecuente

Comparar la cifra con la meta de otra cosa. Si en E5 sumas todos los pedidos de febrero, sale 1000, y E7 presume de un 54 % por encima de la meta (1000 ÷ 650 − 1).

La causa: ese 1000 incluye un pedido pendiente de 300, y la meta es de ventas completadas. No confundas ventas totales con ventas completadas. La cifra y la meta tienen que contar lo mismo y en el mismo periodo. Aquí son 700 y 650.

## Para recordar

Lee la tarjeta en voz alta. Si no te sale una frase completa, le falta una parte.

¿No hay meta? Pon en su lugar la cifra del mes pasado, con su nombre: Mes anterior.

## Ejercicio

La tarjeta de lo vendido, en la columna A, todavía no tiene meta. Su cifra, 1200, junta enero y febrero. Las metas de esos dos meses están en B2 y B3 de la hoja Targets: 600 y 650.

1. En A6 pon la meta de los dos meses juntos, con la palabra Meta delante, como en E6.
2. En A7 pon la diferencia, con el botón %.

¿Qué dice ahora la tarjeta? ¿Les pondrías también una meta a los pedidos y al ticket promedio?

Deja A6 y A7 como te queden. Las usarás más adelante.

### Solución

- A6: `="Meta: "&SUM(Targets!B2:B3)` da Meta: 1250.
- A7: `=A5/SUM(Targets!B2:B3)-1` da -4%, porque 1200 ÷ 1250 = 0.96.

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: tablero.xlsx - Excel
  barra-de-formulas: '=A5/SUM(Targets!B2:B3)-1'
  pestanas: ['Tablero', 'Sales', 'SalesCopy', 'Customers', 'Products', 'Targets', 'Leads', 'Scratch', 'Jan', 'Feb']
hoja:
  datos:
    - ['Vendido', 'Pedidos']
    - ['1200', '6']
    - ['Meta: 1250', '']
    - ['-4%', '']
  desde: A4
  pestana: Tablero
  mostrar: A4:B7
  seleccionar: A7
descripcion: 'Las dos primeras tarjetas de la hoja Tablero. La de lo vendido dice 1200, Meta: 1250 y -4%. La de los pedidos dice 6 y no tiene meta. Está seleccionada A7, y su fórmula es =A5/SUM(Targets!B2:B3)-1.'
```

A la suma de los dos meses le faltó un 4 % para llegar.

A los pedidos y al ticket promedio, no. En el libro no hay ninguna meta para ellos, porque nadie la ha decidido. Si te la inventas, la tarjeta dirá que vas bien o mal sin motivo.

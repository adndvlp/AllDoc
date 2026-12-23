---
titulo: TODAY y NOW
orden: 20
busqueda: [HOY, AHORA, fecha sistema]
ensena: reloj-fecha
terminos: [TODAY, HOY, NOW, AHORA]
referencia: https://support.microsoft.com/es-es/excel/functions/today-function
---

## Qué aprenderás

A distinguir la fecha actual del instante que incluye también la hora.

## Para qué sirve

En la portada del informe necesitas el día de consulta. Para mostrar la hora de consulta también necesitas el reloj.

## Idea intuitiva

Imagina un calendario con un reloj al lado. El calendario conserva el mismo día mientras la manecilla avanza.

```datos
tablas:
  - nombre: un día de ejemplo
    columnas: [momento, valor de fecha y hora]
    filas: [[inicio, '46058'], [mediodía, '46058.5']]
    resaltar: {filas: [2]}
descripcion: Al empezar el 5 de febrero de 2026 el valor es 46058. A mediodía, en la fila resaltada, se ha añadido medio día y la parte entera sigue igual.
```

## Definición precisa

TODAY (HOY) devuelve la fecha actual. NOW (AHORA) incluye también la hora. Se escriben con paréntesis vacíos. Se actualizan al recalcular la hoja, es decir, cuando Excel vuelve a obtener los resultados de las fórmulas. INT quita la fracción de día correspondiente a la hora para conservar solo la fecha.

## Ejemplo [1] · Comprobar la fecha del reloj

1. En A751 de Scratch escribe la comparación. A la izquierda coloca la fecha de hoy. A la derecha toma el entero del instante actual. Usa los dos pares de paréntesis vacíos que se muestran.

2. Pulsa Entrar y vuelve a A751. La fecha real depende del día del cálculo.

```excel probar
=TODAY()=INT(NOW())
```

### Resultado

```text
TRUE
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=TODAY()=INT(NOW())'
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
    - ['TRUE', '']
    - ['', '']
  desde: A751
  pestana: Scratch
  mostrar: A751:B752
  seleccionar: A751
descripcion: En Scratch, tras pulsar Entrar, A751 muestra TRUE. Con A751 seleccionada, la barra de fórmulas muestra =TODAY()=INT(NOW()).
```

La parte entera de la fecha con hora coincide con el día del mismo reloj. Por eso la comparación devuelve TRUE al recalcular la hoja, incluso en otro día.

## Comprueba

A mediodía, ¿coincidirían ambos números si quitaras INT?

### Respuesta

No. Al valor de hoy se le suma medio día en NOW. En el ejemplo, 46058 y 46058.5 son diferentes.

## Error frecuente

Si dejas `=TODAY()` como fecha de entrega histórica, al recalcular otro día se mostrará la fecha nueva. Para conservar una fecha concreta, escríbela con DATE y valores fijos.

## Para recordar

Usa el reloj para saber cuándo consultas el informe y una fecha fija para registrar cuándo ocurrió un pedido.

## Ejercicio

Un informe se emitió el 5 de enero de 2026. Escribe una fórmula para su fecha de emisión y otra para ver el instante en que lo consultas.

### Solución

`=DATE(2026,1,5)` conserva el día de emisión. `=NOW()` toma la fecha y la hora del reloj cuando se calcula la hoja.

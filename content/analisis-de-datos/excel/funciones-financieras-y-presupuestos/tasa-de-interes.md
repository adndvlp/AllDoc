---
titulo: Tasa de interés
orden: 15
busqueda: [interest rate, tasa anual, tasa mensual, tipo de interés, tasa efectiva, TNA, TEA]
ensena: tasa-de-interes
terminos: [tasa de interés, tasas de interés]
requiere: [analisis-de-datos/excel/formulas-y-operadores/operadores-aritmeticos]
referencia: https://support.microsoft.com/es-es/office/uso-de-f%C3%B3rmulas-de-excel-para-calcular-pagos-y-ahorros-11cb708f-c137-4ef8-bcf3-5137aaeb4b20
---

## Qué aprenderás

A pasar una tasa de un año a la de un mes y a calcular cuánto cuesta un préstamo ese mes.

## Para qué sirve

Quieres comprar el horno de 1200 y no tienes el dinero. El banco te lo presta «al 12 % anual» y se lo devolverás mes a mes. ¿Cuánto te cobra por el primer mes? El 12 % de 1200 son 144, pero eso es lo de un año entero.

## Idea intuitiva

El dinero prestado se alquila, como una bici. Nadie dice «la bici cuesta 5». Dice «5 la hora», porque el precio de un alquiler no se entiende sin su tiempo.

```datos
tablas:
  - nombre: 'precios de alquiler'
    columnas: ['qué alquilas', 'precio', 'cada']
    filas: [['una bici', '5', 'hora'], ['un auto', '40', 'día'], ['100 de dinero', '12', 'año']]
    resaltar: {filas: [3]}
descripcion: Tres alquileres con su precio y su tiempo. Una bici, 5 cada hora. Un auto, 40 cada día. 100 de dinero, 12 cada año. Está resaltado el último.
```

Si tienes la bici tres horas, pagas 15. Con el dinero pasa igual: medio año cuesta la mitad que un año.

## Definición precisa

El **interés** es lo que se paga por usar dinero de otro. La **tasa de interés** (interest rate) es ese pago en porcentaje y por un tiempo. «12 % anual» quiere decir que cada 100 prestados cuestan 12 al año.

Una tasa tiene, por tanto, dos partes: el porcentaje y el tiempo al que se refiere, que es su **período**. El período de «12 % anual» es un año. Para saber lo que pagas cada mes, necesitas una tasa cuyo período sea un mes. La ayuda de Excel la saca dividiendo la tasa anual entre los 12 meses:

tasa mensual = tasa anual ÷ 12

## Ejemplo [1] · El interés del primer mes

1. Abre ventas.xlsx en Scratch, la hoja de pruebas. Escribe A2481 en el cuadro de nombres y pulsa Entrar.
2. Escribe la primera fórmula de abajo y pulsa Entrar. Reparte el 12 % entre los 12 meses.
3. En A2482 escribe la segunda y pulsa Entrar. Es el interés de un año, `1200*12%`, dividido entre 12.

```excel probar
=12%/12
=1200*12%/12
```

### Resultado

```text
0.01
12
```

```interfaz
app: excel
resaltar: [barra-de-formulas, cuadricula]
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=1200*12%/12'
  pestanas: ['Sales', 'SalesCopy', 'Customers', 'Products', 'Targets', 'Leads', 'Scratch', 'Jan', 'Feb']
hoja:
  datos:
    - ['0.01', '']
    - ['12', '']
    - ['', '']
  desde: A2481
  pestana: Scratch
  mostrar: A2481:B2483
  seleccionar: A2482
descripcion: Excel en la hoja Scratch. A2481 muestra 0.01 y A2482, 12. A2482 está seleccionada y la barra de fórmulas contiene =1200*12%/12.
```

0.01 es el 1 %: tu Excel puede mostrarlo de una forma o de la otra. El primer mes debes 1200 y el banco te cobra 12, el 1 % de lo que debes.

## Comprueba

Te prestan 500 al 24 % anual y pagas cada mes. ¿Cuánto interés pagas el primer mes? ¿Y si pagaras cada tres meses, cuánto sería el primer pago de interés?

### Respuesta

- Cada mes: la tasa es 24 % ÷ 12 = 2 %, y el 2 % de 500 son 10.
- Cada tres meses: en un año hay cuatro períodos. La tasa es 24 % ÷ 4 = 6 %, y el 6 % de 500 son 30.

## Error frecuente

Usar la tasa del año para un mes. `=1200*12%` da 144, y parece que el banco cobra 144 el primer mes. A ese paso, en un año pagarías 1728 de interés por un préstamo de 1200.

La causa: el 12 % es de un año y el pago es de un mes. Divide entre 12.

## Nota

Si llega el día de pagar el interés y no lo pagas, se suma a la deuda, y el mes siguiente también paga interés. Al 1 % mensual, 100 se convierten en 112.68 al cabo de un año, no en 112. Algunos bancos anuncian esa otra tasa, 12.68 %, y la llaman tasa efectiva anual. Esa no se divide entre 12. La que se divide se llama tasa nominal. Pregunta cuál te están dando.

## Para recordar

Escribe siempre la tasa con su apellido: «1 % mensual», nunca «1 %» a secas.

## Ejercicio

Dos tiendas te prestan 800, que devolverás mes a mes. La primera cobra el 18 % anual. La segunda cobra «solo el 2 %» y, en letra pequeña, mensual.

1. ¿Qué tasa mensual tiene la primera?
2. ¿Cuánto interés cobra cada una el primer mes?
3. La primera anuncia su tasa por año. ¿Cuál sería la de la segunda, sacada de la misma forma?

### Solución

1. 18 % ÷ 12 = 1.5 % mensual.
2. La primera, el 1.5 % de 800: 12. La segunda, el 2 % de 800: 16.
3. 2 % × 12 = 24 % anual. El 2 % parecía menor que el 18 %, pero es la tienda más cara.

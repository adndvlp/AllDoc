---
titulo: Funciones numéricas
orden: 10
busqueda: [round, math, redondear]
ensena: redondeo
terminos: [redondeo, redondear, función numérica, funciones numéricas]
anticipa: [funcion-round]
referencia: https://support.microsoft.com/es-es/excel/functions/round-function
---

## Qué aprenderás

A elegir cuántas cifras decimales conservar al calcular un importe.

## Para qué sirve

Tres personas comparten una cuenta de 100 pesos. Al dividir, los treses después del punto no terminan. Necesitas indicar una cantidad que puedas cobrar en centavos.

## Idea intuitiva

Imagina las dos cantidades posibles más cercanas. Entre 33.33 y 33.34, el reparto exacto queda más cerca de la primera.

```datos
tablas:
  - nombre: tres pagos iguales
    columnas: [cada pago, total]
    filas: [['33.33', '99.99'], ['33.34', '100.02']]
    resaltar: {filas: [1]}
descripcion: Con 33.33 por persona falta un centavo para 100. Con 33.34 sobran dos. La primera opción, resaltada, es la más cercana.
```

## Definición precisa

**Redondear** es aproximar un número a una precisión elegida, por ejemplo a dos cifras después del punto. Con la función ROUND (REDONDEAR) el primer argumento es el número y el segundo indica cuántos decimales conservar si es positivo. El resultado se puede usar en otros cálculos.

## Ejemplo [1] · Repartir una cuenta en centavos

1. En Scratch, la hoja de práctica, selecciona A611. Escribe la fórmula de abajo. La barra `/` divide 100 entre 3. Después de la coma, el 2 indica dos cifras decimales porque un peso tiene cien centavos.

```excel probar
=ROUND(100/3,2)
```

2. Pulsa Entrar y selecciona A611 para comparar el pago con la fórmula.

### Resultado

```text
33.33
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=ROUND(100/3,2)'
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
    - ['33.33', '']
    - ['', '']
  desde: A611
  pestana: Scratch
  mostrar: A611:B612
  seleccionar: A611
descripcion: En Scratch, tras pulsar Entrar, A611 muestra 33.33. Con A611 seleccionada, la barra de fórmulas muestra =ROUND(100/3,2).
```

100 entre 3 empieza por 33.333. La tercera cifra decimal es 3. Al ser menor que 5, se conservan los dos primeros decimales sin subir el último. El pago queda en 33.33.

## Comprueba

Si todos pagan lo mismo, ¿alcanza para cubrir la cuenta? ¿Cómo la completarías?

### Respuesta

Los tres pagos suman 99.99. Faltaría un centavo. Con dos pagos de 33.33 y uno de 33.34 se llega a 100.

## Error frecuente

Mostrar dos decimales en el formato de número solo cambia la apariencia. Con `=100/3*3` se recuperan 100, mientras que `=ROUND(100/3,2)*3` da 99.99. Redondea dentro de la fórmula si quieres usar el importe cobrado.

## Nota

En la práctica web la primera fórmula se escribe en A1 de Scratch. Si hay más, se colocan en A11 y A21. Las direcciones de los pasos permiten conservar cada ejemplo en tu libro de Excel.

## Para recordar

Decide en qué momento se fijan los centavos. El momento puede cambiar el total.

## Ejercicio

Cuatro personas reparten 37 pesos por igual. ¿Cómo calculas el importe de cada pago con dos decimales y compruebas el total?

### Solución

`=ROUND(37/4,2)` devuelve 9.25. Al multiplicar por cuatro se obtienen exactamente 37 pesos.

---
titulo: TIME, HOUR y MINUTE
orden: 90
busqueda: [TIEMPO, HORA, MINUTO]
ensena: hora-del-dia
terminos: [TIME, NSHORA, HOUR, MINUTE, MINUTO, hora del día]
referencia: https://support.microsoft.com/es-es/excel/functions/time-function
---

## Qué aprenderás

A construir una hora y convertir la diferencia entre dos momentos del mismo día en horas.

## Para qué sirve

Una reunión empezó a las nueve de la mañana y acabó a las diez y media. Necesitas comunicar la duración como una cantidad de horas.

## Idea intuitiva

Piensa en un día dividido en 24 partes iguales. De las nueve a las diez consumes una parte y hasta las diez y media consumes media parte más.

```datos
tablas:
  - nombre: reunión
    columnas: [momento, hora, minuto]
    filas: [[inicio, '9', '0'], [fin, '10', '30']]
    resaltar: {filas: [2]}
descripcion: Entre las nueve y las diez transcurre una hora. Hasta el final resaltado pasan treinta minutos más, la mitad de otra hora.
```

## Definición precisa

La función TIME (NSHORA) recibe tres argumentos, horas, minutos y segundos. Expresa esa hora del día como una fracción de 24 horas. HOUR (HORA) obtiene la parte de horas y MINUTE (MINUTO) la de minutos. Una hora tiene 60 minutos.

## Ejemplo [1] · Calcular la duración de una reunión

1. En A821 de Scratch crea la hora final con 10, 30 y 0. Resta la inicial con 9, 0 y 0. Los ceros finales significan cero segundos.

2. Encierra la resta entre paréntesis y multiplica por 24 para pasar de días a horas. Pulsa Entrar y selecciona A821.

```excel probar
=(TIME(10,30,0)-TIME(9,0,0))*24
```

### Resultado

```text
1.5
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=(TIME(10,30,0)-TIME(9,0,0))*24'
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
    - ['1.5', '']
    - ['', '']
  desde: A821
  pestana: Scratch
  mostrar: A821:B822
  seleccionar: A821
descripcion: En Scratch, tras pulsar Entrar, A821 muestra 1.5. Con A821 seleccionada, la barra de fórmulas muestra =(TIME(10,30,0)-TIME(9,0,0))*24.
```

La diferencia es 0.0625 de un día. Al multiplicarla por 24 se obtienen 1.5 horas. La parte 0.5 equivale a 30 minutos porque 0.5 por 60 es 30.

## Comprueba

¿Cuánto dan HOUR y MINUTE si ambas reciben `TIME(10,30,0)`?

### Respuesta

HOUR devuelve 10 y MINUTE devuelve 30. Cada una extrae su parte de la hora final.

## Error frecuente

Si omites la multiplicación por 24 obtienes 0.0625 y podrías interpretarlo como horas. Anota primero que la resta viene en días y convierte la unidad.

## Para recordar

Resta los dos momentos con la misma unidad y después expresa la duración en la que te pidan.

## Ejercicio

Una llamada del mismo día duró desde las diez y media hasta las doce y cuarto. Calcula su duración en horas.

### Solución

`=(TIME(12,15,0)-TIME(10,30,0))*24` da 1.75. Son 105 minutos, y 105 entre 60 equivale a una hora y tres cuartos.

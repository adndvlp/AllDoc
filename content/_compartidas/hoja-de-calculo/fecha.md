---
titulo: Fecha como número
ensena: fecha-como-numero
terminos: [número de serie, números de serie]
referencia: https://support.microsoft.com/es-es/office/fecha-funci%C3%B3n-fecha-e36c0c8c-4104-49da-ab83-82328b832349
busqueda: [fecha, número de serie, días entre fechas]
---

## Qué aprenderás

A reconocer que una hoja guarda cada fecha como un número de días.

## Para qué sirve

Para saber cuántos días pasan entre dos pedidos, la hoja tiene que poder restar fechas. Solo puede hacerlo si cada fecha es un número.

## Idea intuitiva

La hoja numera los días uno tras otro, como las páginas de un calendario muy largo. Ese número es el **número de serie** de la fecha, y el formato de fecha lo muestra como día, mes y año.

```datos
tablas:
  - nombre: cómo se ve
    columnas: [fecha]
    filas: [[5 de enero de 2026], [6 de enero de 2026], [10 de enero de 2026]]
  - nombre: número de serie
    columnas: [número]
    filas: [[46027], [46028], [46032]]
operacion: mostrar el número que guarda la hoja
descripcion: El 5 de enero de 2026 es el número 46027, el 6 de enero es el 46028 y el 10 de enero, el 46032. Un día más es un número más.
```

## Definición precisa

Una hoja de cálculo guarda cada fecha como un número de serie: la cantidad de días contados desde una fecha de inicio. Según la ayuda de Excel, así las fechas pueden usarse en cálculos. El formato de fecha muestra ese número como día, mes y año.

## Ejemplo [1] · Ver el número de una fecha

La celda B2 guarda la fecha del pedido 101, el 5 de enero de 2026. Le quitas el formato de fecha para ver su número.

```hoja
datos:
  - [Pedido, Fecha]
  - [101, 46027]
pestana: Pedidos
mostrar: A1:B2
seleccionar: B2
descripcion: Sin formato de fecha, la celda B2 muestra 46027, el número de serie del 5 de enero de 2026.
```

### Resultado

Se ve 46027. Es la misma fecha: solo cambió cómo se muestra.

## Comprueba

Si el 5 de enero de 2026 es el 46027, ¿qué número es el 6 de enero?

### Respuesta

46028: un día después es un número más.

## Error frecuente

Ver un número como 46027 donde esperabas una fecha y creer que se perdió. La fecha sigue ahí: la celda solo perdió su formato de fecha.

## Para recordar

Detrás de cada fecha hay un número de días.

Un día más es un número más, así que las fechas se pueden restar.

## Ejercicio

El pedido 101 es del 5 de enero de 2026 (46027) y el 102, del 10 de enero (46032). ¿Cuántos días los separan?

### Solución

5 días: 46032 − 46027 = 5.

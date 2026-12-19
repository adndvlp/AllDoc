---
titulo: Porcentaje
ensena: porcentaje
terminos: [formato Porcentaje]
referencia: https://support.microsoft.com/es-es/office/formatos-de-n%C3%BAmero-disponibles-en-excel-0afe8f52-97db-41f1-b972-4b46e9f1e8d2
busqueda: [porcentaje, por ciento, proporción]
---

## Qué aprenderás

A escribir un porcentaje en una hoja y a saber qué número guarda.

## Para qué sirve

Si 1 de cada 4 pedidos se cancela, quieres leerlo como 25%. Pero la hoja calcula con números, así que necesitas saber qué número hay detrás.

## Idea intuitiva

25% significa 25 de cada 100: 25 ÷ 100 = 0.25. La hoja guarda 0.25, y el formato Porcentaje lo muestra como 25%.

```datos
tablas:
  - nombre: valor guardado
    columnas: [valor]
    filas: [[0.25], [0.5], [1]]
  - nombre: cómo se ve
    columnas: [valor]
    filas: [[25%], [50%], [100%]]
operacion: aplicar el formato Porcentaje
descripcion: Los valores guardados 0.25, 0.5 y 1 se ven como 25%, 50% y 100% con el formato Porcentaje.
```

## Definición precisa

Según la ayuda de Excel, el formato Porcentaje multiplica el valor de la celda por 100 y muestra el resultado con el símbolo %. Es un formato de número, así que el valor guardado no cambia.

## Ejemplo [1] · Mostrar una proporción

Una celda guarda 0.25 y tiene el formato Porcentaje.

```hoja
datos:
  - [Cancelados]
  - [25%]
pestana: Resumen
mostrar: A1:A2
seleccionar: A2
descripcion: La celda A2 de la hoja Resumen guarda 0.25 y, con el formato Porcentaje, se ve como 25%.
```

### Resultado

Se ve 25%: 0.25 × 100 = 25, con el símbolo %.

## Comprueba

Una celda guarda 0.08 y tiene el formato Porcentaje. ¿Cómo se ve?

### Respuesta

8%, porque 0.08 × 100 = 8.

## Error frecuente

Escribir 25 y aplicar el formato Porcentaje esperando ver 25%: se ve 2500%, porque el formato multiplica por 100. Para ver 25% hay que guardar 0.25.

## Para recordar

Un porcentaje es una parte de 100: 25% equivale a 0.25.

El formato multiplica por 100 solo al mostrar.

## Ejercicio

¿Cómo se ven 0.75 y 0.3 con el formato Porcentaje? ¿Qué número guardarías para ver 10%?

### Solución

75% y 30%. Para ver 10% guardas 0.1, porque 0.1 × 100 = 10.

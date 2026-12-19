---
titulo: El doble de un precio
orden: 20
busqueda: [precio, dos unidades]
ensena: doble-de-un-precio
terminos: [doble de un precio]
referencia: https://dle.rae.es/doble
---

## Qué aprenderás

A calcular cuánto pagas por dos objetos que tienen el mismo precio.

## Para qué sirve

Cuando compras dos unidades de algo, necesitas saber cuánto dinero llevar antes de llegar a la caja.

## Idea intuitiva

El doble de un precio es lo que pagas por dos unidades si cada una cuesta lo mismo.

```grafica
tipo: barras
titulo: Pesos que pagas por una y por dos libretas
valores:
  - [Una libreta, 15]
  - [Dos libretas, 30]
```

La barra de dos libretas mide el doble porque pagas dos veces el mismo precio.

## Definición precisa

El doble de un precio es la suma de ese precio consigo mismo. Equivale a multiplicar el precio por 2.

## Ejemplo

Una libreta cuesta 15 pesos. ¿Cuánto cuestan dos?

```datos
tablas:
  - nombre: compra
    columnas: [Compra, Suma, Total]
    filas:
      - [Una libreta, '15', 15 pesos]
      - [Dos libretas, 15 + 15, 30 pesos]
    resaltar: {filas: [2]}
descripcion: La segunda fila suma dos veces el precio de una libreta y llega a 30 pesos.
```

### Resultado

Pagas 30 pesos. El primer 15 corresponde a una libreta y el segundo a la otra.

## Comprueba

Un lápiz cuesta 7 pesos. ¿Cuánto pagas por dos lápices?

### Respuesta

14 pesos, porque 7 + 7 = 14.

## Error frecuente

Sumar 2 al precio: 15 + 2 = 17 pesos. Ese cálculo añade dos pesos, no una segunda libreta. Suma el precio completo dos veces: 15 + 15 = 30.

## Para recordar

Para duplicar un importe, súmalo consigo mismo.

## Ejercicio

Si la libreta cuesta 20 pesos, ¿cuánto pagarías por dos?

### Solución

40 pesos. Cada libreta cuesta 20, así que 20 + 20 = 40.

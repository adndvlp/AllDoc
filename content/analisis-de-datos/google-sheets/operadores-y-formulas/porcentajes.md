---
titulo: Porcentajes
orden: 50
ensena: operador-de-porcentaje
terminos: [operador de porcentaje]
referencia: https://support.google.com/docs/answer/3093982?hl=es-419
busqueda: [Porcentajes, descontar 20%, descuento, aumento, calcular el porcentaje de una cantidad, signo %]
requiere: [analisis-de-datos/google-sheets/tipos-y-formatos/porcentaje, analisis-de-datos/google-sheets/operadores-y-formulas/prioridad-y-parentesis]
---

## Qué aprenderás

A sacar un porcentaje de una cantidad y a descontarlo o aumentarlo en una sola fórmula.

## Para qué sirve

El pedido 101 cuesta 200 y el cliente tiene un descuento del 20%. Quieres saber cuánto paga, y poder repetir la cuenta con otros pedidos.

## Idea intuitiva

El importe completo es el 100%, como una pizza entera. Si quitas el 20%, queda el 80%. No hace falta calcular lo que quitas: basta con tomar la parte que queda.

```datos
tablas:
  - nombre: un importe de 200
    columnas: [parte, porcentaje, son]
    filas:
      - [se descuenta, 20%, '40']
      - [se paga, 80%, '160']
      - [completo, 100%, '200']
    resaltar: {filas: [2]}
descripcion: De un importe de 200, el 20% que se descuenta son 40 y el 80% que se paga, resaltado, son 160. El 100% es el importe completo, 200.
```

## Definición precisa

El signo `%` detrás de un número es el **operador de porcentaje**: divide ese número entre 100. `20%` vale 0.2 y `100%` vale 1. Tiene más prioridad que ^, * y /.

El porcentaje de una cantidad se calcula multiplicando: `=200*20%` da 40.

## Ejemplo [1] · Descontar 20%

El importe del pedido 101 es J2 de Ventas, 200.

1. En Practica, haz clic en A1.
2. Escribe esta fórmula y pulsa Entrar:

```excel probar
=Ventas!J2*(1-20%)
```

3. Vuelve a hacer clic en A1.

### Resultado

```text
160
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=Ventas!J2*(1-20%)'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['160', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica después de pulsar Entrar y volver a A1. La celda muestra 160 y la barra de fórmulas, =Ventas!J2*(1-20%).
```

El 1 es el importe completo, el 100%. `1-20%` es la parte que queda: 1 − 0.2 = 0.8, el 80%. Los paréntesis hacen esa resta primero, y 200 × 0.8 = 160.

## Comprueba

Con entrega urgente, el mismo pedido cuesta un 10% más. ¿Qué cambias en la fórmula y cuánto se paga?

### Respuesta

`=Ventas!J2*(1+10%)`: 200 × 1.1 = 220. El signo + agrega el 10% al importe completo.

## Error frecuente

Restar el porcentaje sin multiplicar. `=Ventas!J2-20%` muestra 199.8, porque 20% a solas es 0.2, y 200 − 0.2 = 199.8.

Un porcentaje es una parte de algo. Dile de qué: `=Ventas!J2-Ventas!J2*20%` también da 160.

## Para recordar

Antes de escribir un porcentaje, contesta: ¿de qué cantidad?

Al descontar multiplicas por un número menor que 1; al aumentar, por uno mayor.

## Ejercicio

Una silla de 500 tiene un 15% de descuento. B3 guarda el porcentaje, con el formato Porcentaje. Usa las celdas, sin escribir 500 ni 15% en las fórmulas: ¿qué pones en B4 y en B5, y qué muestran?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Muebles
  pestanas: [Ofertas]
hoja:
  datos:
    - ['dato', 'valor']
    - ['precio', 500]
    - ['descuento', '15%']
    - ['ahorro', '']
    - ['a pagar', '']
  pestana: Ofertas
  mostrar: A1:B5
  seleccionar: B4
descripcion: La hoja Ofertas del archivo Muebles. B2, el precio, es 500 y B3, el descuento, 15%. B4, el ahorro, y B5, lo que se paga, están vacías.
```

### Solución

En B4, `=B2*B3`: 500 × 0.15 = 75. En B5, `=B2*(1-B3)`: 500 × 0.85 = 425. También sirve `=B2-B4`. B3 ya guarda 0.15, así que no hay que dividirla entre 100 otra vez.

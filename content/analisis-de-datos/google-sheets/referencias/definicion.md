---
titulo: Referencias
orden: 10
ensena: constante
terminos: [constante, constantes]
referencia: https://support.google.com/docs/answer/46977?hl=es-419&co=GENIE.Platform%3DDesktop
busqueda: [Referencias, calcular el doble del primer importe, constante, número escrito a mano, valor fijo]
---

## Qué aprenderás

A decidir qué números escribes dentro de una fórmula y cuáles lee de otra celda.

## Para qué sirve

Muchas cuentas mezclan datos de la hoja con números tuyos: el doble de un pedido, un precio más 5 de envío. Si copias a mano un dato que ya está en una celda, tu cuenta no se entera cuando ese dato se corrige.

## Idea intuitiva

En `=Ventas!J2*2` hay dos piezas. Una mira lo que diga J2 de Ventas, como quien mira el reloj para saber la hora. La otra es un número que tú escribiste, y ahí se queda.

```datos
tablas:
  - nombre: piezas de =Ventas!J2*2
    columnas: [pieza, hoy, cambia si]
    filas:
      - [Ventas!J2, '200', corrigen Ventas]
      - ['2', '2', editas la fórmula]
descripcion: La fórmula =Ventas!J2*2 tiene dos piezas. Ventas!J2 vale hoy 200 y cambia si alguien corrige la hoja Ventas. El 2 vale 2 y cambia solo si editas la fórmula.
```

## Definición precisa

En Google Sheets, una **constante** es un valor escrito dentro de la fórmula, como el 2. Una referencia de celda, como `Ventas!J2`, dice de dónde tomar el valor cada vez que se calcula. Una fórmula puede combinar las dos. Mientras la editas, Google Sheets marca con un color las celdas a las que hace referencia, si están en la hoja que ves. Una constante no apunta a ninguna celda.

## Ejemplo [1] · Calcular el doble del primer importe

El cliente del primer pedido de Tienda quiere repetirlo y pagar los dos juntos. El importe está en J2 de Ventas. El 2 no está en ninguna celda: lo decides tú.

1. En Practica, haz clic en A1.
2. Escribe esta fórmula y pulsa Entrar:

```excel probar
=Ventas!J2*2
```

3. Vuelve a hacer clic en A1.

### Resultado

```text
400
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: "=Ventas!J2*2"
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['400', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: Google Sheets en la hoja Practica después de pulsar Entrar y volver a hacer clic en A1. La celda muestra 400 y la barra de fórmulas muestra =Ventas!J2*2.
```

J2 vale 200 y la constante lo multiplica por 2. Si alguien corrige el pedido en Ventas, A1 se actualiza sola.

## Comprueba

Ahora el cliente quiere tres pedidos iguales en total. ¿Qué pieza de la fórmula cambias y qué muestra A1?

### Respuesta

La constante: `=Ventas!J2*3` muestra 600. La referencia queda igual, porque el pedido es el mismo.

## Error frecuente

Escribir el número que ves en vez de su celda. `=200*2` también muestra 400, y por eso parece correcta. La diferencia sale cuando la cantidad de E2 pasa de 2 a 3 y J2 sube a 300:

```datos
tablas:
  - nombre: J2 vale 200
    columnas: [fórmula, muestra]
    filas:
      - ['=Ventas!J2*2', '400']
      - ['=200*2', '400']
  - nombre: J2 vale 300
    columnas: [fórmula, muestra]
    filas:
      - ['=Ventas!J2*2', '600']
      - ['=200*2', '400']
    resaltar: {celdas: [[2, muestra]]}
operacion: E2 pasa de 2 a 3
descripcion: Con J2 en 200, =Ventas!J2*2 y =200*2 muestran 400. Cuando J2 pasa a 300, =Ventas!J2*2 muestra 600 y =200*2 sigue en 400, que va resaltado.
```

Nada avisa de ese 400 viejo. Cambia el 200 por `Ventas!J2`.

## Para recordar

Antes de teclear un número, busca si ya está en una celda.

Un número que decides tú y usas en una sola fórmula puede ir a mano.

## Ejercicio

En la hoja Viaje, B4 calcula el costo con `=B2*3`. El precio por kilómetro cambia cada mes. ¿Qué tiene de malo esa fórmula y cómo la corriges? Si el precio sube a 4, ¿qué muestra B4 antes y después de corregirla?

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Paseos
  barra-de-formulas: "=B2*3"
  pestanas: [Viaje]
hoja:
  datos:
    - ['dato', 'valor']
    - ['kilómetros', 120]
    - ['precio por km', 3]
    - ['costo', 360]
  pestana: Viaje
  mostrar: A1:B4
  seleccionar: B4
descripcion: Google Sheets en la hoja Viaje. B2 contiene 120 kilómetros, B3 contiene 3, el precio por kilómetro, y B4, seleccionada, muestra 360. La barra de fórmulas muestra =B2*3.
```

### Solución

El 3 está escrito a mano aunque ya está en B3. La fórmula corregida es `=B2*B3`. Con el precio en 4, `=B2*3` sigue mostrando 360 y `=B2*B3` muestra 480, que es 120 por 4.

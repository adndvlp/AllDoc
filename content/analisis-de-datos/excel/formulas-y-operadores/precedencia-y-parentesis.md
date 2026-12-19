---
titulo: Precedencia y paréntesis
orden: 40
ensena: prioridad-de-operadores
terminos: [prioridad, paréntesis]
referencia: https://support.microsoft.com/es-es/office/operadores-de-c%C3%A1lculo-y-prioridad-en-excel-48be406d-4975-4d31-b2b8-7af9e0e2878a
busqueda: [orden operaciones, paréntesis]
---

## Qué aprenderás

A saber qué parte de una fórmula calcula Excel primero, y a cambiar ese orden con paréntesis.

## Para qué sirve

Quieres el total de los pedidos 101 y 102 con un 10% de descuento. Si Excel calcula en otro orden del que piensas, el total sale mal y no te avisa.

## Idea intuitiva

Como en la escuela: primero se multiplica y se divide, y después se suma y se resta. Lo que va entre paréntesis se hace antes que nada.

```datos
tablas:
  - nombre: sin paréntesis
    columnas: [fórmula, primero, resultado]
    filas: [['=2+3*4', '3*4 = 12', '14']]
  - nombre: con paréntesis
    columnas: [fórmula, primero, resultado]
    filas: [['=(2+3)*4', '2+3 = 5', '20']]
    resaltar: {columnas: [primero]}
descripcion: Sin paréntesis, Excel hace primero 3 por 4, 12, y suma 2, 14. Con paréntesis, hace primero 2 más 3, 5, y multiplica por 4, 20. La columna primero va resaltada.
```

## Definición precisa

Según la ayuda de Excel, cada operador tiene una **prioridad**. Este es el orden, de primero a último:

1. el signo `-` delante de un número, como en `-2`;
2. `%`;
3. `^`;
4. `*` y `/`, al mismo nivel;
5. `+` y `-`, al mismo nivel;
6. `&`;
7. las comparaciones, como `=` o `>`.

Con el mismo nivel, Excel calcula de izquierda a derecha. Lo que escribes entre **paréntesis** se calcula primero.

## Ejemplo [1] · Comparar cálculos

En Scratch, escribe la primera fórmula en X1 y la segunda en X2:

```excel probar
=2+3*4
=(2+3)*4
```

### Resultado

```text
14
20
```

```interfaz
app: excel
resaltar: [barra-de-formulas, cuadricula]
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=(2+3)*4'
  pestanas: [Sales, Customers, Products, Targets, Leads, Scratch]
hoja:
  datos:
    - ['', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '14', '']
    - ['', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '20', '']
  pestana: Scratch
  mostrar: X1:Y2
  seleccionar: X2
descripcion: Excel en la hoja Scratch después de pulsar Entrar. X1 muestra 14 y X2, seleccionada, muestra 20; la barra de fórmulas, resaltada, muestra =(2+3)*4.
```

Los mismos números dan 14 o 20 según el orden.

## Comprueba

¿Qué da `=10-4/2`? ¿Y `=(10-4)/2`?

### Respuesta

8 y 3. Sin paréntesis, Excel divide primero: 10 menos 2. Con paréntesis, resta primero: 6 entre 2.

## Error frecuente

Olvidar los paréntesis en un descuento sobre un total. `=Sales!I2+Sales!I3*90%` da 470: solo descuenta el segundo pedido. `=(Sales!I2+Sales!I3)*90%` da 450.

## Para recordar

Multiplicar y dividir va antes que sumar y restar.

Si dudas, pon paréntesis: dicen qué va primero.

## Ejercicio

Quieres el importe medio de los pedidos 101 y 102, que están en I2 e I3 de Sales: súmalos y divide entre 2. ¿Qué fórmula escribes y qué da?

### Solución

`=(Sales!I2+Sales!I3)/2`, que da 250. Sin paréntesis, `=Sales!I2+Sales!I3/2` daría 350.

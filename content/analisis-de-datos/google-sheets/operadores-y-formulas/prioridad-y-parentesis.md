---
titulo: Prioridad y paréntesis
orden: 25
ensena: prioridad-de-operadores
terminos: [prioridad]
requiere: [analisis-de-datos/google-sheets/operadores-y-formulas/aritmetica]
referencia: https://support.google.com/docs/answer/46977?hl=es-419&co=GENIE.Platform%3DDesktop
busqueda: [prioridad, paréntesis, orden de las operaciones, promedio de dos números, qué se calcula primero]
---

## Qué aprenderás

A saber qué parte de una fórmula se calcula primero, y a cambiar ese orden con paréntesis.

## Para qué sirve

Vas a enviar 3 cajas. Cada una lleva 20 de mercancía y 5 de empaque, así que esperas 75. Escribes `=3*20+5` y ves 65. Ningún aviso: la cuenta se hizo en otro orden.

## Idea intuitiva

Es como la fila de un aeropuerto. Multiplicar y dividir tienen paso preferente; sumar y restar esperan. Lo que va entre paréntesis pasa antes que nadie.

```datos
tablas:
  - nombre: =3*20+5
    columnas: [primero, después]
    filas: [['3*20 = 60', '60+5 = 65']]
  - nombre: =3*(20+5)
    columnas: [primero, después]
    filas: [['20+5 = 25', '3*25 = 75']]
descripcion: Sin paréntesis se multiplica primero, 3 por 20 da 60, y después se suma 5, total 65. Con paréntesis se suma primero, 20 más 5 da 25, y después se multiplica por 3, total 75.
```

## Definición precisa

La **prioridad** es el orden en que una fórmula hace sus operaciones:

1. lo que está entre paréntesis;
2. `^`;
3. `*` y `/`;
4. `+` y `-`.

Los signos del mismo renglón tienen la misma prioridad. Entre ellos se avanza de izquierda a derecha.

## Ejemplo [1] · Promediar dos pedidos

Los pedidos 101 y 102 suman 200 y 300. Para el promedio, sumas los dos y divides entre 2, porque son dos. En Practica, escribe la primera fórmula en A1 y la segunda en A2:

```excel probar
=Ventas!J2+Ventas!J3/2
=(Ventas!J2+Ventas!J3)/2
```

### Resultado

```text
350
250
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=(Ventas!J2+Ventas!J3)/2'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['350', '']
    - ['250', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A2
descripcion: La hoja Practica con las dos fórmulas. A1 muestra 350. A2, seleccionada, muestra 250, y la barra de fórmulas, =(Ventas!J2+Ventas!J3)/2.
```

La primera divide solo el 300: 300 ÷ 2 = 150, y 200 + 150 = 350. Es más que cualquiera de los dos pedidos, así que no puede ser su promedio. La segunda suma primero, 500, y la mitad es 250.

## Comprueba

¿Qué da `=10-4/2`? ¿Y `=(10-4)/2`?

### Respuesta

La primera da 8: 4 ÷ 2 = 2, y 10 − 2 = 8. La segunda da 3: 10 − 4 = 6, y 6 ÷ 2 = 3.

## Error frecuente

Creer que la barra divide entre todo lo que viene después. Repartes 100 caramelos entre 2 salones de 5 alumnos y escribes `=100/2*5`. Muestra 250 por alumno, más caramelos de los que tienes.

Con la misma prioridad se va de izquierda a derecha: 100 ÷ 2 = 50, y 50 × 5 = 250. Escribe `=100/(2*5)` y obtienes 10.

## Para recordar

Un orden equivocado no da error: da otro número.

Unos paréntesis de más no estorban; si dudas, ponlos.

## Ejercicio

Un taxi cobra 30 por subir y 12 por kilómetro. Haces 2 viajes iguales, de 10 kilómetros cada uno. ¿Qué escribes en B5 para saber el total, y cuánto es? ¿Qué habría dado sin paréntesis?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Taxi
  pestanas: [Tarifa]
hoja:
  datos:
    - ['dato', 'valor']
    - ['por subir', 30]
    - ['por km', 12]
    - ['km', 10]
    - ['2 viajes', '']
  pestana: Tarifa
  mostrar: A1:B5
  seleccionar: B5
descripcion: La hoja Tarifa del archivo Taxi. B2, lo que cuesta subir, es 30; B3, el precio por kilómetro, 12; B4, los kilómetros, 10. B5, el total de 2 viajes, está vacía.
```

### Solución

`=2*(B2+B3*B4)`, que da 300. Dentro de los paréntesis se multiplica antes: 12 × 10 = 120, más 30 son 150, y 2 viajes, 300.

Sin paréntesis, `=2*B2+B3*B4` da 180: cobra dos veces la subida y una sola vez los kilómetros.

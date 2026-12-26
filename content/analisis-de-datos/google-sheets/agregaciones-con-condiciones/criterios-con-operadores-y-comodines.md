---
titulo: Criterios con operadores y comodines
orden: 70
ensena: criterio-con-operador
terminos: [criterio con operador, criterios con operadores]
requiere: [analisis-de-datos/google-sheets/operadores-y-formulas/comparaciones, analisis-de-datos/google-sheets/operadores-y-formulas/concatenacion-con]
referencia: https://support.google.com/docs/answer/3256529?hl=es-419
busqueda: [Criterios con operadores y comodines, contar importes de al menos 300, mayor que, menor que, distinto de, límite en una celda]
---

## Qué aprenderás

A pedir números mayores, menores o distintos, y no solo iguales.

## Para qué sirve

La tienda regala el envío desde 300. ¿Cuántos pedidos lo tienen? El criterio 300 solo encuentra los que valen justo 300, y deja fuera los de 400 y 600.

## Idea intuitiva

En un parque de diversiones, un cartel dice: «Para subir hay que medir 120 cm o más». No pide una altura exacta, sino llegar a la raya o pasarla.

```datos
tablas:
  - nombre: la raya está en 120
    columnas: [criterio, acepta, no acepta]
    filas:
      - ['>=120', '120, 135', '119']
      - ['>120', '121, 135', '120']
      - ['<120', '90, 119', '120']
      - ['<>120', '119, 121', '120']
    resaltar: {filas: [1]}
descripcion: Cuatro criterios. El resaltado es el del cartel, mayor o igual que 120, y acepta 120 y 135. Mayor que 120 no acepta 120. Menor que 120 acepta 90 y 119. Distinto de 120 acepta 119 y 121.
```

## Definición precisa

Un **criterio con operador** empieza por un signo de comparación: `>`, `>=`, `<`, `<=` o `<>`, que significa «distinto de». El signo y el número van juntos entre comillas: `">=300"`.

Si el número está en una celda, solo el signo va entre comillas, y los unes con `&`: `">="&E6`.

## Ejemplo [1] · Contar importes de al menos 300

Los importes están en la columna J de Ventas.

1. En Practica, haz clic en A1.
2. Escribe esta fórmula y pulsa Entrar:

```excel probar
=COUNTIF(Ventas!J2:J9,">="&300)
```

3. Vuelve a hacer clic en A1.

### Resultado

```text
5
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=COUNTIF(Ventas!J2:J9,">="&300)'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['5', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica después de pulsar Entrar y volver a A1. La celda muestra 5 y la barra de fórmulas, =COUNTIF(Ventas!J2:J9,">="&300).
```

Cinco pedidos valen 300 o más: tres de 300, uno de 400 y uno de 600. Aquí `&` pega el signo y el número, y queda `">=300"`. Puedes escribirlo ya unido, y da lo mismo.

## Ejemplo [limite] · Cambiar el límite sin tocar la fórmula

El `&` hace falta cuando el límite está en una celda. Hazlo en Papelería, en la hoja Vendedores que creaste en «SUMIF».

1. Escribe «desde» en D6, 100 en E6 y «cuántas» en D7.
2. En E7 escribe esta fórmula y pulsa Entrar:

```excel
=COUNTIF(B2:B7,">="&E6)
```

3. Vuelve a hacer clic en E7.

### Resultado

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Papelería
  barra-de-formulas: "=COUNTIF(B2:B7,\">=\"&E6)"
  pestanas: [Vendedores]
hoja:
  datos:
    - ['persona', 'venta', '', 'resumen', 'total']
    - ['Luis', 80, '', 'Ana', 280]
    - ['Ana', 120, '', 'Luis', 120]
    - ['Ana', 60, '', 'Marta', 200]
    - ['Marta', 200, '', '', '']
    - ['Luis', 40, '', 'desde', 100]
    - ['Ana', 100, '', 'cuántas', 3]
  pestana: Vendedores
  mostrar: A1:E7
  seleccionar: E7
descripcion: La hoja Vendedores después de pulsar Entrar y volver a E7. E6, junto a desde, contiene 100. E7, junto a cuántas, muestra 3. La barra de fórmulas muestra la fórmula con COUNTIF, que une el signo mayor o igual con E6.
```

Tres ventas llegan a 100: las de 120, 200 y 100. Si escribes 60 en E6, E7 pasa a 5 sin que cambies la fórmula.

## Comprueba

Estos son los productos de la tienda. ¿Qué da `=COUNTIF(Productos!B2:B5,"<>Mo*")`?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Tienda
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos: google-ventas@1
  pestana: Productos
  mostrar: A1:B5
  seleccionar: B2:B5
descripcion: La hoja Productos con los cuatro nombres seleccionados, de B2 a B5. Mouse y Monitor empiezan por Mo. Lampara y Silla, no.
```

### Respuesta

Da 2: Lampara y Silla. El signo va delante del comodín y pide los que no empiezan por Mo.

## Error frecuente

Meter la celda dentro de las comillas. Hay tres ventas de 100 o más, pero E7 muestra 0:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Papelería
  barra-de-formulas: "=COUNTIF(B2:B7,\">=E6\")"
  pestanas: [Vendedores]
hoja:
  datos:
    - ['persona', 'venta', '', 'resumen', 'total']
    - ['Luis', 80, '', 'Ana', 280]
    - ['Ana', 120, '', 'Luis', 120]
    - ['Ana', 60, '', 'Marta', 200]
    - ['Marta', 200, '', '', '']
    - ['Luis', 40, '', 'desde', 100]
    - ['Ana', 100, '', 'cuántas', 0]
  pestana: Vendedores
  mostrar: A1:E7
  seleccionar: E7
descripcion: La hoja Vendedores con E6 dentro de las comillas del criterio. E6 contiene 100 y E7 muestra 0.
```

Entre comillas, E6 ya no es una celda, sino una letra y una cifra. Saca E6 de las comillas y únela con `&`: `">="&E6`.

## Nota

Cuando la condición va sobre los mismos números que sumas, a SUMIF le sobra el tercer argumento. `=SUMIF(Ventas!J2:J9,">=300")` suma los importes de 300 o más: 1900.

## Para recordar

Lo fijo va entre comillas; lo que está en una celda, fuera.

«Más de 300» y «300 o más» no son lo mismo: el segundo deja pasar el 300.

## Ejercicio

En un campamento anotas la edad y la cuota de cada niño. ¿Qué escribes en B7 para contar los que tienen de 8 a 10 años, los dos incluidos? ¿Y en C8 para sumar las cuotas de menos de 60? ¿Qué muestran?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Campamento
  pestanas: [Niños]
hoja:
  datos:
    - ['nombre', 'edad', 'cuota']
    - ['Eva', 7, 50]
    - ['Raúl', 8, 50]
    - ['Nora', 10, 60]
    - ['Iván', 11, 60]
    - ['Sara', 9, 40]
    - ['de 8 a 10', '', '']
    - ['menos de 60', '', '']
  pestana: Niños
  mostrar: A1:C8
  seleccionar: B7
descripcion: La hoja Niños del archivo Campamento. Eva tiene 7 años y paga 50; Raúl, 8 y 50; Nora, 10 y 60; Iván, 11 y 60, y Sara, 9 y 40. B7, la de los que tienen de 8 a 10 años, y C8, la de las cuotas de menos de 60, están vacías.
```

### Solución

En B7, `=COUNTIFS(B2:B6,">=8",B2:B6,"<=10")`, que da 3: Raúl, Nora y Sara. Son dos criterios sobre la misma columna, y un número sí puede cumplir los dos. En C8, `=SUMIF(C2:C6,"<60")`, que da 140: 50 + 50 + 40.

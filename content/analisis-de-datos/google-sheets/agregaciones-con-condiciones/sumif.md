---
titulo: SUMIF
orden: 15
ensena: funcion-sumif
terminos: [SUMIF, SUMAR.SI]
requiere: [analisis-de-datos/google-sheets/celdas-y-rangos/autorrelleno, analisis-de-datos/google-sheets/referencias/mixtas]
referencia: https://support.google.com/docs/answer/3093583?hl=es-419
busqueda: [SUMIF, SUMAR.SI, sumar si, sumar por persona, total por categoría]
---

## Qué aprenderás

A sacar el total de cada persona de una lista con una sola fórmula, copiada hacia abajo.

## Para qué sirve

En la papelería venden tres personas, y cada venta se anota según llega, sin orden. Al cerrar, quieres saber cuánto vendió cada una.

## Idea intuitiva

Cada venta deja un recibo con un nombre. Haces un montón por persona y sumas cada montón:

```datos
tablas:
  - nombre: un montón por persona
    columnas: [persona, recibos, total]
    filas:
      - [Ana, '120, 60, 100', 280]
      - [Luis, '80, 40', 120]
      - [Marta, '200', 200]
descripcion: El montón de Ana tiene recibos de 120, 60 y 100, que suman 280. El de Luis, de 80 y 40, que suman 120. El de Marta, uno de 200.
```

## Definición precisa

La función **SUMIF** (SUMAR.SI en español) suma los números de las filas que cumplen un criterio. Recibe tres argumentos, en este orden:

- dónde mirar: el rango con los nombres;
- qué buscar: el criterio;
- qué sumar: el rango con los números.

El criterio puede ser un texto entre comillas, un número o la celda que lo guarda. Si ninguna fila lo cumple, SUMIF devuelve 0.

## Ejemplo [por-persona] · Sacar el total de cada persona

Hazlo en Papelería, el archivo que creaste en «Autorrelleno».

1. Agrega una hoja y llámala Vendedores. Escribe esta tabla empezando en A1. La columna C queda vacía:

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Papelería
  pestanas: [Vendedores]
hoja:
  datos:
    - ['persona', 'venta', '', 'resumen', 'total']
    - ['Luis', 80, '', 'Ana', '']
    - ['Ana', 120, '', 'Luis', '']
    - ['Ana', 60, '', 'Marta', '']
    - ['Marta', 200, '', '', '']
    - ['Luis', 40, '', '', '']
    - ['Ana', 100, '', '', '']
  pestana: Vendedores
  mostrar: A1:E7
  seleccionar: E2
descripcion: La hoja Vendedores del archivo Papelería. Las ventas, en orden, son de Luis, 80; Ana, 120; Ana, 60; Marta, 200; Luis, 40, y Ana, 100. En la columna D, bajo resumen, están Ana, Luis y Marta. La columna E, total, está vacía y E2 está seleccionada.
```

2. En E2 escribe esta fórmula y pulsa Entrar:

```excel
=SUMIF(A$2:A$7,D2,B$2:B$7)
```

3. Vuelve a hacer clic en E2 y arrastra la marca azul de su esquina hasta E4.
4. Haz clic en E3 para ver la fórmula copiada.

### Resultado

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Papelería
  barra-de-formulas: "=SUMIF(A$2:A$7,D3,B$2:B$7)"
  pestanas: [Vendedores]
hoja:
  datos:
    - ['persona', 'venta', '', 'resumen', 'total']
    - ['Luis', 80, '', 'Ana', 280]
    - ['Ana', 120, '', 'Luis', 120]
    - ['Ana', 60, '', 'Marta', 200]
    - ['Marta', 200, '', '', '']
    - ['Luis', 40, '', '', '']
    - ['Ana', 100, '', '', '']
  pestana: Vendedores
  mostrar: A1:E7
  seleccionar: E3
descripcion: La hoja Vendedores después de pulsar Entrar en E2, arrastrar hasta E4 y hacer clic en E3. Los totales son 280 para Ana, 120 para Luis y 200 para Marta. La barra de fórmulas muestra =SUMIF(A$2:A$7,D3,B$2:B$7).
```

El criterio, D2, no lleva `$`: al bajar una fila pasa a D3, que dice Luis. Los dos rangos sí lo llevan delante del número de fila, para que siempre miren la lista entera.

Los tres totales suman 600, lo mismo que todas las ventas juntas. No se perdió ninguna.

## Comprueba

Imagina, sin tocar la hoja, que en D4 pones a una cuarta persona, que hoy no vendió nada. ¿Qué muestra E4?

### Respuesta

Muestra 0. Ninguna fila lleva su nombre, así que no hay nada que sumar. No es un error.

## Error frecuente

Olvidar los `$`. Ana y Marta salen bien, pero Luis tiene 40 en lugar de 120:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Papelería
  barra-de-formulas: "=SUMIF(A3:A8,D3,B3:B8)"
  pestanas: [Vendedores]
hoja:
  datos:
    - ['persona', 'venta', '', 'resumen', 'total']
    - ['Luis', 80, '', 'Ana', 280]
    - ['Ana', 120, '', 'Luis', 40]
    - ['Ana', 60, '', 'Marta', 200]
    - ['Marta', 200, '', '', '']
    - ['Luis', 40, '', '', '']
    - ['Ana', 100, '', '', '']
  pestana: Vendedores
  mostrar: A1:E7
  seleccionar: E3
descripcion: La hoja Vendedores con la fórmula copiada sin el signo de dólar. Ana tiene 280, Luis 40 y Marta 200. E3 está seleccionada y la barra de fórmulas muestra =SUMIF(A3:A8,D3,B3:B8).
```

Al copiarse, los rangos bajaron una fila: ahora empiezan en la 3 y ya no ven la primera venta de Luis, la de 80. Pon los `$` en la fórmula de E2 y vuelve a arrastrar.

## Para recordar

Si los totales de cada uno no suman el total general, alguna fila se quedó fuera.

## Ejercicio

En una colecta anotaste primero el monto y después el barrio. ¿Qué escribes en E2 para poder copiarlo hasta E4? ¿Qué muestran las tres celdas?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Colecta
  pestanas: [Montos]
hoja:
  datos:
    - ['monto', 'barrio', '', 'resumen', 'total']
    - [50, 'Sur', '', 'Sur', '']
    - [30, 'Norte', '', 'Norte', '']
    - [20, 'Sur', '', 'Centro', '']
    - [90, 'Centro', '', '', '']
    - [40, 'Norte', '', '', '']
    - [60, 'Sur', '', '', '']
  pestana: Montos
  mostrar: A1:E7
  seleccionar: E2
descripcion: La hoja Montos del archivo Colecta. Los montos y sus barrios son 50 del Sur, 30 del Norte, 20 del Sur, 90 del Centro, 40 del Norte y 60 del Sur. En la columna D, bajo resumen, están Sur, Norte y Centro. La columna E, total, está vacía.
```

### Solución

`=SUMIF(B$2:B$7,D2,A$2:A$7)`. Muestran 130, 70 y 90. Los barrios están en B y los montos en A: el orden de los argumentos no depende del orden de las columnas. Y 130 + 70 + 90 = 290, todo lo recaudado.

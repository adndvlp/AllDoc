---
titulo: Relativas
orden: 20
ensena: referencia-relativa
terminos: [referencia relativa, referencias relativas]
referencia: https://support.google.com/docs/answer/78413?hl=es-419&co=GENIE.Platform%3DDesktop
busqueda: [Relativas, copiar una fórmula hacia abajo, copiar una fórmula hacia la derecha, arrastrar, pegar, referencia sin dólar]
requiere: [analisis-de-datos/google-sheets/celdas-y-rangos/autorrelleno, analisis-de-datos/google-sheets/referencias/otra-hoja]
---

## Qué aprenderás

A saber qué celda leerá cada copia de una fórmula antes de copiarla.

## Para qué sirve

En Compra, C2 ya lee el precio de la regla. Faltan el lápiz y la goma, y podrían ser cien productos más. Copiar la fórmula es rápido, siempre que sepas qué va a leer cada copia.

## Idea intuitiva

Una fórmula copiada dice lo mismo desde su nuevo lugar. Es como decir «la casa de al lado»: si te mudas, la casa de al lado es otra.

Imagina una hoja en la que C2 guarda `=B2`. Para C2, B2 es «la celda de mi izquierda». Cada copia lee la celda de su propia izquierda:

```datos
tablas:
  - nombre: copias de C2
    columnas: [copiada, celda, guarda]
    filas:
      - [original, C2, '=B2']
      - [una fila abajo, C3, '=B3']
      - [a la derecha, D2, '=C2']
descripcion: C2 guarda =B2, la celda de su izquierda. Copiada una fila abajo, C3 guarda =B3. Copiada una columna a la derecha, D2 guarda =C2. Las tres leen la celda que tienen a la izquierda.
```

## Definición precisa

En Google Sheets, una **referencia relativa** se escribe solo con la letra y el número de la celda, como B2, lleve o no delante el nombre de una hoja. Cuando copias la fórmula, la referencia se desplaza tanto como la copia: una fila más abajo, el número aumenta en uno; una columna más a la derecha, la letra avanza una. El nombre de la hoja no cambia.

## Ejemplo [1] · Copiar una fórmula hacia abajo

Sigues en Papelería. C2 de Compra guarda `='Precios 2026'!B2`, de la ficha anterior.

1. Haz clic en C2.
2. Arrastra su marca azul hasta C4 y suelta. El 5 y el 8 que habías escrito se reemplazan.
3. Haz clic en C4 y mira la barra de fórmulas.

### Resultado

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Papelería
  barra-de-formulas: "='Precios 2026'!B4"
  pestanas: [Compra, Precios 2026]
hoja:
  datos:
    - ['nombre', 'cantidad', 'precio', 'importe']
    - ['Regla', 3, 25, 75]
    - ['Lápiz', 10, 6, 60]
    - ['Goma', 4, 9, 36]
  pestana: Compra
  mostrar: A1:D4
  seleccionar: C4
descripcion: Google Sheets en la hoja Compra después de arrastrar. La columna precio muestra 25, 6 y 9, y la columna importe, 75, 60 y 36. C4 está seleccionada y la barra de fórmulas muestra ='Precios 2026'!B4.
```

C4 está dos filas debajo de C2, así que B2 pasó a B4. C3 lee B3. Los importes se calculan de nuevo solos: 75, 60 y 36.

Esto funciona porque los productos están en el mismo orden en las dos hojas. La fórmula sigue la posición, no el nombre del producto.

## Ejemplo [2] · Copiar una fórmula hacia la derecha

La papelería también anota lo que vende. Quieres saber cuántos productos salieron cada día.

1. En Papelería, agrega una hoja, llámala Semana y escribe la tabla del resultado, filas 1 a 3, empezando en A1.
2. En A4 escribe total. En B4 escribe `=B2+B3` y pulsa Entrar.
3. Vuelve a hacer clic en B4 y arrastra su marca azul hacia la derecha, hasta D4.
4. Haz clic en D4.

### Resultado

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Papelería
  barra-de-formulas: "=D2+D3"
  pestanas: [Compra, Precios 2026, Semana]
hoja:
  datos:
    - ['producto', 'lunes', 'martes', 'miércoles']
    - ['Regla', 2, 4, 1]
    - ['Lápiz', 6, 3, 5]
    - ['total', 8, 7, 6]
  pestana: Semana
  mostrar: A1:D4
  seleccionar: D4
descripcion: Google Sheets en la hoja Semana después de pulsar Entrar en B4 y arrastrar hasta D4. El lunes hubo 2 reglas y 6 lápices; el martes, 4 y 3; el miércoles, 1 y 5. La fila total muestra 8, 7 y 6. D4 está seleccionada y la barra de fórmulas muestra =D2+D3.
```

La letra pasó de B a C y luego a D. Los números 2 y 3 no cambiaron, porque la fórmula siguió en la fila 4.

## Comprueba

Imagina, sin tocar la hoja, que copias B4 de Semana en C5: una columna a la derecha y una fila abajo. ¿Qué fórmula queda y qué muestra?

### Respuesta

`=C3+C4`. La letra avanza una y cada número sube uno. Muestra 10: los 3 lápices del martes más el total 7.

## Error frecuente

Arrastrar una columna de más. Si llegas hasta E4, esa celda guarda `=E2+E3`, suma dos celdas vacías y muestra 0. Parece un día sin ventas, pero ese día no existe en la tabla. Ese 0 se quita con un clic en E4 y la tecla que borra.

## Nota

Si el destino no está junto a la celda original, copia y pega: las referencias se ajustan igual que al arrastrar. Haz clic en la celda, mantén pulsada la tecla de control y pulsa C (Ctrl + C). Después haz clic en el destino y haz lo mismo con la V (Ctrl + V). En una computadora de Apple se usa la tecla ⌘ (⌘ + C y ⌘ + V).

## Para recordar

Hacia abajo cambian los números; hacia los lados, las letras.

Revisa la última copia: si esa está bien, las del medio también suelen estarlo.

## Ejercicio

La columna medidor tiene la lectura de luz al final de cada mes. El consumo de un mes es su lectura menos la del mes anterior (el guion, -, resta). ¿Qué escribes en C3, hasta dónde arrastras y qué números aparecen? ¿Por qué no empiezas en C2?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Casa
  pestanas: [Compras, Luz]
hoja:
  datos:
    - ['mes', 'medidor', 'consumo']
    - ['enero', 500, '']
    - ['febrero', 620, '']
    - ['marzo', 710, '']
    - ['abril', 850, '']
  pestana: Luz
  mostrar: A1:C5
  seleccionar: C3
descripcion: Google Sheets en la hoja Luz del archivo Casa. La columna medidor contiene 500 en enero, 620 en febrero, 710 en marzo y 850 en abril. La columna consumo está vacía y C3 está seleccionada.
```

### Solución

Escribes `=B3-B2` en C3 y arrastras hasta C5. Aparecen 120, 90 y 140. En C2 no se puede calcular: antes de enero no hay otra lectura, solo el título de la columna.

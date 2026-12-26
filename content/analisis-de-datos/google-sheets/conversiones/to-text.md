---
titulo: TO_TEXT
orden: 25
ensena: funcion-to-text
terminos: [TO_TEXT]
requiere: [analisis-de-datos/google-sheets/tipos-y-formatos/definicion, analisis-de-datos/google-sheets/operadores-y-formulas/concatenacion-con]
referencia: https://support.google.com/docs/answer/3094285?hl=es-419
busqueda: [TO_TEXT, convertir número en texto, conservar el formato en una frase, unir texto y moneda, unir texto y porcentaje]
---

## Qué aprenderás

A poner en una frase un número tal como se ve en su celda.

## Para qué sirve

Una celda muestra 25.00%. La unes a una frase con & y lees 0.25, porque & toma el dato guardado. En un aviso para tus clientes quieres el porcentaje, no el decimal.

## Idea intuitiva

La captura de pantalla de una calculadora guarda lo que se veía en ese momento, pero en la imagen ya no puedes pulsar teclas. TO_TEXT hace una captura de un número: conserva lo que muestra su celda, y ya no sirve para calcular.

```datos
tablas:
  - nombre: la captura
    columnas: ['guarda', 'se ve', 'TO_TEXT da']
    filas:
      - ['0.25', '25.00%', '25.00%']
      - ['80', '$80.00', '$80.00']
descripcion: Una celda guarda 0.25 y se ve 25.00%, y TO_TEXT da el texto 25.00%. Otra guarda 80 y se ve $80.00, y TO_TEXT da el texto $80.00.
```

## Definición precisa

La función **TO_TEXT** recibe un número o una fecha y devuelve un texto que se lee igual que su celda, con el signo de la moneda, el % o la forma de la fecha. Si el dato ya es un texto, lo devuelve sin cambios.

## Ejemplo [frase-con-porcentaje] · Poner un porcentaje en una frase

En la hoja Resumen de Papelería, B1 guarda 0.25 y muestra 25.00%. Le diste ese formato en «Porcentaje».

1. Abre Papelería y haz clic en la pestaña Resumen.
2. En A4 escribe esta fórmula y pulsa Entrar:

```excel
="Con tarjeta: "&TO_TEXT(B1)
```

3. Vuelve a hacer clic en A4.

### Resultado

```text
Con tarjeta: 25.00%
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Papelería
  barra-de-formulas: '="Con tarjeta: "&TO_TEXT(B1)'
  pestanas: […, Resumen]
hoja:
  datos:
    - ['con tarjeta', '25.00%', '']
    - ['entregados', '75.00%', 'TRUE']
    - ['', '', '']
    - ['Con tarjeta: 25.00%', '', '']
  pestana: Resumen
  mostrar: A1:C4
  seleccionar: A4
descripcion: 'La hoja Resumen de Papelería después de pulsar Entrar y volver a A4. B1 se ve 25.00%. A4 dice Con tarjeta: 25.00%.'
```

TO_TEXT entrega 25.00% y & lo une a la frase. Con `="Con tarjeta: "&B1` leerías Con tarjeta: 0.25.

## Comprueba

B2 guarda 80 y se ve $80.00. ¿Qué muestra `=TO_TEXT(B2)`? ¿Y `=TO_TEXT(80)`?

### Respuesta

La primera muestra $80.00. La segunda, 80: ese número está escrito en la fórmula, no viene de una celda y no tiene ningún formato que conservar.

## Error frecuente

Convertir una columna de precios y después sumar los resultados. C4 tiene `=SUM(C2:C3)`:

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Dulcería
  barra-de-formulas: '=SUM(C2:C3)'
  pestanas: [Precios]
hoja:
  datos:
    - ['dulce', 'precio', 'TO_TEXT']
    - ['chicle', '$2.00', '$2.00']
    - ['turrón', '$5.00', '$5.00']
    - ['suma', '', 0]
  pestana: Precios
  mostrar: A1:C4
  seleccionar: C4
  texto: [C2, C3]
descripcion: La hoja Precios del archivo Dulcería. La columna C repite los precios $2.00 y $5.00, convertidos con TO_TEXT. En C4, la suma de esa columna es 0.
```

La columna C guarda textos, y SUM no los suma. Haz las cuentas con la columna de origen: `=SUM(B2:B3)` da 7. Convierte solo lo que vas a poner en una frase.

## Para recordar

Primero las cuentas, al final la conversión.

## Ejercicio

Una juguería guarda sus precios con formato de moneda. ¿Qué escribes en C2 para leer limón: $3.50 y poder copiarlo hasta C3? ¿Qué leerías sin TO_TEXT?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Juguería
  pestanas: [Carta]
hoja:
  datos:
    - ['jugo', 'precio', 'cartel']
    - ['limón', '$3.50', '']
    - ['mango', '$4.00', '']
  pestana: Carta
  mostrar: A1:C3
  seleccionar: C2
descripcion: La hoja Carta del archivo Juguería. El jugo de limón cuesta $3.50 y el de mango, $4.00. La columna cartel está vacía y C2, seleccionada.
```

### Solución

En C2, `=A2&": "&TO_TEXT(B2)`:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Juguería
  barra-de-formulas: '=A2&": "&TO_TEXT(B2)'
  pestanas: [Carta]
hoja:
  datos:
    - ['jugo', 'precio', 'cartel']
    - ['limón', '$3.50', 'limón: $3.50']
    - ['mango', '$4.00', 'mango: $4.00']
  pestana: Carta
  mostrar: A1:C3
  seleccionar: C2
descripcion: 'La hoja Carta con la fórmula copiada hasta C3. La columna cartel dice limón: $3.50 y mango: $4.00.'
```

Sin TO_TEXT leerías limón: 3.5. La celda guarda 3.5, y el signo y el cero final solo están en su formato.

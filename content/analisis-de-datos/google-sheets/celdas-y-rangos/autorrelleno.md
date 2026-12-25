---
titulo: Autorrelleno
orden: 50
ensena: autorrelleno
terminos: [autorrelleno, controlador de relleno]
referencia: https://support.google.com/docs/answer/75509?hl=es-419&co=GENIE.Platform%3DDesktop
busqueda: [Autorrelleno, calcular importes, controlador de relleno, arrastrar, numerar filas]
requiere: [analisis-de-datos/google-sheets/celdas-y-rangos/hojas-y-libros, analisis-de-datos/google-sheets/celdas-y-rangos/seleccionar-y-editar]
---

## Qué aprenderás

A llenar una columna con una fórmula que escribes una sola vez.

## Para qué sirve

Tienes una compra con tres productos y cada fila necesita la misma cuenta: cantidad por precio. Tres fórmulas se escriben a mano; trescientas, no.

## Idea intuitiva

Escribes la primera fórmula y el autorrelleno escribe las de abajo. Cada una usa los datos de su propia fila.

```datos
tablas:
  - nombre: escribes
    columnas: [celda, guarda]
    filas: [[D2, '=B2*C2']]
  - nombre: el autorrelleno agrega
    columnas: [celda, guarda]
    filas: [[D3, '=B3*C3'], [D4, '=B4*C4']]
operacion: arrastrar hasta D4
descripcion: En D2 escribes =B2*C2. Al arrastrar hasta D4, D3 recibe =B3*C3 y D4 recibe =B4*C4.
```

## Definición precisa

El **controlador de relleno** (fill handle) es la marca azul de la esquina inferior derecha de la selección. El **autorrelleno** es lo que hace Google Sheets cuando la arrastras: llena las celdas siguientes a partir de las seleccionadas. Copia una fórmula ajustándola a cada fila. Si antes seleccionas dos celdas con números, como 1 y 2, sigue la serie.

## Ejemplo [1] · Calcular importes

Vas a crear un archivo tuyo, Papelería. También lo usarás en fichas posteriores.

1. Crea una hoja de cálculo en sheets.google.com, como explica «Hojas y libros». Haz clic en su nombre, arriba a la izquierda, escribe Papelería y pulsa Entrar.
2. Abajo, haz doble clic en su única pestaña, escribe Compra y pulsa Entrar.
3. Escribe los títulos de la fila 1 y las columnas A, B y C del dibujo, empezando en A1.
4. En D2, escribe `=B2*C2` y pulsa Entrar. Si Google Sheets propone en gris el resto de la columna, no lo aceptes: sigue con el paso siguiente.
5. Vuelve a hacer clic en D2. En su esquina aparece la marca azul:

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Papelería
  barra-de-formulas: '=B2*C2'
  pestanas: [Compra]
hoja:
  datos:
    - ['nombre', 'cantidad', 'precio', 'importe']
    - ['Regla', 3, 20, 60]
    - ['Lápiz', 10, 5, '']
    - ['Goma', 4, 8, '']
  pestana: Compra
  mostrar: A1:D4
  seleccionar: D2
  relleno: true
descripcion: Google Sheets en la hoja Compra. Las columnas son nombre, cantidad, precio e importe, con las filas Regla, Lápiz y Goma. Después de pulsar Entrar y volver a D2, la celda muestra 60 y lleva en su esquina inferior derecha la marca azul. D3 y D4 están vacías.
```

6. Lleva el mouse a la marca hasta que el puntero se vuelva una cruz.
7. Arrastra la marca: pulsa el botón, no lo sueltes, baja hasta D4 y suelta.

### Resultado

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Papelería
  barra-de-formulas: '=B2*C2'
  pestanas: [Compra]
hoja:
  datos:
    - ['nombre', 'cantidad', 'precio', 'importe']
    - ['Regla', 3, 20, 60]
    - ['Lápiz', 10, 5, 50]
    - ['Goma', 4, 8, 32]
  pestana: Compra
  mostrar: A1:D4
  seleccionar: D2:D4
  relleno: true
descripcion: Google Sheets en la hoja Compra después de soltar. D2, D3 y D4, seleccionadas, muestran 60, 50 y 32.
```

60, 50 y 32: 3 por 20, 10 por 5 y 4 por 8. Haz clic en D3 y la barra de fórmulas muestra `=B3*C3`. Al bajar una fila, B2 pasó a B3 y C2, a C3. Más adelante (en «Referencias») verás cuándo ocurre esto y cómo evitarlo.

## Comprueba

En una hoja vacía escribes 1 en A1 y 2 en A2, seleccionas las dos y arrastras la marca hasta A5. ¿Qué aparece en A3, A4 y A5?

### Respuesta

3, 4 y 5. Con dos números, Google Sheets ve el salto de 1 en 1 y lo continúa.

## Error frecuente

Arrastrar desde el centro de D2 en vez de la esquina. Se marcan D2, D3 y D4, pero D3 y D4 siguen vacías: solo seleccionaste. Suelta, haz clic en D2 y empieza cuando el puntero sea una cruz.

## Para recordar

Revisa la primera fórmula antes de arrastrar: un error se copia a todas.

El puntero en cruz avisa que estás en la esquina.

## Ejercicio

En la hoja Pagos quieres el pago de cada persona, horas por tarifa. ¿Qué escribes en E2, hasta dónde arrastras y qué números aparecen? ¿Qué fórmula queda en E4?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Equipo
  pestanas: [Pagos]
hoja:
  datos:
    - ['nombre', 'día', 'horas', 'tarifa', 'pago']
    - ['Luz', 'lunes', 4, 50, '']
    - ['Iván', 'martes', 6, 45, '']
    - ['Sara', 'jueves', 5, 60, '']
    - ['Omar', 'viernes', 3, 55, '']
  pestana: Pagos
  mostrar: A1:E5
  seleccionar: E2
descripcion: Google Sheets en la hoja Pagos. Las columnas son nombre, día, horas, tarifa y pago. Luz trabajó 4 horas a 50, Iván 6 a 45, Sara 5 a 60 y Omar 3 a 55. La columna pago está vacía y E2 está seleccionada.
```

### Solución

Escribes `=C2*D2` en E2, porque las horas están en C y la tarifa en D, y arrastras hasta E5. Aparecen 200, 270, 300 y 165. En E4 queda `=C4*D4`: las horas y la tarifa de Sara.

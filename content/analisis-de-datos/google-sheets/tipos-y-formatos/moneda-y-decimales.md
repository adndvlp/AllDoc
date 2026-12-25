---
titulo: Moneda y decimales
orden: 30
ensena: moneda-personalizada
terminos: [moneda personalizada, monedas personalizadas]
referencia: https://support.google.com/docs/answer/56470?hl=es-419&co=GENIE.Platform%3DDesktop
busqueda: [Moneda y decimales, mostrar ingresos en mxn, moneda personalizada, pesos, dólares, sin decimales]
requiere: [analisis-de-datos/google-sheets/referencias/definicion, analisis-de-datos/google-sheets/referencias/absolutas]
---

## Qué aprenderás

A elegir en qué moneda y con cuántos decimales se ve un importe.

## Para qué sirve

La papelería cobró 2000.5 pesos mexicanos a una escuela y 80 dólares a un turista. Con el formato Moneda, los dos importes llevan el mismo símbolo y se confunden.

## Idea intuitiva

El formato Moneda es un sello con un solo dibujo: la moneda del país que sigue tu archivo. Para las demás necesitas otro sello. Cambiar de sello no cambia el dinero: el número de la celda es el mismo.

```datos
tablas:
  - nombre: con el formato Moneda
    columnas: [guarda, se ve]
    filas: [['2000.5', '$2,000.50'], ['80', $80.00]]
  - nombre: con una moneda para cada uno
    columnas: [guarda, se ve]
    filas: [['2000.5', 'MXN 2,000.50'], ['80', USD 80.00]]
operacion: elegir una moneda para cada celda
descripcion: Con el formato Moneda, 2000.5 y 80 se ven como $2,000.50 y $80.00. Con una moneda para cada celda se ven como MXN 2,000.50, en pesos mexicanos, y USD 80.00, en dólares. Los números guardados no cambian.
```

MXN y USD son los códigos internacionales del peso mexicano y del dólar estadounidense.

## Definición precisa

**Moneda personalizada** (Custom currency) es una opción de Formato > Número. Abre un cuadro donde buscas una moneda y eliges cómo se muestra, por ejemplo con decimales o sin ellos. Como todo formato de número, cambia solo lo que se ve: no convierte una moneda en otra.

## Ejemplo [1] · Mostrar un ingreso en pesos mexicanos

1. En Papelería, agrega una hoja y llámala Cobros. Escribe esta tabla empezando en A1:

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Papelería
  pestanas: […, Cobros]
hoja:
  datos:
    - ['cliente', 'cobro']
    - ['Escuela', '2000.5']
    - ['Turista', '80']
  pestana: Cobros
  mostrar: A1:B3
  seleccionar: B2
descripcion: La hoja Cobros antes de dar formato. La Escuela pagó 2000.5 y el Turista, 80. Está seleccionada B2.
```

2. Haz clic en B2 y elige Formato > Número > Moneda personalizada.
3. En el cuadro que se abre, escribe peso mexicano (Mexican Peso, si tu Google Sheets está en inglés). Elige esa moneda en la lista y haz clic en Aplicar (Apply):

```interfaz
app: google-sheets-monedas
resaltar: [moneda, lista]
valores:
  moneda: peso mexicano ▾
  botones: [Aplicar]
  lista: [Peso mexicano]
elegir:
  lista: Peso mexicano
descripcion: El cuadro Monedas personalizadas de Google Sheets. En el cuadro de texto dice peso mexicano. Debajo, en la lista, está elegido el Peso mexicano. A la derecha del texto hay una flecha, y al lado, el botón Aplicar.
```

La flecha de la derecha del cuadro de texto (▾) abre las opciones de la moneda. Ahí eliges si se ven los decimales.

### Resultado

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Papelería
  pestanas: […, Cobros]
hoja:
  datos:
    - ['cliente', 'cobro']
    - ['Escuela', 'MXN 2,000.50']
    - ['Turista', '80']
  pestana: Cobros
  mostrar: A1:B3
  seleccionar: B2
descripcion: La hoja Cobros después de aplicar el peso mexicano a B2. La celda se ve como MXN 2,000.50. B3 sigue mostrando 80.
```

B2 se ve como un importe en pesos mexicanos. En tu hoja el símbolo puede ser otro, como $. La coma separa los miles y el punto, los centavos. La celda sigue guardando 2000.5.

Repite los pasos en B3 con el dólar estadounidense, y ya nadie confundirá los dos cobros.

## Comprueba

Con la flecha eliges mostrar el peso mexicano sin decimales. ¿Qué número se ve en B2 y qué número guarda?

### Respuesta

Se ve 2,001, porque la mitad se redondea hacia arriba. Guarda 2000.5, y con ese número se hacen las cuentas.

## Error frecuente

Elegir el dólar para convertir los pesos en dólares. B2 pasa a verse USD 2,000.50, pero nadie hizo ninguna cuenta: ahora la celda dice que la escuela pagó 2000.50 dólares. Vuelve a elegir el peso mexicano. Para convertir necesitas una fórmula que use lo que cuesta un dólar.

## Para recordar

El símbolo dice qué moneda es; no cuánto vale en otra.

Si una hoja mezcla monedas, que cada importe lleve la suya.

## Ejercicio

Un dólar cuesta 20 pesos, y ese valor está en E1. Un hotel cobra en pesos y quiere ver los importes en dólares en la columna C. Alguien propone cambiar el formato de B2 y B3 a dólares. ¿Qué se vería en B2 y por qué está mal? ¿Qué escribes en C2 para arrastrarla hasta C3, y qué muestran las dos celdas?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Hotel
  pestanas: [Cuentas]
hoja:
  datos:
    - ['noche', 'pesos', 'dólares', 'un dólar', 20]
    - ['lunes', 1500, '', '', '']
    - ['martes', 900, '', '', '']
  pestana: Cuentas
  mostrar: A1:E3
  seleccionar: C2
descripcion: La hoja Cuentas del archivo Hotel. La noche del lunes costó 1500 pesos y la del martes, 900. La columna dólares está vacía. D1 dice un dólar y E1 contiene 20.
```

### Solución

En B2 se vería USD 1,500.00. Está mal porque son 1500 pesos, no 1500 dólares: solo cambió el símbolo.

En C2 va `=B2/$E$1`, que divide los pesos entre lo que cuesta un dólar. C2 muestra 75 y C3, 45. A esas dos celdas sí les puedes poner el formato de dólar.

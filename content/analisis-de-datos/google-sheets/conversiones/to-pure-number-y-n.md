---
titulo: TO_PURE_NUMBER y N
orden: 40
ensena: funcion-n
terminos: [función N]
requiere: [analisis-de-datos/google-sheets/conversiones/to-pure-number, analisis-de-datos/google-sheets/conversiones/value, analisis-de-datos/google-sheets/operadores-y-formulas/comparaciones]
referencia: https://support.google.com/docs/answer/3093357?hl=es-419
busqueda: [TO_PURE_NUMBER y N, convertir booleanos a indicadores, función N, convertir TRUE en 1, sumar respuestas verdaderas, cambiar verdadero por uno]
---

## Qué aprenderás

A convertir un sí o un no en 1 o 0 para poder sumarlo.

## Para qué sirve

Una columna dice TRUE si el alumno entregó la tarea y FALSE si no. Quieres sumar las entregas de cada mes, y SUM solo suma números.

## Idea intuitiva

En una clase preguntan quién va a la excursión. Cada mano levantada cuenta 1 y las demás, 0. N hace eso con cada respuesta:

```datos
tablas:
  - nombre: las manos
    columnas: ['respuesta', 'N da']
    filas:
      - ['TRUE', '1']
      - ['FALSE', '0']
      - ['TRUE', '1']
descripcion: La primera respuesta es TRUE y N da 1. La segunda es FALSE y N da 0. La tercera es TRUE y N da 1.
```

## Definición precisa

La **función N** recibe un dato y devuelve siempre un número:

- TRUE da 1 y FALSE da 0;
- un número da el mismo número, y una fecha, su número de serie;
- un texto da 0.

En los textos se distingue de TO_PURE_NUMBER, que los devuelve sin cambios.

## Ejemplo [1] · Convertir TRUE y FALSE en números

En Practica, escribe la primera fórmula en A1 y la segunda en A2, y pulsa Entrar después de cada una. Luego vuelve a hacer clic en A2.

```excel probar
=N(TRUE)
=N(FALSE)
```

### Resultado

```text
1
0
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=N(FALSE)'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - [1, '']
    - [0, '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A2
descripcion: La hoja Practica después de pulsar Entrar en las dos celdas y volver a A2. A1 muestra 1 y A2, 0.
```

Al sumar las dos celdas da 1: había un solo TRUE.

## Comprueba

¿Cuánto da `=N(5>4)+N(3>4)`?

### Respuesta

Da 1. La primera comparación es verdadera y vale 1. La segunda es falsa y vale 0.

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=N(5>4)+N(3>4)'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - [1, '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica con la fórmula escrita en A1. La celda muestra 1.
```

## Error frecuente

Usar N con números que llegaron como texto. En B3, 15 es un texto:

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Zoológico
  barra-de-formulas: '=SUM(C2:C4)'
  pestanas: [Visitas]
hoja:
  datos:
    - ['grupo', 'niños', 'N']
    - ['A', 20, 20]
    - ['B', '15', 0]
    - ['C', 30, 30]
    - ['suma', '', 50]
  pestana: Visitas
  mostrar: A1:C5
  seleccionar: C5
  texto: [B3]
descripcion: La hoja Visitas del archivo Zoológico. Los grupos A, B y C tienen 20, 15 y 30 niños, y el 15 está guardado como texto. En la columna C, N da 20, 0 y 30. C5 muestra la suma, 50.
```

La suma correcta es 65. N cambió el texto 15 por 0, y no hay ningún error que te avise. Para leerlo como número usa `=VALUE(B3)`, que da 15.

## Para recordar

Un 0 de N puede ser un cero, un no o un texto.

## Ejercicio

En un curso de idiomas se aprueba con 6. ¿Qué escribes en C2 para ver 1 si la persona aprobó y 0 si no, y copiarlo hasta C4? ¿Qué te dice C5, que tiene `=SUM(C2:C4)`?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Idiomas
  pestanas: [Notas]
hoja:
  datos:
    - ['nombre', 'nota', 'aprobó']
    - ['Eva', 7, '']
    - ['Gil', 5, '']
    - ['Paz', 9, '']
    - ['suma', '', 0]
  pestana: Notas
  mostrar: A1:C5
  seleccionar: C2
descripcion: La hoja Notas del archivo Idiomas. Eva tiene un 7, Gil un 5 y Paz un 9. La columna aprobó está vacía y la suma, en C5, todavía es 0.
```

### Solución

En C2, `=N(B2>=6)`:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Idiomas
  barra-de-formulas: '=N(B2>=6)'
  pestanas: [Notas]
hoja:
  datos:
    - ['nombre', 'nota', 'aprobó']
    - ['Eva', 7, 1]
    - ['Gil', 5, 0]
    - ['Paz', 9, 1]
    - ['suma', '', 2]
  pestana: Notas
  mostrar: A1:C5
  seleccionar: C2
descripcion: La hoja Notas con la fórmula copiada hasta C4. Eva muestra 1; Gil, 0, y Paz, 1. C5 muestra 2.
```

C5 dice cuántas personas aprobaron: 2. La comparación da TRUE o FALSE, y N la convierte en algo que SUM puede sumar.

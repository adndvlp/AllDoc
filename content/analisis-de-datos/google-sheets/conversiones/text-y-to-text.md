---
titulo: TEXT y TO_TEXT
orden: 30
ensena: funcion-text
terminos: [función TEXT, TEXTO]
requiere: [analisis-de-datos/google-sheets/conversiones/to-text, analisis-de-datos/google-sheets/tipos-y-formatos/fecha-como-numero]
referencia: https://support.google.com/docs/answer/3094139?hl=es-419
busqueda: [TEXT y TO_TEXT, crear etiqueta mensual, TEXT, TEXTO, mostrar solo el mes y el año, poner ceros delante, dar forma a una fecha]
---

## Qué aprenderás

A convertir un número o una fecha en texto con la forma que tú elijas.

## Para qué sirve

Quieres rotular cada venta con su mes, como 2026-08. La celda guarda la fecha completa, con su día. TO_TEXT conservaría el día, porque conserva todo lo que se ve.

## Idea intuitiva

Con la misma masa haces galletas en forma de estrella o de luna: depende del molde. En TEXT la masa es el número o la fecha, y el molde lo escribes tú entre comillas. Con la fecha 1 de agosto de 2026:

```datos
tablas:
  - nombre: tres moldes
    columnas: ['molde', 'sale']
    filas:
      - ['yyyy-mm', '2026-08']
      - ['dd/mm/yyyy', '01/08/2026']
      - ['yyyy', '2026']
descripcion: Con el molde yyyy-mm sale 2026-08. Con dd/mm/yyyy sale 01/08/2026. Con yyyy sale solo 2026.
```

## Definición precisa

La **función TEXT** (TEXTO en español) recibe un número o una fecha y un formato entre comillas. Devuelve un texto con esa forma. El formato se arma con estas piezas:

- `yyyy` es el año, `mm` el mes y `dd` el día, los dos con dos cifras (son las iniciales de year, month y day).
- `0` es un número sin decimales; `0.00`, con dos, y `0%`, un porcentaje.
- `000` pide tres cifras como mínimo y rellena con ceros las que falten.

Un mismo formato no puede mezclar las letras de las fechas con los ceros de los números.

## Ejemplo [1] · Crear una etiqueta con el mes

B2 de Ventas guarda la fecha del primer pedido, 2026-08-01.

1. En Practica, haz clic en A1.
2. Escribe esta fórmula y pulsa Entrar:

```excel probar
=TEXT(Ventas!B2,"yyyy-mm")
```

3. Vuelve a hacer clic en A1.

### Resultado

```text
2026-08
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=TEXT(Ventas!B2,"yyyy-mm")'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['2026-08', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica después de pulsar Entrar y volver a A1. La celda muestra 2026-08 y la barra de fórmulas, =TEXT(Ventas!B2,"yyyy-mm").
```

El formato pide el año, un guion y el mes. El día no sale porque no está en el molde. En Ventas, B2 sigue guardando la fecha completa; lo de Practica es un texto, hecho para leerse.

## Comprueba

¿Qué muestra `=TEXT(7,"000")`?

### Respuesta

Muestra 007. El 7 tiene una sola cifra, y el formato pide tres.

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=TEXT(7,"000")'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['007', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica con la fórmula escrita en A1. La celda muestra 007.
```

## Error frecuente

Olvidar las comillas del formato:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=TEXT(Ventas!B2,yyyy-mm)'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['#NAME?', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: 'La hoja Practica con =TEXT(Ventas!B2,yyyy-mm). A1 muestra el error #NAME?'
```

Sin comillas, Google Sheets busca algo que se llame yyyy y no lo encuentra. Escribe `"yyyy-mm"`.

## Para recordar

Si la celda ya se ve como quieres, basta con TO_TEXT.

## Ejercicio

Un teatro prepara su programa. ¿Qué escribes en C2 para leer 04/09: Coro, con el día primero, y poder copiarlo hasta C3? ¿Qué cambias para un país donde se escribe primero el mes?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Programa
  pestanas: [Septiembre]
hoja:
  datos:
    - ['fecha', 'función', 'cartel']
    - ['2026-09-04', 'Coro', '']
    - ['2026-09-12', 'Banda', '']
  pestana: Septiembre
  mostrar: A1:C3
  seleccionar: C2
descripcion: La hoja Septiembre del archivo Programa. El 4 de septiembre de 2026 actúa el Coro y el 12, la Banda. La columna cartel está vacía y C2, seleccionada.
```

### Solución

En C2, `=TEXT(A2,"dd/mm")&": "&B2`:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Programa
  barra-de-formulas: '=TEXT(A2,"dd/mm")&": "&B2'
  pestanas: [Septiembre]
hoja:
  datos:
    - ['fecha', 'función', 'cartel']
    - ['2026-09-04', 'Coro', '04/09: Coro']
    - ['2026-09-12', 'Banda', '12/09: Banda']
  pestana: Septiembre
  mostrar: A1:C3
  seleccionar: C2
descripcion: 'La hoja Septiembre con la fórmula copiada hasta C3. La columna cartel dice 04/09: Coro y 12/09: Banda.'
```

Para el otro país cambias `"dd/mm"` por `"mm/dd"`, y sale 09/04: Coro. Las fechas de la columna A no se tocan.

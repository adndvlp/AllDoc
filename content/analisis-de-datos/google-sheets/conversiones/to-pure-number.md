---
titulo: TO_PURE_NUMBER
orden: 35
ensena: funcion-to-pure-number
terminos: [TO_PURE_NUMBER]
requiere: [analisis-de-datos/google-sheets/tipos-y-formatos/configuracion-regional]
referencia: https://support.google.com/docs/answer/3094243?hl=es-419
busqueda: [TO_PURE_NUMBER, ver el número guardado, quitar el formato, número de una fecha, número sin formato]
---

## Qué aprenderás

A sacar el número que guarda una celda sin cambiarle el formato.

## Para qué sirve

Ya viste el número de una fecha cambiando el formato de su celda (en «Fecha como número»), y después tuviste que devolverle el de fecha. A veces quieres las dos cosas a la vez: la fecha en una columna y su número en la de al lado.

## Idea intuitiva

En una fiesta de disfraces hay un león y un pirata, y debajo de cada disfraz hay una persona. Un número también puede ir disfrazado de porcentaje, de moneda o de fecha. TO_PURE_NUMBER lo muestra sin el disfraz:

```datos
tablas:
  - nombre: sin disfraz
    columnas: ['se ve', 'es']
    filas:
      - ['25.00%', '0.25']
      - ['$75.00', '75']
      - ['1/5/2026', '46027']
descripcion: Lo que se ve 25.00% es 0.25. Lo que se ve $75.00 es 75. Lo que se ve 1/5/2026 es 46027.
```

## Definición precisa

La función **TO_PURE_NUMBER** recibe un dato y devuelve su número sin formato de porcentaje, moneda, fecha u hora. La celda de origen conserva el suyo. Si el dato no es un número, lo devuelve sin cambios.

## Ejemplo [numero-de-una-fecha] · Ver una fecha y su número

En la hoja Pedidos de Papelería, B2 guarda la fecha 5 de enero de 2026 y la muestra como 1/5/2026.

1. Abre Papelería y haz clic en la pestaña Pedidos. En C1 escribe número.
2. En C2 escribe esta fórmula y pulsa Entrar:

```excel
=TO_PURE_NUMBER(B2)
```

3. Vuelve a hacer clic en C2.

### Resultado

```text
46027
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Papelería
  barra-de-formulas: '=TO_PURE_NUMBER(B2)'
  pestanas: […, Pedidos]
hoja:
  datos:
    - ['pedido', 'fecha', 'número']
    - [101, '1/5/2026', 46027]
    - [102, '2026-01-10', '']
  pestana: Pedidos
  mostrar: A1:C3
  seleccionar: C2
descripcion: La hoja Pedidos de Papelería después de pulsar Entrar y volver a C2. B2 se ve 1/5/2026 y C2, 46027.
```

46027 es el número de serie de esa fecha. B2 se sigue viendo como antes.

## Comprueba

B1 se ve 25.00% (es la de la hoja Resumen). ¿Qué muestra `=TO_PURE_NUMBER(B1)`?

### Respuesta

Muestra 0.25. Es la cuarta parte de 1, el número que escribiste antes de elegir el formato Porcentaje.

## Error frecuente

Usarla para convertir un texto en número. C2 pregunta con ISNUMBER si el 001 ya lo es:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Papelería
  barra-de-formulas: '=ISNUMBER(TO_PURE_NUMBER(A2))'
  pestanas: […, Códigos]
hoja:
  datos:
    - ['código', '¿es número?', '¿y ahora?']
    - ['001', 'FALSE', 'FALSE']
    - ['', '', '']
  pestana: Códigos
  mostrar: A1:C3
  seleccionar: C2
descripcion: La hoja Códigos de Papelería. A2 guarda el texto 001 y B2 muestra FALSE. C2 contiene =ISNUMBER(TO_PURE_NUMBER(A2)) y también muestra FALSE.
```

El 001 de A2 es un texto. No lleva ningún disfraz que quitar y sale igual. Leer un número escrito como texto es el trabajo de VALUE: `=VALUE(A2)` da 1.

## Para recordar

Sirve para mirar qué hay de verdad en una celda ajena.

## Ejercicio

Tres celdas de un archivo se ven así. ¿Qué muestra TO_PURE_NUMBER con cada una? ¿Cambia lo que se ve en ellas?

```datos
tablas:
  - nombre: tres celdas
    columnas: ['dato', 'se ve']
    filas:
      - ['importe', '$1,250.00']
      - ['interés', '8.50%']
      - ['entrada', '12:00 PM']
descripcion: El importe se ve $1,250.00; el interés, 8.50%, y la hora de entrada, 12:00 PM, el mediodía.
```

### Solución

- El importe da 1250: el signo, la coma y los ceros eran del formato.
- El interés da 0.085, porque 8.50 de cada 100 es 8.5 ÷ 100.
- La entrada da 0.5. Una hora se guarda como fracción de un día, y al mediodía ha pasado la mitad.

Las tres celdas se siguen viendo igual. El número sale en la celda donde escribes la fórmula.

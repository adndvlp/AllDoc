---
titulo: ISBLANK
orden: 20
ensena: funcion-isblank
terminos: [ISBLANK, ESBLANCO]
requiere: [analisis-de-datos/google-sheets/vacios-errores-y-diagnostico/texto-vacio]
referencia: https://support.google.com/docs/answer/3093290?hl=es-419
busqueda: [ISBLANK, diferenciar vacío y cadena vacía, ESBLANCO, celda realmente vacía, espacio que no se ve]
---

## Qué aprenderás

A distinguir una celda vacía de otra que solo lo parece.

## Para qué sirve

Vas a escribir un número en una celda que se ve en blanco. Si dentro había una fórmula, la pierdes sin darte cuenta.

## Idea intuitiva

En la mesa hay dos sobres cerrados. Uno está vacío y el otro lleva una hoja en blanco. Por fuera son iguales. Si preguntas «¿tiene algo dentro?», la respuesta cambia.

```datos
tablas:
  - nombre: dos sobres
    columnas: ['dentro', 'por fuera', '¿algo?']
    filas:
      - ['nada', 'igual', 'no']
      - ['una hoja', 'igual', 'sí']
descripcion: Dos sobres que se ven iguales. El primero no tiene nada dentro. El segundo tiene una hoja en blanco, así que sí tiene algo.
```

## Definición precisa

La función **ISBLANK** (ESBLANCO en español) devuelve TRUE solo si la celda no contiene nada. Un espacio, un 0 o una fórmula son contenido, aunque la celda se vea en blanco:

```datos
tablas:
  - nombre: lo mismo, visto de dos maneras
    columnas: ['celda', '=""', 'ISBLANK']
    filas:
      - ['no tiene nada', 'TRUE', 'TRUE']
      - ['da texto vacío', 'TRUE', 'FALSE']
      - ['un espacio', 'FALSE', 'FALSE']
      - ['0', 'FALSE', 'FALSE']
descripcion: Cuatro celdas y dos preguntas. Si no tiene nada, las dos dan TRUE. Si una fórmula da texto vacío, compararla con dos comillas da TRUE e ISBLANK, FALSE. Con un espacio o un 0, las dos dan FALSE.
```

## Ejemplo [1] · Diferenciar vacío y cadena vacía

Hazlo en la hoja Hoy de Papelería, la que hiciste en «Texto vacío». B3 y D3 se ven en blanco.

1. Escribe «¿B3 vacía?» en A6 y «¿D3 vacía?» en A7.
2. En B6 escribe `=ISBLANK(B3)` y pulsa Entrar.
3. En B7 escribe `=ISBLANK(D3)`, pulsa Entrar y vuelve a hacer clic en B7.

### Resultado

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Papelería
  barra-de-formulas: "=ISBLANK(D3)"
  pestanas: [Hoy]
hoja:
  datos:
    - ['artículo', 'cantidad', 'precio', 'total']
    - ['lápiz', 4, 5, 20]
    - ['regla', '', 12, '']
    - ['goma', 2, 8, 16]
    - ['', '', '', '']
    - ['¿B3 vacía?', 'TRUE', '', '']
    - ['¿D3 vacía?', 'FALSE', '', '']
  pestana: Hoy
  mostrar: A1:D7
  seleccionar: B7
descripcion: La hoja Hoy del archivo Papelería después de pulsar Entrar en B6 y en B7. B3 y D3 se ven en blanco. B6 pregunta por B3 y muestra TRUE. B7, seleccionada, pregunta por D3 y muestra FALSE.
```

En B3 nunca escribiste nada: TRUE. D3 contiene la fórmula que devuelve un texto vacío: FALSE. Si escribieras un número en D3, perderías esa fórmula.

## Comprueba

Imagina que escribes 0 en B3. ¿Qué mostrarían B6 y D3?

### Respuesta

B6, FALSE: un 0 es contenido. D3, 0: ya hay cantidad, y 0 × 12 es 0.

## Error frecuente

Borrar una celda con la barra espaciadora. Raúl parece no tener teléfono, igual que Nora, pero la columna C solo encuentra a Nora:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Invitados
  barra-de-formulas: "=ISBLANK(B3)"
  pestanas: [Teléfonos]
hoja:
  datos:
    - ['persona', 'teléfono', '¿falta?']
    - ['Eva', '555-0101', 'FALSE']
    - ['Raúl', ' ', 'FALSE']
    - ['Nora', '', 'TRUE']
  pestana: Teléfonos
  mostrar: A1:C4
  seleccionar: C3
descripcion: La hoja Teléfonos del archivo Invitados. Eva tiene teléfono. Las celdas de Raúl y de Nora se ven en blanco, pero la columna que pregunta si falta dice FALSE para Raúl y TRUE para Nora.
```

En B3 quedó un espacio. Haz clic en ella y pulsa la tecla que borra hacia la izquierda (Retroceso): ahora sí se queda sin nada, y C3 cambia a TRUE.

## Para recordar

`=""` pregunta cómo se ve la celda; ISBLANK, qué hay dentro.

## Ejercicio

Una hoja tiene cuatro celdas, y esto es lo que se escribió en cada una:

```datos
tablas:
  - nombre: lo que se escribió
    columnas: ['celda', 'contenido']
    filas:
      - ['B2', '12']
      - ['B3', '(nada)']
      - ['B4', '=IF(B2>50,"mucho","")']
      - ['B5', '0']
descripcion: Cuatro celdas. B2 tiene 12. En B3 no se escribió nada. B4 tiene una fórmula que dice mucho si B2 pasa de 50 y, si no, da un texto vacío. B5 tiene 0.
```

¿Cuáles se ven en blanco? ¿Qué da ISBLANK con cada una? ¿En cuál puedes escribir sin perder nada?

### Solución

Se ven en blanco B3 y B4, porque 12 no pasa de 50. ISBLANK da FALSE, TRUE, FALSE y FALSE. Solo B3 está libre: en B4 perderías la fórmula.

---
titulo: TRIM
orden: 33
ensena: funcion-trim
terminos: [TRIM, ESPACIOS]
requiere: [analisis-de-datos/google-sheets/texto/len, analisis-de-datos/google-sheets/busqueda-y-referencia/match]
referencia: https://support.google.com/docs/answer/3094140?hl=es-419
busqueda: [TRIM, ESPACIOS, quitar espacios de más, espacios al principio o al final, no encuentra un nombre que sí está]
---

## Qué aprenderás

A quitar los espacios que sobran en un texto.

## Para qué sirve

Copias una lista de otro programa y la hoja no encuentra a Ana, aunque la ves ahí. Detrás de la última letra puede haber un espacio. Para la hoja, ese texto es otro.

## Idea intuitiva

Los espacios no se ven, y por eso cuesta encontrarlos. Aquí cada punto es un espacio:

```datos
tablas:
  - nombre: espacios
    columnas: ['momento', 'texto']
    filas:
      - ['antes', '··Ana···Paz·']
      - ['después', 'Ana·Paz']
descripcion: Antes hay dos espacios delante de Ana, tres entre Ana y Paz y uno al final. Después solo queda uno, entre las dos palabras.
```

## Definición precisa

La función **TRIM** (ESPACIOS en español) recibe un texto y devuelve el mismo sin los espacios que sobran. Quita todos los del principio y todos los del final. Entre palabra y palabra deja uno.

## Ejemplo [nombre-limpio] · Limpiar un nombre copiado

El nombre de la primera fórmula trae los espacios del dibujo anterior. La segunda cuenta los caracteres que quedan.

En Practica, escribe la primera fórmula en A1 y la segunda en A2, y pulsa Entrar después de cada una. Luego vuelve a hacer clic en A2.

```excel probar
=TRIM("  Ana   Paz ")
=LEN(A1)
```

### Resultado

```text
Ana Paz
7
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=LEN(A1)'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['Ana Paz', '']
    - [7, '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A2
descripcion: La hoja Practica después de pulsar Entrar en las dos celdas y volver a A2. A1 muestra Ana Paz y A2, 7.
```

El texto entre comillas tenía 12 caracteres. TRIM quitó cinco espacios: dos delante, uno detrás y dos de los tres de en medio.

## Comprueba

¿Qué muestra `=TRIM("  Río  de la   Plata ")`? ¿Cuántos espacios quedan?

### Respuesta

Muestra Río de la Plata. Quedan tres, uno entre cada dos palabras.

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=TRIM("  Río  de la   Plata ")'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['Río de la Plata', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica con la fórmula escrita en A1. La celda muestra Río de la Plata, con un solo espacio entre cada dos palabras.
```

## Error frecuente

Limpiar en otra columna y seguir buscando en la de antes. Los nombres de A2 y A3 llegaron con un espacio al final. B2 y B3 ya están limpias, pero D2 no encuentra a Ana:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Cena
  barra-de-formulas: '=MATCH("Ana",A2:A3,0)'
  pestanas: [Mesas]
hoja:
  datos:
    - ['nombre', 'limpio', '', 'lugar de Ana']
    - ['Leo ', 'Leo', '', '#N/A']
    - ['Ana ', 'Ana', '', '']
  pestana: Mesas
  mostrar: A1:D3
  seleccionar: D2
descripcion: 'La hoja Mesas del archivo Cena. En A2 y A3 están Leo y Ana, cada uno con un espacio al final. En B2 y B3 están los mismos nombres sin él. D2 busca a Ana en A2:A3 y muestra #N/A.'
```

TRIM no toca la columna A: allí el espacio sigue. Busca en la columna limpia, con `=MATCH("Ana",B2:B3,0)`, y D2 mostrará 2.

## Nota

Los textos copiados de una página web pueden traer un espacio especial, que se ve igual y que TRIM no quita. Lo notas porque LEN sigue contando uno de más.

## Para recordar

Lo que no se ve también cuenta.

## Ejercicio

Una maestra copió estos nombres de un correo y contó los caracteres de cada celda. ¿Qué escribes en C2 para saber cuántos espacios sobran y copiarlo hasta C4?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Taller de cocina
  pestanas: [Nombres]
hoja:
  datos:
    - ['nombre', 'caracteres', 'sobran']
    - ['Leo ', 4, '']
    - [' Eva  Ríos', 10, '']
    - ['Noé', 3, '']
  pestana: Nombres
  mostrar: A1:C4
  seleccionar: C2
descripcion: La hoja Nombres del archivo Taller de cocina. Leo tiene 4 caracteres; Eva Ríos, 10, y Noé, 3. La columna sobran está vacía y C2, seleccionada.
```

### Solución

En C2, `=B2-LEN(TRIM(A2))`:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Taller de cocina
  barra-de-formulas: '=B2-LEN(TRIM(A2))'
  pestanas: [Nombres]
hoja:
  datos:
    - ['nombre', 'caracteres', 'sobran']
    - ['Leo ', 4, 1]
    - [' Eva  Ríos', 10, 2]
    - ['Noé', 3, 0]
  pestana: Nombres
  mostrar: A1:C4
  seleccionar: C2
descripcion: La hoja Nombres con la fórmula copiada hasta C4. La columna sobran muestra 1, 2 y 0.
```

TRIM limpia el nombre, LEN lo mide ya limpio y la resta dice cuántos se fueron. Eva Ríos limpio tiene 8 caracteres, y tenía 10.

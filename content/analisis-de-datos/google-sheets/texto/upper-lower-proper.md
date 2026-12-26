---
titulo: UPPER LOWER PROPER
orden: 50
ensena: funcion-upper
terminos: [UPPER, LOWER, PROPER, MAYUSC, MINUSC, NOMPROPIO]
requiere: [analisis-de-datos/google-sheets/texto/definicion]
referencia: https://support.google.com/docs/answer/3094133?hl=es-419
busqueda: [UPPER LOWER PROPER, normalizar nombre y correo, MAYUSC, MINUSC, NOMPROPIO, pasar a minúsculas, poner la primera letra en mayúscula]
---

## Qué aprenderás

A cambiar un texto a mayúsculas, a minúsculas o con mayúscula inicial en cada palabra.

## Para qué sirve

En una lista de inscripción, una persona escribe su nombre en mayúsculas, otra en minúsculas y otra mezcla. Antes de imprimirla quieres que todos se vean igual.

## Idea intuitiva

Son las mismas letras con tres vestidos distintos. Cada función pone siempre el suyo, venga como venga el texto. Aquí entra ana LOPEZ:

```datos
tablas:
  - nombre: ana LOPEZ
    columnas: ['función', 'sale']
    filas:
      - ['UPPER', 'ANA LOPEZ']
      - ['LOWER', 'ana lopez']
      - ['PROPER', 'Ana Lopez']
descripcion: El texto ana LOPEZ pasa por tres funciones. UPPER da ANA LOPEZ; LOWER, ana lopez, y PROPER, Ana Lopez.
```

## Definición precisa

Las tres funciones reciben un texto y devuelven el mismo con otras letras:

- **UPPER** (MAYUSC en español) lo pasa todo a mayúsculas;
- **LOWER** (MINUSC), todo a minúsculas;
- **PROPER** (NOMPROPIO) pone en mayúscula la primera letra de cada palabra y las demás en minúscula.

Las cifras y los signos salen igual.

## Ejemplo [1] · Normalizar nombre y correo

Una persona se inscribió como ana lopez, con el correo ANA@EXAMPLE.COM.

En Practica, escribe la primera fórmula en A1 y la segunda en A2, y pulsa Entrar después de cada una. Luego vuelve a hacer clic en A2.

```excel probar
=PROPER("ana lopez")
=LOWER("ANA@EXAMPLE.COM")
```

### Resultado

```text
Ana Lopez
ana@example.com
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=LOWER("ANA@EXAMPLE.COM")'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['Ana Lopez', '']
    - ['ana@example.com', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A2
descripcion: La hoja Practica después de pulsar Entrar en las dos celdas y volver a A2. A1 muestra Ana Lopez y A2, ana@example.com.
```

El nombre queda listo para una etiqueta. Los correos se suelen guardar en minúsculas, y así todos siguen la misma regla.

## Comprueba

¿Qué muestra `=PROPER("hotel SOL 3")`?

### Respuesta

Muestra Hotel Sol 3. La O y la L pasan a minúscula, aunque ya estuvieran en mayúscula, y el 3 no cambia.

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=PROPER("hotel SOL 3")'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['Hotel Sol 3', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica con la fórmula escrita en A1. La celda muestra Hotel Sol 3.
```

## Error frecuente

Confiar en PROPER para todos los nombres. Querías Juan de la Cruz:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Maratón
  barra-de-formulas: '=PROPER(A2)'
  pestanas: [Dorsales]
hoja:
  datos:
    - ['escrito', 'para imprimir']
    - ['JUAN DE LA CRUZ', 'Juan De La Cruz']
    - ['EVA SOTO', 'Eva Soto']
  pestana: Dorsales
  mostrar: A1:B3
  seleccionar: B2
descripcion: La hoja Dorsales del archivo Maratón. En A2 dice JUAN DE LA CRUZ y en B2, Juan De La Cruz, con mayúscula también en De y en La. En B3 dice Eva Soto.
```

PROPER no sabe qué palabras son cortas o menos importantes: a todas les pone mayúscula. En esas celdas escribe el nombre a mano, en lugar de la fórmula.

## Para recordar

Revisa los apellidos con de, del y la.

## Ejercicio

Un vivero prepara letreros con la planta en mayúsculas y el pasillo con mayúscula inicial. ¿Qué escribes en C2 y en D2 para poder copiarlo hasta la fila 3?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Vivero
  pestanas: [Letreros]
hoja:
  datos:
    - ['planta', 'pasillo', 'letrero 1', 'letrero 2']
    - ['Rosa', 'sol', '', '']
    - ['menta', 'SOMBRA', '', '']
  pestana: Letreros
  mostrar: A1:D3
  seleccionar: C2
descripcion: La hoja Letreros del archivo Vivero. La fila 2 dice Rosa y sol; la 3, menta y SOMBRA. Las columnas letrero 1 y letrero 2 están vacías. C2 está seleccionada.
```

### Solución

En C2, `=UPPER(A2)`. En D2, `=PROPER(B2)`:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Vivero
  barra-de-formulas: '=PROPER(B2)'
  pestanas: [Letreros]
hoja:
  datos:
    - ['planta', 'pasillo', 'letrero 1', 'letrero 2']
    - ['Rosa', 'sol', 'ROSA', 'Sol']
    - ['menta', 'SOMBRA', 'MENTA', 'Sombra']
  pestana: Letreros
  mostrar: A1:D3
  seleccionar: D2
descripcion: La hoja Letreros con las dos fórmulas copiadas hasta la fila 3. La fila 2 muestra ROSA y Sol; la 3, MENTA y Sombra.
```

SOMBRA baja a minúsculas menos la primera letra. A sol solo le cambia la primera.

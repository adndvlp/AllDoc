---
titulo: IFERROR
orden: 40
ensena: funcion-iferror
terminos: [IFERROR, SI.ERROR]
requiere: [analisis-de-datos/google-sheets/celdas-y-rangos/autorrelleno, analisis-de-datos/google-sheets/vacios-errores-y-diagnostico/errores-de-formula]
referencia: https://support.google.com/docs/answer/3093304?hl=es-419
busqueda: [IFERROR, evitar dividir por cero, SI.ERROR, cambiar un error por un mensaje, quitar errores]
---

## Qué aprenderás

A mostrar un mensaje claro en lugar de un error que ya esperabas.

## Para qué sirve

Una hoja con el costo de cada pieza la va a leer otra persona. Algunas cajas todavía no tienen la cantidad anotada, y ahí sale un error (`#DIV/0!`). Tú sabes por qué; quien la lee, no.

## Idea intuitiva

Vas a la panadería con un encargo: «trae pan de ajo y, si no se puede, avísame». Si hay, traes el pan. Si algo falla, traes el aviso.

```datos
tablas:
  - nombre: el encargo
    columnas: ['¿se pudo?', 'traes']
    filas:
      - ['sí', 'pan de ajo']
      - ['no', 'un aviso']
descripcion: Dos finales para el encargo. Si se pudo, traes pan de ajo. Si no se pudo, traes un aviso.
```

## Definición precisa

La función **IFERROR** (SI.ERROR en español) recibe dos argumentos:

1. la cuenta que quieres hacer;
2. lo que se muestra si esa cuenta da un error.

Si la cuenta sale bien, devuelve su resultado y no usa el segundo argumento.

## Ejemplo [1] · Evitar dividir por cero

Prueba con una división imposible: 100 entre 0.

1. En Practica, haz clic en A1.
2. Escribe esta fórmula y pulsa Entrar:

```excel probar
=IFERROR(100/0,"Sin denominador")
```

3. Vuelve a hacer clic en A1.

### Resultado

```text
Sin denominador
```

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=IFERROR(100/0,"Sin denominador")'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - ['Sin denominador', '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica después de pulsar Entrar y volver a A1. La celda muestra Sin denominador y la barra de fórmulas, la fórmula con IFERROR.
```

Sola, `=100/0` mostraría un error (`#DIV/0!`). IFERROR lo recibe y lo cambia por el texto. El denominador es el número entre el que divides, y aquí es 0.

## Comprueba

¿Qué muestra `=IFERROR(100/4,"Sin denominador")`?

### Respuesta

Muestra 25. La cuenta sale bien, y el mensaje no se usa.

## Error frecuente

Ponerla antes de comprobar la cuenta. Esta fórmula dice que la tienda vendió 0, cuando vendió 2400:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Tienda
  barra-de-formulas: '=IFERROR(SUMM(Ventas!J2:J9),0)'
  pestanas: [Ventas, Clientes, Productos, Practica]
hoja:
  datos:
    - [0, '']
    - ['', '']
  pestana: Practica
  mostrar: A1:B2
  seleccionar: A1
descripcion: La hoja Practica con la función SUM mal escrita, con dos emes, dentro de IFERROR. A1 muestra 0.
```

SUM está mal escrita, con dos emes. La fórmula daba un error (`#NAME?`), e IFERROR lo cambió por un 0 que parece un resultado. Escribe primero la cuenta sola; cuando funcione, métela dentro de IFERROR. Y elige un mensaje que nadie confunda con un dato.

## Para recordar

IFERROR cambia lo que se ve; lo que falló sigue ahí.

## Ejercicio

Varias mesas de un restaurante dividen su cuenta. ¿Qué escribes en D2 para que diga cuánto paga cada persona, o «revisar» si no se puede calcular, y copiarlo hasta D4? ¿Qué muestran las tres celdas? ¿Las que dicen «revisar» tienen todas el mismo problema?

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Restaurante
  pestanas: [Mesas]
hoja:
  datos:
    - ['mesa', 'cuenta', 'gente', 'c/u']
    - [1, 300, 4, '']
    - [2, 240, '', '']
    - [3, 90, 'tres', '']
  pestana: Mesas
  mostrar: A1:D4
  seleccionar: D2
descripcion: La hoja Mesas del archivo Restaurante. La mesa 1 debe 300 y son 4. La mesa 2 debe 240 y la cantidad de gente está vacía. La mesa 3 debe 90 y la cantidad de gente dice tres, con letras. La columna D está vacía.
```

### Solución

En D2, `=IFERROR(B2/C2,"revisar")`:

```interfaz
app: google-sheets
resaltar: [barra-de-formulas, cuadricula]
valores:
  nombre-del-archivo: Restaurante
  barra-de-formulas: "=IFERROR(B2/C2,\"revisar\")"
  pestanas: [Mesas]
hoja:
  datos:
    - ['mesa', 'cuenta', 'gente', 'c/u']
    - [1, 300, 4, 75]
    - [2, 240, '', 'revisar']
    - [3, 90, 'tres', 'revisar']
  pestana: Mesas
  mostrar: A1:D4
  seleccionar: D2
descripcion: La hoja Mesas con la fórmula copiada hasta D4. La mesa 1 muestra 75. Las mesas 2 y 3 muestran revisar.
```

No es el mismo problema. En la 2 falta el dato (`#DIV/0!`). En la 3 hay una palabra donde iba un número (`#VALUE!`). IFERROR cambia los dos por el mismo mensaje.

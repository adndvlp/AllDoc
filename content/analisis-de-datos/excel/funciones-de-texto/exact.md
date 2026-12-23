---
titulo: EXACT
orden: 90
busqueda: [IGUAL, case sensitive]
ensena: funcion-exact
terminos: [EXACT, función IGUAL]
referencia: https://support.microsoft.com/es-es/excel/functions/exact-function
---

## Qué aprenderás

A detectar diferencias de mayúsculas, espacios y otros caracteres.

## Para qué sirve

En el catálogo, ABC y abc identifican productos distintos. Necesitas comprobar si un código se copió respetando la escritura original.

## Idea intuitiva

Compara dos tiras de letras, posición por posición. Una sola diferencia basta para rechazar la copia.

```datos
tablas:
  - nombre: copias
    columnas: [original, copia, ¿idénticos?]
    filas: [[ABC, ABC, sí], [ABC, abc, no], [ABC, AB C, no]]
    resaltar: {filas: [2]}
descripcion: La copia resaltada usa letras minúsculas. La última tiene un espacio adicional. Solo la primera reproduce los tres caracteres.
```

## Definición precisa

EXACT (IGUAL) devuelve TRUE cuando los dos textos coinciden carácter por carácter, incluidas las mayúsculas. Una diferencia en el color o el tamaño de la letra no cambia el texto.

## Ejemplo [1] · Verificar dos códigos letra a letra

1. En A581 de Scratch escribe EXACT con dos textos entre comillas. En el primero usa ABC en mayúsculas y en el segundo abc en minúsculas.

2. Pulsa Entrar y selecciona A581.

```excel probar
=EXACT("ABC","abc")
```

### Resultado

```text
FALSE
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=EXACT("ABC","abc")'
  pestanas:
    - Sales
    - SalesCopy
    - Customers
    - Products
    - Targets
    - Leads
    - Scratch
    - Jan
    - Feb
hoja:
  datos:
    - ['FALSE', '']
    - ['', '']
  desde: A581
  pestana: Scratch
  mostrar: A581:B582
  seleccionar: A581
descripcion: En Scratch, tras pulsar Entrar, A581 muestra FALSE. Con A581 seleccionada, la barra de fórmulas muestra =EXACT("ABC","abc").
```

Las tres letras tienen distinta forma en mayúsculas y en minúsculas. La primera diferencia ya basta para obtener FALSE.

## Comprueba

Si vuelves a usar ABC en ambos lados y añades un espacio al final del segundo texto, ¿coinciden?

### Respuesta

No. `=EXACT("ABC","ABC ")` da FALSE porque el segundo texto tiene un cuarto carácter.

## Error frecuente

`="ABC"="abc"` devuelve TRUE. La comparación con el signo igual acepta ese cambio de mayúsculas. Usa EXACT si el catálogo exige la misma escritura.

## Para recordar

Comprueba los caracteres que forman el código antes de dar por buena la copia.

## Ejercicio

Tienes dos códigos, C01 y C1. Escribe una prueba para decidir si son idénticos. ¿Qué diferencia hay?

### Solución

`=EXACT("C01","C1")` devuelve FALSE. El cero ocupa la segunda posición del primero y falta en el segundo.

---
titulo: ISBLANK y texto vacío
orden: 20
busqueda: [ESBLANCO, cadena vacía]
ensena: funcion-isblank
terminos: [ISBLANK, ESBLANCO, texto vacío, cadena vacía]
referencia: https://support.microsoft.com/es-es/excel/functions/is-functions
---

## Qué aprenderás

A comprobar por qué dos celdas que parecen vacías pueden dar respuestas distintas.

## Para qué sirve

Una fórmula oculta los avisos cuando todo va bien. Al contar las casillas pendientes necesitas saber si alguien dejó una sin rellenar o si la fórmula está funcionando.

## Idea intuitiva

Imagina dos sobres. Uno está vacío y el otro contiene una hoja sin letras. Por fuera parecen iguales.

```datos
tablas:
  - nombre: contenido
    columnas: [en la celda, ¿hay algo?]
    filas: [[nada, no], ['=""', 'sí, una fórmula'], ['"revisar"', 'sí, texto'], ['0', 'sí, un número']]
    resaltar: {filas: [1]}
descripcion: Solo la primera fila, resaltada, representa una celda sin contenido. Tanto la fórmula de la segunda fila como el aviso revisar de la tercera ocupan sus celdas.
```

## Definición precisa

El **texto vacío** se escribe `""`, dos comillas seguidas. ISBLANK (ESBLANCO) devuelve TRUE si la celda no tiene contenido. Da FALSE ante el texto vacío y ante una celda con una fórmula que lo devuelve. La comparación con `=""` acepta tanto una celda vacía como el texto vacío.

## Ejemplo [1] · Distinguir dos blancos

1. Comprueba en Customers que C5 sigue sin contenido. En A311 y A312 de Scratch escribe una fórmula por celda. La primera prueba esa referencia. La segunda prueba directamente el texto entre las comillas.

2. Pulsa Entrar después de cada fórmula y vuelve a A312.

```excel probar
=ISBLANK(Customers!C5)
=ISBLANK("")
```

### Resultado

```text
TRUE
FALSE
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=ISBLANK("")'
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
    - ['TRUE', '']
    - ['FALSE', '']
  desde: A311
  pestana: Scratch
  mostrar: A311:B312
  seleccionar: A312
descripcion: En Scratch, tras pulsar Entrar, A311 muestra TRUE y A312 muestra FALSE. Con A312 seleccionada, la barra de fórmulas muestra =ISBLANK("").
```

La primera respuesta es TRUE porque falta el país. La segunda es FALSE porque un texto de longitud cero sigue siendo texto. En la práctica web se leen en A1 y A11.

## Comprueba

¿Qué obtienes con `=Customers!C5=""` y qué demuestra sobre la comparación?

### Respuesta

TRUE. Aunque C5 carece de contenido, satisface la igualdad con el texto vacío. La igualdad por sí sola no distingue los dos casos.

## Error frecuente

Si A2 contiene `=""`, esperar TRUE de `=ISBLANK(A2)` lleva a contar mal los pendientes. Selecciona A2 y revisa la barra de fórmulas. Para dejarla realmente vacía, borra la fórmula.

## Para recordar

Para saber si existe una fórmula mira la barra. Para saber si la celda está vacía usa ISBLANK.

## Ejercicio

Si una revisión usa `=IF(2>1,"","revisar")`, ¿cómo averiguas con ISBLANK si el resultado cuenta como vacío?

### Solución

`=ISBLANK(IF(2>1,"","revisar"))` da FALSE. La comparación se cumple, así que IF devuelve el texto vacío indicado por las dos comillas seguidas.

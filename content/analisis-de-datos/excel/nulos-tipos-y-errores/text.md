---
titulo: TEXT
orden: 80
busqueda: [TEXTO, formatear fecha, ceros]
ensena: funcion-text
terminos: [TEXT, función TEXTO]
referencia: https://support.microsoft.com/es-es/excel/functions/text-function
---

## Qué aprenderás

A extraer una etiqueta de una fecha sin tocar la fecha original.

## Para qué sirve

Necesitas un título mensual para un informe de ventas. El pedido es del 5 de enero de 2026 y el día sobra en el título.

## Idea intuitiva

Imagina una plantilla con cuatro huecos para el año, un guion y dos huecos para el mes.

```datos
tablas:
  - nombre: partes del rótulo
    columnas: [marca, lectura, resultado]
    filas: [[yyyy, año, '2026'], [mm, mes, '01']]
    resaltar: {filas: [2]}
descripcion: En el formato inglés, yyyy escribe las cuatro cifras del año, que en español se pueden representar con aaaa. Los dos lugares del mes resaltado convierten enero en 01.
```

## Definición precisa

TEXT (TEXTO) devuelve texto con la apariencia que indica el segundo argumento. En la práctica en inglés, `yyyy` representa el año y `mm` representa el mes en esta fecha. En Excel con formatos en español el año puede escribirse `aaaa`.

## Ejemplo [1] · Etiquetar un mes

1. En Sales localiza el 5 de enero de 2026 en B2.

2. En A371 de Scratch escribe la referencia y, entre comillas, el orden del año y el mes separados por un guion. Pulsa Entrar y selecciona A371.

```excel probar
=TEXT(Sales!B2,"yyyy-mm")
```

### Resultado

```text
2026-01
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=TEXT(Sales!B2,"yyyy-mm")'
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
    - [2026-01, '']
    - ['', '']
  desde: A371
  pestana: Scratch
  mostrar: A371:B372
  seleccionar: A371
descripcion: En Scratch, tras pulsar Entrar, A371 muestra 2026-01. Con A371 seleccionada, la barra de fórmulas muestra =TEXT(Sales!B2,"yyyy-mm").
```

El año aporta 2026. Enero es el mes 1, que ocupa dos lugares como 01. El guion queda entre ambas partes y la fecha de B2 permanece intacta.

## Comprueba

Si inviertes las marcas y usas `"mm-yyyy"`, ¿qué cambia en B2 y en la etiqueta?

### Respuesta

B2 conserva la fecha. La etiqueta pasa a ser 01-2026 porque ahora se escribe primero el mes.

## Error frecuente

`=ISNUMBER(TEXT(12,"0000"))` devuelve FALSE. Aunque 0012 parezca una cantidad, el resultado de TEXT es texto. Para sumar, conserva el número original.

## Para recordar

Una etiqueta sirve para leer el dato. Guarda la fecha o el número de partida para calcular.

## Ejercicio

El pedido de B5 en Sales es del 2 de febrero de 2026. Prepara una etiqueta que muestre primero el año y luego el mes. ¿Cómo demuestras que es texto?

### Solución

`=TEXT(Sales!B5,"yyyy-mm")` produce 2026-02 porque febrero ocupa el segundo lugar. `=ISTEXT(TEXT(Sales!B5,"yyyy-mm"))` devuelve TRUE.

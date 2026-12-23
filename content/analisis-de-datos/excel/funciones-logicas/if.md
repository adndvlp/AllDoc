---
titulo: IF
orden: 20
busqueda: [SI, condicional]
ensena: funcion-if
terminos: [IF, SI]
referencia: https://support.microsoft.com/es-es/excel/functions/if-function
---

## Qué aprenderás

A elegir entre dos resultados con IF.

## Para qué sirve

En una lista de pedidos quieres marcar como altos los importes de 300 o más. Los demás deben quedar como bajos.

## Idea intuitiva

Imagina dos cajas con rótulos. Lees el importe una vez y eliges la caja que corresponda.

```datos
tablas:
  - nombre: importe y etiqueta
    columnas: [importe, ¿llega a 300?, etiqueta]
    filas: [['299', no, Bajo], ['300', sí, Alto], ['301', sí, Alto]]
    resaltar: {filas: [2]}
descripcion: 299 recibe Bajo. El 300 resaltado y el 301 reciben Alto porque alcanzan el mínimo.
```

## Definición precisa

La función IF, llamada SI en español, admite una condición y dos resultados. El segundo argumento corresponde a TRUE y el tercero a FALSE. Las comillas dobles delimitan el texto.

## Ejemplo [1] · Clasificar un pedido

1. En Sales, lee el importe de I2. El pedido 101 vale 200.

2. En A211 de Scratch escribe la fórmula. Primero compara el importe con 300. A continuación coloca «Alto» para el sí y «Bajo» para el no. Pulsa Entrar y selecciona de nuevo A211.

```excel probar
=IF(Sales!I2>=300,"Alto","Bajo")
```

### Resultado

```text
Bajo
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=IF(Sales!I2>=300,"Alto","Bajo")'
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
    - [Bajo, '']
    - ['', '']
  desde: A211
  pestana: Scratch
  mostrar: A211:B212
  seleccionar: A211
descripcion: En Scratch, tras pulsar Entrar, A211 muestra Bajo. Con A211 seleccionada, la barra de fórmulas muestra =IF(Sales!I2>=300,"Alto","Bajo").
```

La prueba `200>=300` da FALSE. Excel toma el tercer argumento y muestra Bajo sin las comillas.

## Comprueba

El pedido 102 tiene 300 en I3. ¿Cambiaría la etiqueta si sustituyeras >= por >?

### Respuesta

Sí. Con >= recibe Alto. Con > recibe Bajo porque 300 no supera 300.

## Error frecuente

Con `=IF(Sales!I2>=300,"Bajo","Alto")` el pedido de 200 aparece como Alto. Intercambia los resultados para que el primer texto corresponda a la condición verdadera.

## Para recordar

Lee la fórmula en voz alta en este orden. Haz la pregunta, di la respuesta para el sí y después la del no.

## Ejercicio

En Sales, E7 contiene las cuatro unidades del pedido 106. Si hay al menos tres, el envío cuesta 0. En otro caso cuesta 15. ¿Qué fórmula y qué coste corresponden?

### Solución

`=IF(Sales!E7>=3,0,15)` da 0 porque hay cuatro unidades. Los dos costes van sin comillas para poder sumarlos.

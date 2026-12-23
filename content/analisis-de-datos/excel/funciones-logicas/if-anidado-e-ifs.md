---
titulo: IF anidado e IFS
orden: 50
busqueda: [SI anidado, SI.CONJUNTO]
ensena: prioridad-logica
terminos: [IF anidado, SI anidado, IFS, SI.CONJUNTO]
referencia: https://support.microsoft.com/es-es/excel/functions/ifs-function
---

## Qué aprenderás

A elegir qué condición revisar primero cuando varias pueden cumplirse.

## Para qué sirve

Quieres clasificar cada pedido como alto desde 300, medio desde 200 hasta menos de 300 o bajo por debajo de 200.

## Idea intuitiva

Piensa en una fila de preguntas. Al encontrar el primer sí, ya tienes la etiqueta y dejas de preguntar.

```datos
tablas:
  - nombre: pruebas en orden
    columnas: [importe, ≥ 300, ≥ 200, nivel]
    filas: [['350', sí, —, Alto], ['220', no, sí, Medio], ['90', no, no, Bajo]]
    resaltar: {filas: [2]}
descripcion: Con 350 se elige Alto de inmediato. La fila resaltada de 220 llega a la segunda pregunta. Con 90 se usa Bajo como última opción.
```

## Definición precisa

En un IF anidado, un IF ocupa el lugar de uno de los resultados de otro IF. La función IFS, llamada SI.CONJUNTO, permite escribir parejas de condición y resultado. Devuelve el resultado de la primera condición verdadera.

## Ejemplo [1] · Separar tres niveles de importe

1. En Sales, lee los 200 de I2. Busca primero 300 o más, luego 200 o más. El último par usa TRUE para aceptar lo que quede.

2. Escribe la fórmula en A241 de Scratch, pulsa Entrar y selecciona A241.

```excel probar
=IFS(Sales!I2>=300,"Alto",Sales!I2>=200,"Medio",TRUE,"Bajo")
```

### Resultado

```text
Medio
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=IFS(Sales!I2>=300,"Alto",Sales!I2>=200,"Medio",TRUE,"Bajo")'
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
    - [Medio, '']
    - ['', '']
  desde: A241
  pestana: Scratch
  mostrar: A241:B242
  seleccionar: A241
descripcion: En Scratch, tras pulsar Entrar, A241 muestra Medio. Con A241 seleccionada, la barra de fórmulas muestra =IFS(Sales!I2>=300,"Alto",Sales!I2>=200,"Medio",TRUE,"Bajo").
```

La primera comparación falla. La segunda se cumple porque el importe es exactamente 200, así que IFS devuelve Medio.

## Comprueba

Si pruebas primero el mínimo de 200 y le das la etiqueta Medio, ¿cómo quedaría un importe de 600?

### Respuesta

Quedaría como Medio. También supera 300, pero ya se encontró una condición verdadera.

## Error frecuente

Sin el último par, un importe de 100 deja todas las condiciones en FALSE y aparece `#N/A`, que aquí indica que falta un resultado aplicable. Añade `TRUE,"Bajo"` al final.

## Nota

Si tu Excel no ofrece IFS, para el mismo I2 escribe `=IF(Sales!I2>=300,"Alto",IF(Sales!I2>=200,"Medio","Bajo"))`. El segundo IF solo decide entre Medio y Bajo.

## Para recordar

Cuando dos límites se cumplen a la vez, el orden de las pruebas decide cuál gana.

## Ejercicio

En Sales, I6 contiene 100. Clasifica ese importe con dos IF. ¿Qué etiqueta recibe?

### Solución

`=IF(Sales!I6>=300,"Alto",IF(Sales!I6>=200,"Medio","Bajo"))` devuelve Bajo. Los 100 de I6 fallan ambas pruebas y se llega al último resultado.

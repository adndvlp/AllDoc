---
titulo: Concatenación con &
orden: 50
ensena: concatenacion
terminos: [concatenar, concatena]
referencia: https://support.microsoft.com/es-es/office/operadores-de-c%C3%A1lculo-y-prioridad-en-excel-48be406d-4975-4d31-b2b8-7af9e0e2878a
busqueda: [ampersand, juntar texto]
---

## Qué aprenderás

A unir en un solo texto lo que hay en varias celdas, con el signo &.

## Para qué sirve

Quieres una etiqueta como «C1 - Ana», con el código y el nombre de cada cliente de Customers juntos.

## Idea intuitiva

El signo & es pegamento: junta lo que tiene a la izquierda con lo que tiene a la derecha, sin añadir espacios.

```datos
tablas:
  - nombre: Customers
    columnas: [A · customer_id, B · name, C · country]
    filas:
      - [C1, Ana, Mexico]
      - [C2, Luis, Mexico]
      - [C3, Marta, Spain]
  - nombre: etiqueta
    columnas: [resultado]
    filas: [[C1 - Ana]]
operacion: A2 & " - " & B2
descripcion: Las filas 2 a 4 de Customers, con el código, el nombre y el país. Al unir A2, un guion entre espacios y B2 sale la etiqueta C1 - Ana.
```

## Definición precisa

Según la ayuda de Excel, el signo & **concatena**: une dos valores en un solo texto. Un texto que escribes dentro de la fórmula va entre comillas (").

## Ejemplo [1] · Crear etiqueta

1. En Scratch, ve a Y1 con el cuadro de nombres.
2. Escribe esta fórmula y pulsa Entrar. El guion va entre comillas, con un espacio a cada lado:

```excel probar
=Customers!A2&" - "&Customers!B2
```

### Resultado

```text
C1 - Ana
```

```interfaz
app: excel
resaltar: [barra-de-formulas, cuadricula]
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=Customers!A2&" - "&Customers!B2'
  pestanas: [Sales, Customers, Products, Targets, Leads, Scratch]
hoja:
  datos:
    - ['', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', C1 - Ana, '']
    - ['', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '']
  pestana: Scratch
  mostrar: Y1:Z2
  seleccionar: Y1
descripcion: Excel en la hoja Scratch después de pulsar Entrar. Y1, seleccionada, muestra C1 - Ana, y la barra de fórmulas, resaltada, muestra la fórmula con el guion entre comillas.
```

Se juntan tres partes: C1, el guion con sus espacios y Ana.

## Comprueba

¿Qué da `=Customers!A3&Customers!A4`?

### Respuesta

C2C3, todo junto.

## Error frecuente

Usar & para sumar. `=2&3` da 23, un texto, no 5. Para sumar se usa +.

## Para recordar

& pega lo de cada lado tal cual.

Todo texto que escribes tú va entre comillas.

Para sumar, +; para unir, &.

## Ejercicio

Quieres la etiqueta «Marta (Spain)» con el nombre de B4 y el país de C4 de Customers. ¿Qué fórmula escribes?

### Solución

`=Customers!B4&" ("&Customers!C4&")"`. Los paréntesis y el espacio van entre comillas porque son texto que escribes tú.

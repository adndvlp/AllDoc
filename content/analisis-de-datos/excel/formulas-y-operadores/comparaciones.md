---
titulo: Comparaciones
orden: 30
ensena: comparacion
terminos: [comparación, comparaciones, 'TRUE', 'FALSE', VERDADERO, FALSO]
referencia: https://support.microsoft.com/es-es/office/operadores-de-c%C3%A1lculo-y-prioridad-en-excel-48be406d-4975-4d31-b2b8-7af9e0e2878a
busqueda: [igual, diferente, mayor, menor]
---

## Qué aprenderás

A preguntar a Excel si un valor es mayor, menor o igual que otro.

## Para qué sirve

Quieres saber si lo logrado en enero alcanzó la meta, sin comparar tú los números de Targets.

## Idea intuitiva

Una comparación es una pregunta de sí o no. Excel responde TRUE, que es sí, o FALSE, que es no.

```datos
tablas:
  - nombre: preguntas
    columnas: [fórmula, responde]
    filas:
      - ['=500>=600', 'FALSE']
      - ['=5<=5', 'TRUE']
      - ['=3<>4', 'TRUE']
descripcion: Tres preguntas. ¿500 es mayor o igual que 600? Responde FALSE. ¿5 es menor o igual que 5? Responde TRUE. ¿3 es distinto de 4? Responde TRUE.
```

## Definición precisa

Según la ayuda de Excel, estos signos hacen una **comparación** entre dos valores: = igual, <> distinto, > mayor, < menor, >= mayor o igual y <= menor o igual. El resultado es un valor lógico: TRUE o FALSE, que en Excel en español se escriben VERDADERO y FALSO.

## Ejemplo [1] · Comprobar meta

1. En Scratch, ve a W1 con el cuadro de nombres.
2. Escribe esta fórmula y pulsa Entrar. Pregunta si lo logrado (C2) es mayor o igual que la meta (B2):

```excel probar
=Targets!C2>=Targets!B2
```

### Resultado

```text
FALSE
```

```interfaz
app: excel
resaltar: [barra-de-formulas, cuadricula]
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=Targets!C2>=Targets!B2'
  pestanas: [Sales, Customers, Products, Targets, Leads, Scratch]
hoja:
  datos:
    - ['', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', 'FALSE', '']
    - ['', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '']
  pestana: Scratch
  mostrar: W1:X2
  seleccionar: W1
descripcion: Excel en la hoja Scratch después de pulsar Entrar. W1, seleccionada, muestra FALSE, y la barra de fórmulas, resaltada, muestra =Targets!C2>=Targets!B2.
```

500 no llega a 600: enero no alcanzó la meta. En Excel en español verás FALSO.

## Comprueba

En febrero, fila 3, la meta es 650 y lo logrado, 700. ¿Qué responde `=Targets!C3>=Targets!B3`?

### Respuesta

TRUE: 700 es mayor que 650.

## Error frecuente

Creer que el = de en medio copia un valor. `=Targets!C2=Targets!B2` no cambia nada: pregunta si 500 es igual a 600 y responde FALSE.

## Para recordar

Cada comparación responde con TRUE o FALSE.

<> significa distinto.

El primer = empieza la fórmula; uno en medio compara.

## Ejercicio

¿El pedido 103 costó más de 500? Su importe está en I4 de Sales. Escribe la comparación y di qué responde.

### Solución

`=Sales!I4>500`, que responde TRUE: costó 600.

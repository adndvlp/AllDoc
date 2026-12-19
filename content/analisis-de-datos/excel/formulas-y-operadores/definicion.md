---
titulo: Fórmulas y operadores
orden: 10
ensena: formula
terminos: [fórmula, signo igual]
referencia: https://support.microsoft.com/es-es/office/informaci%C3%B3n-general-sobre-f%C3%B3rmulas-en-excel-ecfdc708-9162-49e8-b993-c311f47ca173
busqueda: [formula, calcular, igual]
---

## Qué aprenderás

A escribir una fórmula: una cuenta que Excel hace con los valores de otras celdas.

## Para qué sirve

En Sales, el importe de cada pedido es la cantidad (columna E) por el precio (columna F). Hacer cada cuenta a mano es lento, y si cambia una cantidad tendrías que rehacerla.

## Idea intuitiva

Una fórmula es una receta que la celda guarda. La celda enseña el plato, el resultado; la receta se lee en la barra de fórmulas.

```diagrama
tipo: flujo
nodos:
  - {id: datos, rotulo: E2 de Sales · 2 y F2 de Sales · 100}
  - {id: formula, rotulo: U1 guarda =Sales!E2*Sales!F2}
  - {id: celda, rotulo: U1 se ve 200}
flechas:
  - [datos, formula, entran]
  - [formula, celda, multiplica]
descripcion: La cantidad de E2, 2, y el precio de F2, 100, entran en la fórmula que guarda U1. La fórmula los multiplica y U1 muestra 200.
```

## Definición precisa

Según la ayuda de Excel, una **fórmula** empieza siempre con el **signo igual** (=). Puede llevar números escritos tal cual, como 2, y referencias a celdas, como A2, que toman su valor.

Para usar una celda de otra hoja, escribe la hoja, un signo de exclamación y la celda: `Sales!E2` es E2 de la hoja Sales.

## Ejemplo [1] · Calcular importe

1. En Scratch, escribe U1 en el cuadro de nombres y pulsa Entrar.
2. Escribe esta fórmula. El asterisco (*) multiplica:

```excel probar
=Sales!E2*Sales!F2
```

Probar, el botón de debajo del código, abre una hoja de práctica aparte con la fórmula ya escrita. Tu archivo no cambia.

3. Pulsa Entrar y vuelve a hacer clic en U1.

### Resultado

```text
200
```

```interfaz
app: excel
resaltar: [barra-de-formulas, cuadricula]
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=Sales!E2*Sales!F2'
  pestanas: [Sales, Customers, Products, Targets, Leads, Scratch]
hoja:
  datos:
    - ['', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '200', '']
    - ['', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '']
  pestana: Scratch
  mostrar: U1:V2
  seleccionar: U1
descripcion: Excel en la hoja Scratch después de pulsar Entrar. U1, seleccionada, muestra 200, y la barra de fórmulas, resaltada, muestra =Sales!E2*Sales!F2.
```

U1 muestra 200, el mismo importe que I2 de Sales.

## Comprueba

Cambias E2 de Sales de 2 a 3. ¿Qué muestra ahora U1 de Scratch?

### Respuesta

300: la fórmula vuelve a calcular con el valor nuevo. Después pulsa Ctrl+Z para dejar E2 en 2.

## Error frecuente

Olvidar el signo igual. Si escribes `Sales!E2*Sales!F2` sin =, Excel lo guarda como texto: la celda muestra esas letras y no calcula nada.

## Para recordar

Sin = al principio, Excel no calcula.

La celda enseña el resultado; la barra, la cuenta.

Si cambia un dato, el resultado cambia solo.

## Ejercicio

Quieres en U2 el importe del pedido 102, que está en la fila 3 de Sales. ¿Qué fórmula escribes y qué resultado esperas?

### Solución

`=Sales!E3*Sales!F3`. E3 vale 1 y F3 vale 300, así que U2 muestra 300, igual que I3.

---
titulo: MATCH
orden: 50
busqueda: [COINCIDIR, índice]
ensena: funcion-match
terminos: [MATCH, COINCIDIR, posición relativa]
referencia: https://support.microsoft.com/es-es/excel/functions/match-function
---

## Qué aprenderás

A saber qué lugar ocupa un dato dentro de una lista.

## Para qué sirve

Quieres comprobar que P3 ocupa el tercer lugar del catálogo, aunque la primera fila de la hoja esté reservada para los títulos.

## Idea intuitiva

Numera a partir del primer producto, como al contar personas en una fila. El cartel de la entrada queda fuera.

```datos
tablas:
  - nombre: productos en Products
    columnas: [celda, código, posición]
    filas: [[A2, P1, '1'], [A3, P2, '2'], [A4, P3, '3']]
    resaltar: {filas: [3]}
descripcion: La primera celda de la lista de Products es A2. El código P3 de A4 está resaltado y ocupa el tercer lugar.
```

## Definición precisa

MATCH (COINCIDIR) devuelve la posición relativa dentro de una fila o columna. El primer argumento indica qué buscar, el segundo dónde y el tercero, con 0, exige coincidencia exacta. Se cuenta desde 1.

## Ejemplo [1] · Localizar el lugar de P3

1. En Products, la hoja de productos, comprueba que los códigos empiezan en A2.

2. En A911 de Scratch escribe P3 entre comillas, indica el rango A2:A4 de Products y coloca un 0 al final. Pulsa Entrar y vuelve a A911.

```excel probar
=MATCH("P3",Products!A2:A4,0)
```

### Resultado

```text
3
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=MATCH("P3",Products!A2:A4,0)'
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
    - ['3', '']
    - ['', '']
  desde: A911
  pestana: Scratch
  mostrar: A911:B912
  seleccionar: A911
descripcion: En Scratch, tras pulsar Entrar, A911 muestra 3. Con A911 seleccionada, la barra de fórmulas muestra =MATCH("P3",Products!A2:A4,0).
```

P3 se encuentra en la fila 4 de la hoja. Como la lista empieza en la fila 2, ese código ocupa la posición 3.

## Comprueba

¿Qué cambiaría si empezaras a contar en A1, donde figura el encabezado?

### Respuesta

Obtendrías 4. El encabezado ocuparía el primer lugar y desplazaría todas las posiciones una unidad.

## Error frecuente

`=MATCH("X",Products!A2:A4,0)` da `#N/A`, dato no disponible. Antes de ajustar el rango comprueba que el código exista.

## Para recordar

La posición depende tanto del dato como de la primera celda de la lista.

## Ejercicio

Busca P2 dentro de A3:A4. ¿Sigue siendo el segundo elemento?

### Solución

`=MATCH("P2",Products!A3:A4,0)` da 1. P2 está en A3 y ahora esa celda es el comienzo.

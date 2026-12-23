---
titulo: ROUND, ROUNDUP y ROUNDDOWN
orden: 20
busqueda: [REDONDEAR, redondear arriba abajo]
ensena: funcion-round
terminos: [ROUND, REDONDEAR, ROUNDUP, REDONDEAR.MAS, ROUNDDOWN, REDONDEAR.MENOS]
referencia: https://support.microsoft.com/es-es/excel/functions/round-function
---

## Qué aprenderás

A distinguir el valor más cercano de un ajuste obligado hacia el cero o en sentido contrario.

## Para qué sirve

Una máquina corta tela con dos decimales de metro. A veces se busca la medida más cercana y otras veces interesa que nunca falte tela.

## Idea intuitiva

Marca dos medidas vecinas. Para 12.341 metros, elegir la más cercana da 12.34. Si hay que cubrir todo el pedido tendrás que cortar 12.35.

```datos
tablas:
  - nombre: corte de 12.341 metros
    columnas: [regla, metros]
    filas: [[más cerca, '12.34'], [sin quedarse corto, '12.35'], [sin pasarse, '12.34']]
    resaltar: {filas: [2]}
descripcion: 12.341 está más cerca de 12.34. Para cubrir toda la longitud, la fila resaltada sube a 12.35.
```

## Definición precisa

ROUND (REDONDEAR) elige el más cercano. En un empate se aleja de cero. ROUNDUP (REDONDEAR.MAS) se aleja de cero y ROUNDDOWN (REDONDEAR.MENOS) se acerca a cero si hay cifras que descartar distintas de cero. Con la precisión indicada eliges cuántas cifras decimales conservar. Las tres reciben un número y una precisión. Con 0 ajustan al entero.

## Ejemplo [1] · Escoger cómo redondear

1. En A621, A622 y A623 de Scratch escribe una fórmula por celda. En las tres conserva dos decimales. Distingue el 6, el 1 y el 9 que siguen a 12.34.

2. Pulsa Entrar tras cada línea y selecciona A623 para revisar el caso que se acerca a cero.

```excel probar
=ROUND(12.346,2)
=ROUNDUP(12.341,2)
=ROUNDDOWN(12.349,2)
```

### Resultado

```text
12.35
12.35
12.34
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=ROUNDDOWN(12.349,2)'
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
    - ['12.35', '']
    - ['12.35', '']
    - ['12.34', '']
  desde: A621
  pestana: Scratch
  mostrar: A621:B623
  seleccionar: A623
descripcion: En Scratch, tras pulsar Entrar, A621 muestra 12.35, A622 muestra 12.35 y A623 muestra 12.34. Con A623 seleccionada, la barra de fórmulas muestra =ROUNDDOWN(12.349,2).
```

ROUND lleva 12.346 al valor más próximo, 12.35. ROUNDUP lleva 12.341 a 12.35 aunque la diferencia sea solo 0.001. ROUNDDOWN corta 12.349 en 12.34. La práctica web usa A1, A11 y A21.

## Comprueba

¿Cómo quedaría 12.341 si la primera fórmula usara esa cantidad en lugar de 12.346?

### Respuesta

Daría 12.34. Para ROUND, la primera cifra descartada es 1 y el valor más cercano es el inferior.

## Error frecuente

`=ROUNDUP(-2.1,0)` da -3. En un número negativo alejarse de cero significa ir a un número menor. Para obtener -2 usa ROUNDDOWN.

## Para recordar

Cuando el dato sea negativo, decide si quieres un valor más cerca o más lejos de cero.

## Ejercicio

Redondea -2.5 al entero más próximo y luego hacia cero. ¿Qué dos números se obtienen?

### Solución

`=ROUND(-2.5,0)` da -3 porque el empate se resuelve alejándose de cero. `=ROUNDDOWN(-2.5,0)` da -2 porque descarta la parte decimal.

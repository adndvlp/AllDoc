---
titulo: Valor presente
orden: 18
busqueda: [present value, valor actual, descontar, tasa de descuento, PV, VA]
ensena: valor-presente
terminos: [valor presente, tasa de descuento]
requiere: [analisis-de-datos/excel/funciones-financieras-y-presupuestos/definicion, analisis-de-datos/excel/funciones-financieras-y-presupuestos/tasa-de-interes, analisis-de-datos/excel/formulas-y-operadores/precedencia-y-parentesis]
referencia: https://support.microsoft.com/es-es/excel/functions/pv-function
---

## Qué aprenderás

A calcular cuánto vale hoy un dinero que llegará más tarde.

## Para qué sirve

Vendes una mesa y el comprador te ofrece dos tratos: 90 hoy o 100 dentro de un año. ¿Cuál es mejor? 100 es más que 90, pero hay que esperar. Para comparar, los dos tienen que estar en el mismo momento.

## Idea intuitiva

Pones 100 en una cuenta que paga el 10 % al año. Al cabo de un año hay 110. Al segundo año el 10 % se calcula sobre 110, y hay 121.

```diagrama
tipo: flujo
nodos:
  - {id: hoy, rotulo: 'Hoy: 100'}
  - {id: uno, rotulo: 'En un año: 110'}
  - {id: dos, rotulo: 'En dos años: 121'}
flechas:
  - [hoy, uno, '× 1.10']
  - [uno, dos, '× 1.10']
descripcion: Tres cantidades unidas por flechas. Hoy, 100. En un año, 110. En dos años, 121. En cada flecha se multiplica por 1.10.
```

Hacia adelante se multiplica por 1.10 cada año: el 1 es lo que había y el 0.10, lo que se añade. Para volver hacia atrás se divide: 121 ÷ 1.10 = 110, y 110 ÷ 1.10 = 100. Así, para esa cuenta, 121 dentro de dos años son lo mismo que 100 hoy.

## Definición precisa

El **valor presente** (present value) de un dinero futuro es la cantidad que, puesta hoy a crecer con una tasa, llegaría justo a él:

valor presente = dinero futuro ÷ (1 + tasa) ^ períodos

El signo ^ multiplica un número por sí mismo: `1.10^2` es 1.10 × 1.10, y `1.10^3`, 1.10 × 1.10 × 1.10. A este camino hacia atrás se le llama **descontar**, y a la tasa que usas, **tasa de descuento** (discount rate). No tiene que ver con el descuento de una tienda.

La tasa la eliges tú. Suele ser la que ganarías si tuvieras ya el dinero, por ejemplo en tu cuenta. La tasa y los períodos van juntos: si la tasa es anual, los períodos son años.

## Ejemplo [1] · Descontar un flujo

Te pagarán 100 dentro de un año y otros 100 dentro de dos. Tu cuenta da el 10 % anual.

1. En ventas.xlsx, ve a A2491 de Scratch, la hoja de pruebas. Escribe la primera fórmula y pulsa Entrar. El paréntesis suma primero: 1 más 10 % es 1.10.
2. En A2492 escribe la segunda. Es la misma con `^2` detrás del paréntesis, porque son dos años. Si al pulsar la tecla ^ no aparece nada, pulsa después la barra espaciadora.

```excel probar
=100/(1+10%)
=100/(1+10%)^2
```

### Resultado

```text
90.909090909
82.644628099
```

```interfaz
app: excel
resaltar: [barra-de-formulas, cuadricula]
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=100/(1+10%)^2'
  pestanas: ['Sales', 'SalesCopy', 'Customers', 'Products', 'Targets', 'Leads', 'Scratch', 'Jan', 'Feb']
hoja:
  datos:
    - ['90.9090909', '']
    - ['82.6446281', '']
    - ['', '']
  desde: A2491
  pestana: Scratch
  mostrar: A2491:B2493
  seleccionar: A2492
descripcion: Excel en la hoja Scratch. A2491 muestra 90.9090909 y A2492, 82.6446281. A2492 está seleccionada y la barra de fórmulas contiene =100/(1+10%)^2.
```

Los primeros 100 valen hoy unos 90.91, y los segundos, 82.64. Si hoy tuvieras 82.64 en esa cuenta, dentro de dos años habría 100. Tu Excel puede mostrar menos decimales: depende del ancho de la columna, y el número es el mismo.

Ya puedes contestar al comprador de la mesa. Los 100 de dentro de un año valen hoy 90.91, un poco más que los 90 que te da ahora. Conviene esperar, si te fías de él.

## Comprueba

Otro comprador te ofrece 150 hoy o 180 dentro de dos años. Con la misma cuenta al 10 %, ¿qué trato es mejor?

### Respuesta

El de hoy. `=180/(1+10%)^2` da unos 148.76: los 180 de dentro de dos años valen hoy algo menos que 150.

## Error frecuente

Quitar el 10 % en vez de dividir. `=100*(1-10%)` da 90, y parece lo mismo. Pero pon 90 en la cuenta: al 10 % ganan 9 y dentro de un año hay 99, no 100.

La causa: el 10 % se gana sobre lo que pones hoy, no sobre lo que tendrás después. Para volver atrás, divide.

## Para recordar

Cuanto más lejos está un dinero, menos vale hoy. Y cuanto más alta es la tasa, más se encoge.

## Ejercicio

Vendes un auto. Tu vecina te da 2000 hoy. Tu primo te dará 2300 dentro de dos años, y te fías de él.

1. Tu cuenta da el 8 % anual. ¿Cuánto valen hoy los 2300 de tu primo? ¿Qué oferta es mejor?
2. ¿Y si la cuenta diera el 5 %?

### Solución

1. `=2300/(1+8%)^2` da unos 1971.88. Es mejor la de tu vecina, por 28.
2. `=2300/(1+5%)^2` da unos 2086.17. Ahora es mejor la de tu primo, por 86.

El trato es el mismo. Al bajar la tasa, esperar cuesta menos.

---
titulo: Valores válidos
orden: 45
busqueda: [valid range, valores permitidos, límites, valor imposible, fuera de rango, conformidad]
ensena: valores-validos
terminos: [valor válido, valores válidos]
requiere: [analisis-de-datos/excel/agregaciones-condicionales/countif, analisis-de-datos/excel/formulas-y-operadores/comparaciones, analisis-de-datos/excel/validacion-de-datos/definicion, analisis-de-datos/excel/control-de-calidad-y-conciliacion/integridad-referencial, analisis-de-datos/excel/control-de-calidad-y-conciliacion/completitud-y-rangos]
referencia: https://learn.microsoft.com/es-es/purview/unified-catalog-data-quality-rules
---

## Qué aprenderás

A encontrar los datos que están escritos pero no pueden ser ciertos.

## Para qué sirve

Tu tía cobra entre 10 y 80 por cada pastel. En la hoja de encargos hay uno de 250. La celda está llena y es un número, así que Excel lo suma sin protestar. El total sale mal y nadie lo ve.

## Idea intuitiva

En una clínica anotan la temperatura de tres personas:

```datos
tablas:
  - nombre: 'temperaturas'
    columnas: ['persona', 'grados']
    filas: [['Ana', '36.6'], ['Luis', '367'], ['Eva', '36.9']]
    resaltar: {filas: [2]}
descripcion: Tres temperaturas. Ana, 36.6. Luis, 367. Eva, 36.9. Está resaltada la de Luis.
```

Nadie está a 367 grados. No hace falta ver a Luis para saber que ese número está mal. Basta con saber entre qué números puede estar la temperatura de una persona. Quizá falta un punto, pero eso hay que preguntarlo.

## Definición precisa

Un **valor válido** (valid value) cumple una regla que escribiste antes de mirar los datos. La regla suele ser de uno de estos dos tipos:

- **Límites:** el menor y el mayor que aceptas. Un pastel cuesta entre 10 y 80.
- **Lista:** los únicos valores que aceptas. Una talla es S, M o L.

La regla sale de lo que sabes del trabajo, como una lista de precios. No sale de los datos: si alguno está mal, la regla también lo estaría.

La validación de datos usa reglas así para frenar a quien escribe. Este control revisa lo que ya está en la hoja, también lo que llegó pegado de otro sitio.

## Ejemplo [1] · Encontrar un importe imposible

1. Abre encargos.xlsx (Archivo > Abrir; en inglés, File > Open) y ve a la hoja Encargos.
2. En A10 escribe fuera y en B10, la fórmula de abajo. Pulsa Entrar y vuelve a seleccionar B10.

```excel
=COUNTIF(C2:C7,"<10")+COUNTIF(C2:C7,">80")
```

La primera parte cuenta los importes menores que 10 y la segunda, los mayores que 80. Las condiciones van entre comillas. Los que valen 10 u 80 justos no se cuentan: son válidos.

### Resultado

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: encargos.xlsx - Excel
  barra-de-formulas: '=COUNTIF(C2:C7,"<10")+COUNTIF(C2:C7,">80")'
  pestanas: ['Clientes', 'Encargos']
hoja:
  datos:
    - ['encargo', 'cliente', 'importe', '¿está?']
    - ['1', '11', '30', '1']
    - ['2', '12', '45', '1']
    - ['3', '11', '20', '1']
    - ['4', '14', '35', '1']
    - ['5', '13', '250', '1']
    - ['6', '12', '40', '1']
    - ['', '', '', '']
    - ['huérfanas', '0', '', '']
    - ['fuera', '1', '', '']
  desde: A1
  pestana: Clientes
  mostrar: A1:D10
  seleccionar: B10
descripcion: La hoja Encargos con seis encargos. Los importes son 30, 45, 20, 35, 250 y 40. Todos los clientes existen. En la fila 9 dice huérfanas y 0. En la fila 10 dice fuera y 1. B10 está seleccionada y su fórmula suma dos COUNTIF, uno para menos de 10 y otro para más de 80.
```

Hay un importe fuera de los límites. En la columna solo uno pasa de 80, el 250 del encargo 5. En la libreta de tu tía dice 25: alguien escribió un cero de más.

Corrígelo: en C6 escribe 25 y pulsa Entrar. B10 pasa a 0. Guarda el libro.

## Comprueba

Imagina, sin tocar la hoja, que tu tía empieza a hacer pasteles de boda, que cuestan hasta 300. Subes el límite de 80 a 300. Con ese límite, ¿qué habría mostrado B10 cuando el 250 seguía en la hoja? ¿Qué harías para que el control siga ayudando?

### Respuesta

Habría dado 0: 250 está entre 10 y 300. Cuanto más anchos son los límites, menos errores encuentra el control.

Una salida es añadir una columna con el tipo de pastel y poner límites distintos para cada tipo.

## Error frecuente

Creer que un 0 en este control quiere decir que los importes están completos. Imagina, sin tocar la hoja, que alguien borra C3 por error: B10 seguiría en 0.

La causa: para COUNTIF, una celda vacía no es menor que 10 ni mayor que 80. No la cuenta. Que falte un dato es otra pregunta, la de la completitud, y necesita su propio control: `=COUNTBLANK(C2:C7)`.

## Nota

Un valor atípico y uno que no es válido no son lo mismo. Un pastel de 78 es raro al lado de los demás, pero cumple la regla. El de 250 la rompe.

## Para recordar

Un valor válido todavía puede estar equivocado. Si alguien escribe 52 en vez de 25, este control no se entera.

Escribe la regla al lado del control, con sus dos límites. Quien llegue después sabrá qué se aceptó.

## Ejercicio

Un campamento admite niños de 6 a 12 años y tiene camisetas S, M y L. Hazlo en papel.

```datos
tablas:
  - nombre: 'campamento'
    columnas: ['nombre', 'edad', 'talla']
    filas: [['Abel', '8', 'S'], ['Bea', '11', 'm'], ['Ciro', '0', 'XL'], ['Dina', '9', 'L'], ['Emma', '88', 'M'], ['Fito', '7', 'S']]
descripcion: Seis niños con su edad y su talla. Abel, 8, S. Bea, 11, m minúscula. Ciro, 0, XL. Dina, 9, L. Emma, 88, M. Fito, 7, S.
```

1. ¿Qué edades no son válidas?
2. Las edades están en B2:B7. ¿Qué fórmula las cuenta?
3. ¿Qué talla no es válida? Para COUNTIF, m y M son iguales.
4. ¿Puedes cambiar el 88 por 8 sin preguntar?

### Solución

1. El 0 de Ciro y el 88 de Emma.
2. `=COUNTIF(B2:B7,"<6")+COUNTIF(B2:B7,">12")`, que da 2.
3. XL. La m de Bea vale, aunque convenga escribirla como las demás.
4. No. Es probable que alguien pulsara dos veces la tecla, pero también podría ser otro número. Pregunta a la familia.

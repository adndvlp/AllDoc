---
titulo: Análisis de escenarios
orden: 10
busqueda: [what-if analysis, sensibilidad, análisis de hipótesis, qué pasaría si, simular]
ensena: analisis-de-escenarios
terminos: [análisis de escenarios, análisis de hipótesis, escenario, escenarios]
requiere: [analisis-de-datos/excel/formulas-y-operadores/definicion, analisis-de-datos/excel/formulas-y-operadores/precedencia-y-parentesis]
referencia: https://support.microsoft.com/es-es/office/introducci%C3%B3n-al-an%C3%A1lisis-de-hip%C3%B3tesis-22bffa5f-e891-4acc-bf7a-e4645c446fb4
---

## Qué aprenderás

A preguntarle a una hoja «¿y si…?» y ver la respuesta sin repetir las cuentas.

## Para qué sirve

El sábado venderás en una feria las tazas que haces. A 10 cada una, si vendes 50, ganas 180 después de pagar los gastos. Pero ¿y si las pones a 12? ¿Y si llueve y solo vendes 30? En papel, cada pregunta te obliga a calcularlo todo otra vez.

## Idea intuitiva

Antes de salir miras el mapa del celular. En auto tardas 20 minutos. Pulsas «a pie» y dice 90. No has salido de casa: cambiaste una sola cosa y viste la consecuencia.

Una hoja con fórmulas funciona igual. Tú cambias los datos y Excel hace el resto:

```diagrama
tipo: flujo
nodos:
  - {id: sup, rotulo: 'Precio 10, 50 tazas'}
  - {id: cuentas, rotulo: 'Las fórmulas hacen las cuentas'}
  - {id: res, rotulo: 'Ganancia: 180'}
flechas:
  - [sup, cuentas, 'esto lo cambias tú']
  - [cuentas, res, 'esto lo hace Excel']
descripcion: Tres pasos unidos por flechas. Precio 10 y 50 tazas, que es lo que cambias tú. Las fórmulas hacen las cuentas, que es lo que hace Excel. La ganancia, 180.
```

## Definición precisa

- Un **supuesto** es un valor que escribes tú y que podría ser otro: el precio, las tazas que venderás o lo que cuesta hacer cada una.
- Un **escenario** es un juego de supuestos, con un valor para cada uno. «Precio 10 y 50 tazas» es uno; «precio 12 y 30 tazas», otro. Lo que no se nombra se queda como estaba.
- El **análisis de escenarios** consiste en cambiar los supuestos y mirar qué le pasa al resultado.

En Excel lo encontrarás con el nombre de **análisis de hipótesis** (What-If Analysis). No es la prueba de hipótesis, que mira si algo pudo pasar por casualidad.

Para poder hacerlo, la hoja se prepara de una manera concreta: cada supuesto va en su propia celda, y lo demás son fórmulas que leen esas celdas.

Un escenario te dice qué pasaría. No te dice si va a pasar.

## Ejemplo [1] · Probar un precio

1. Crea un libro en blanco (Archivo > Nuevo > Libro en blanco; en inglés, File > New > Blank workbook). Haz doble clic en la pestaña Hoja1 (Sheet1), escribe Puesto y pulsa Entrar.
2. Guárdalo (Archivo > Guardar como; en inglés, File > Save As). Elige una carpeta que recuerdes, escribe el nombre feria y pulsa el botón de guardar (Save). Usarás feria.xlsx en todo este grupo de fichas.
3. En la columna A escribe los nombres y en la B, los cuatro supuestos. El alquiler es lo que pagas por el puesto, vendas lo que vendas:

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: feria.xlsx - Excel
  barra-de-formulas: '10'
  pestanas: ['Puesto']
hoja:
  datos:
    - ['Precio por taza', '10']
    - ['Tazas vendidas', '50']
    - ['Costo por taza', '4']
    - ['Alquiler del puesto', '120']
    - ['', '']
    - ['', '']
    - ['', '']
  desde: A1
  pestana: Puesto
  mostrar: A1:B7
  seleccionar: B1
descripcion: 'La hoja Puesto del libro feria.xlsx. En A1 a A4 están los nombres: precio por taza, tazas vendidas, costo por taza y alquiler del puesto. En B1 a B4, sus valores: 10, 50, 4 y 120. Las filas 5 a 7 están vacías.'
```

Si los nombres se ven cortados, haz doble clic en la línea que separa las letras A y B. La columna se ensancha sola.

4. Debajo escribe tres nombres, Ingresos en A5, Costos en A6 y Ganancia en A7, y al lado sus fórmulas:

- En B5, `=B1*B2`. Lo que cobras: el precio por las tazas.
- En B6, `=B3*B2+B4`. Lo que gastas: el costo de todas las tazas más el alquiler.
- En B7, `=B5-B6`. Lo que te queda.

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: feria.xlsx - Excel
  barra-de-formulas: '=B5-B6'
  pestanas: ['Puesto']
hoja:
  datos:
    - ['Precio por taza', '10']
    - ['Tazas vendidas', '50']
    - ['Costo por taza', '4']
    - ['Alquiler del puesto', '120']
    - ['Ingresos', '500']
    - ['Costos', '320']
    - ['Ganancia', '180']
  desde: A1
  pestana: Puesto
  mostrar: A1:B7
  seleccionar: B7
descripcion: La misma hoja con las tres filas nuevas. Ingresos, 500. Costos, 320. Ganancia, 180. B7 está seleccionada y su fórmula es =B5-B6.
```

5. Ahora pregunta: ¿y si vendes cada taza a 12? Haz clic en B1, escribe 12 y pulsa Entrar.

### Resultado

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: feria.xlsx - Excel
  barra-de-formulas: '12'
  pestanas: ['Puesto']
hoja:
  datos:
    - ['Precio por taza', '12']
    - ['Tazas vendidas', '50']
    - ['Costo por taza', '4']
    - ['Alquiler del puesto', '120']
    - ['Ingresos', '600']
    - ['Costos', '320']
    - ['Ganancia', '280']
  desde: A1
  pestana: Puesto
  mostrar: A1:B7
  seleccionar: B1
descripcion: La hoja con 12 en B1. Los ingresos son 600, los costos siguen en 320 y la ganancia es 280.
```

Los ingresos pasan de 500 a 600 y la ganancia, de 180 a 280. Los costos no se mueven, porque siguen siendo 50 tazas y cada una te cuesta lo mismo. Cambiaste una celda y no tocaste ninguna fórmula.

## Comprueba

Con las tazas a 12 crees que venderás menos: 40 en vez de 50. Escribe 40 en B2. ¿Ganas más o menos que con el precio de 10 y las 50 tazas?

Cuando lo sepas, vuelve a escribir 10 en B1 y 50 en B2, y guarda el libro (Archivo > Guardar). Las demás fichas del grupo empiezan con esos valores. Guarda también al acabar cada una.

### Respuesta

Un poco más: 200 en vez de 180. Cobras 480 (12 × 40) y gastas 280 (4 × 40 + 120).

## Error frecuente

Escribir un supuesto dentro de una fórmula. En B5 pones `=10*B2` y sale 500, que es correcto. Después cambias B1 a 12 y no pasa nada: los ingresos siguen en 500 y la ganancia, en 180.

La causa: esa fórmula no lee B1. Lleva el 10 escrito dentro. Cámbiala por `=B1*B2`.

## Nota

El grupo sigue con cuatro herramientas de Excel que ayudan con estas preguntas. Están en Excel para computadora. En Excel para la web y en el celular pueden faltar; en ese caso, sigue las fichas con las figuras.

## Para recordar

Pon a prueba la hoja con un cero y luego devuelve tu número. Con 0 tazas tienes que perder justo el alquiler. Si sale otra cosa, hay una fórmula mal.

## Ejercicio

Vas a dar una clase de cocina. Cobras 15 a cada alumno, los ingredientes de cada uno cuestan 5 y el local cuesta 90. Esperas 12 alumnos.

Añade una hoja con el botón + (Nueva hoja), llámala Clase y escribe esto:

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: feria.xlsx - Excel
  barra-de-formulas: ''
  pestanas: ['Puesto', 'Clase']
hoja:
  datos:
    - ['Precio por alumno', '15']
    - ['Alumnos', '12']
    - ['Ingredientes', '5']
    - ['Local', '90']
    - ['Ganancia', '']
  desde: A1
  pestana: Clase
  mostrar: A1:B5
  seleccionar: B5
descripcion: La hoja Clase, con cinco nombres en la columna A. Precio por alumno, 15. Alumnos, 12. Ingredientes, 5. Local, 90. Ganancia, con la celda B5 vacía y seleccionada.
```

1. Escribe en B5 una sola fórmula que dé la ganancia.
2. ¿Cuánto ganas con 12 alumnos? ¿Y si solo vienen 8?
3. Con 8 alumnos, ¿qué pasa si cobras 20?

Al acabar, deja otra vez 15 en B1 y 12 en B2. Usarás esta hoja en los ejercicios siguientes.

### Solución

1. En B5, `=B1*B2-(B3*B2+B4)`. Los paréntesis juntan todos los gastos antes de restarlos. Si la escribiste de otra forma y da 30, también vale.
2. Con 12 alumnos ganas 30: cobras 180 y gastas 150. Con 8 pierdes 10: cobras 120 y gastas 130. En la hoja sale -10.
3. Vuelves a ganar 30: cobras 160 y gastas 130.

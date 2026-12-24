---
titulo: Precedentes y dependientes
orden: 20
busqueda: [trace precedents, trace dependents, rastrear, flechas, de dónde sale un número]
ensena: rastreo-de-celdas
terminos: [precedente, precedentes, dependiente, dependientes, Rastrear precedentes, Rastrear dependientes, Quitar flechas]
requiere: [analisis-de-datos/excel/auditoria-y-rendimiento/definicion, analisis-de-datos/excel/referencias/definicion, analisis-de-datos/excel/referencias/entre-hojas-y-libros]
referencia: https://support.microsoft.com/es-es/office/mostrar-las-relaciones-entre-las-f%C3%B3rmulas-y-las-celdas-a59bef2b-3701-46bf-8ff1-d3518771d507
---

## Qué aprenderás

A dibujar flechas que muestran de qué celdas sale un número y qué celdas lo usan.

## Para qué sirve

En la factura del taller vas a cambiar la suma. ¿Qué otros números se moverán? Y si un importe parece raro, ¿de qué celdas viene? En ocho filas lo ves leyendo. En una hoja grande, no.

## Idea intuitiva

El agua de un pueblo sale de un manantial, llega a un depósito y de ahí va a la fuente de la plaza.

```diagrama
tipo: flujo
nodos:
  - {id: manantial, rotulo: 'Manantial'}
  - {id: deposito, rotulo: 'Depósito'}
  - {id: fuente, rotulo: 'Fuente de la plaza'}
flechas:
  - [manantial, deposito, 'llena']
  - [deposito, fuente, 'llena']
descripcion: El manantial llena el depósito y el depósito llena la fuente de la plaza.
```

Estás en el depósito. Si el agua sale turbia, miras hacia arriba: el manantial. Si vas a cerrar el depósito, miras hacia abajo: la fuente se quedará seca.

## Definición precisa

- Los **precedentes** (precedents) de una fórmula son las celdas que usa. De ahí viene el número.
- Los **dependientes** (dependents) de una celda son las fórmulas que la usan. Es lo que se moverá si la cambias.

Una celda puede ser las dos cosas. En la factura, D6 usa los importes y a su vez la usan el impuesto y el total.

En la pestaña Fórmulas (Formulas), en el bloque Auditoría de fórmulas (Formula Auditing), hay tres botones:

- **Rastrear precedentes** (Trace Precedents) dibuja flechas azules desde las celdas usadas hasta la fórmula.
- **Rastrear dependientes** (Trace Dependents) las dibuja desde la celda hasta las fórmulas que la usan.
- **Quitar flechas** (Remove Arrows) las borra.

Cada vez que pulsas de nuevo uno de los dos primeros, las flechas avanzan un paso más.

## Ejemplo [1] · Rastrear importe

1. Abre taller.xlsx en la hoja Factura y haz clic en D2, el importe de los frenos.
2. En la pestaña Fórmulas, pulsa Rastrear precedentes.

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: taller.xlsx - Excel
  barra-de-formulas: '=B2*C2'
  pestanas: ['Factura']
hoja:
  datos:
    - ['trabajo', 'horas', 'precio', 'importe']
    - ['frenos', '2', '20', '40']
    - ['ruedas', '1', '20', '20']
  desde: A1
  pestana: Factura
  mostrar: A1:D3
  seleccionar: D2
  flechas: [[B2, D2], [C2, D2]]
descripcion: La hoja Factura. D2, el importe de los frenos, está seleccionada y muestra 40. Le llegan dos flechas, desde las 2 horas de B2 y desde el precio 20 de C2.
```

El punto marca dónde empieza cada flecha: B2, las horas, y C2, el precio. Los 40 salen de ahí. En Excel, las flechas de una misma fila se dibujan una encima de otra: verás una sola línea con dos puntos.

3. Pulsa Quitar flechas.
4. Haz clic en D6, la suma, y pulsa Rastrear dependientes.

### Resultado

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: taller.xlsx - Excel
  barra-de-formulas: '=SUM(D2:D5)'
  pestanas: ['Factura']
hoja:
  datos:
    - ['trabajo', 'horas', 'precio', 'importe']
    - ['frenos', '2', '20', '40']
    - ['ruedas', '1', '20', '20']
    - ['pintura', '3', '20', '60']
    - ['cadena', '1', '20', '20']
    - ['suma', '', '', '140']
    - ['impuesto', '10%', '', '14']
    - ['total', '', '', '154']
  desde: A1
  pestana: Factura
  mostrar: A1:D8
  seleccionar: D6
  flechas: [[D6, D7], [D6, D8]]
descripcion: La hoja Factura. D6, la suma, está seleccionada y muestra 140. De ella salen dos flechas hacia abajo, una hasta el impuesto, en D7, y otra hasta el total, en D8.
```

Dos fórmulas usan la suma: el impuesto (D7) y el total (D8). Si cambia D6, cambian las dos. Para terminar, pulsa Quitar flechas.

## Comprueba

Haces clic en B4, las horas de pintura, y pulsas Rastrear dependientes tres veces. ¿A qué celdas llegan las flechas con cada pulsación?

### Respuesta

1. A D4, el importe de la pintura.
2. A D6, la suma, que usa D4.
3. A D7 y D8, el impuesto y el total, que usan D6.

Así sabes qué se mueve si cambias esas horas: cuatro números.

## Error frecuente

Borrar una celda porque Rastrear dependientes no dibuja ninguna flecha. Excel avisa de que ninguna fórmula la usa, la borras, y la semana siguiente alguien abre otro libro que la leía y encuentra un 0.

La causa: las flechas no llegan a los libros que están cerrados. Antes de borrar algo de un libro compartido, pregunta quién lo usa o abre también esos libros.

## Nota

- Una flecha negra con un dibujo de hoja quiere decir que la celda está en otra hoja u otro libro.
- Una flecha roja sale de una celda con un error de fórmula.
- Las flechas desaparecen si cambias la fórmula o insertas filas.

## Para recordar

Antes de cambiar una celda, mira a quién afecta. Cuando un número te extrañe, mira de quién viene.

Las flechas dicen con qué celdas se hizo la cuenta. No dicen si la cuenta es la correcta.

## Ejercicio

Una hoja calcula cuánto pesa la masa de un pan. Hazlo en papel.

```datos
tablas:
  - nombre: 'masa'
    columnas: ['celda', 'qué es', 'contiene']
    filas: [['B1', 'panes', '4'], ['B2', 'huevos', '=B1*2'], ['B3', 'harina (g)', '=B1*300'], ['B4', 'peso huevos', '=B2*60'], ['B5', 'masa (g)', '=B3+B4']]
descripcion: La hoja de la masa. B1, panes, contiene 4. B2, huevos, =B1*2. B3, harina en gramos, =B1*300. B4, peso de los huevos, =B2*60. B5, masa en gramos, =B3+B4.
```

1. ¿Qué precedentes tiene B5, sin pasar por otras celdas?
2. ¿Qué dependientes tiene B1, sin pasar por otras celdas?
3. Cambias B1. ¿Qué otras celdas cambian, contando todos los pasos?
4. ¿Cuánto muestra B5 con 4 panes? ¿Y con 1?

### Solución

1. B3 y B4.
2. B2 y B3.
3. Cuatro: B2 y B3 la usan, B4 usa B2, y B5 usa B3 y B4.
4. Con 4 panes, 1200 de harina y 8 huevos que pesan 480: 1680. Con 1 pan, 300 + 120 = 420.

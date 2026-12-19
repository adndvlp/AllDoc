---
monta: hoja-de-calculo/celda
orden: 7
---

## Ejemplo [1] · Ir a una celda con el cuadro de nombres

En la hoja Sales, ve a la celda A2:

1. Haz clic en el cuadro de nombres (Name Box), arriba a la izquierda.
2. Borra lo que tenga y escribe A2.
3. Pulsa Entrar (Enter).

Así se ve antes de pulsar Entrar:

```interfaz
app: excel
resaltar: cuadro-de-nombres
valores:
  barra-de-titulo: ventas.xlsx - Excel
  cuadro-de-nombres: A2
  pestanas: [Sales, Customers, Products, Targets, Leads, Scratch]
hoja:
  datos: excel-ventas@1
  pestana: Sales
  mostrar: A1:A4
  seleccionar: A1
descripcion: Excel muestra la hoja Sales con A1 seleccionada. En el cuadro de nombres, resaltado, está escrito A2, antes de pulsar Entrar.
```

### Resultado

Excel marca A2, que contiene 101. Se llama cuadro «de nombres» porque también muestra los nombres que pongas a las celdas.

```interfaz
app: excel
resaltar: cuadro-de-nombres
valores:
  barra-de-titulo: ventas.xlsx - Excel
  pestanas: [Sales, Customers, Products, Targets, Leads, Scratch]
hoja:
  datos: excel-ventas@1
  pestana: Sales
  mostrar: A1:A4
  seleccionar: A2
descripcion: Ahora está seleccionada la celda A2, que contiene 101, y el cuadro de nombres muestra A2.
```

## Ejemplo [2] · Leer la dirección en el cuadro de nombres

En la hoja Products, haz clic en el precio del Cable, 50, y mira el cuadro de nombres.

```interfaz
app: excel
resaltar: cuadro-de-nombres
valores:
  barra-de-titulo: ventas.xlsx - Excel
  pestanas: [Sales, Customers, Products, Targets, Leads, Scratch]
hoja:
  datos: excel-ventas@1
  pestana: Products
  mostrar: B1:D4
  seleccionar: D4
descripcion: Excel muestra la hoja Products con la celda del precio del Cable seleccionada. Contiene 50, y el cuadro de nombres, resaltado, muestra D4.
```

### Resultado

D4: columna D, la de price (precio), y fila 4, la del Cable. El cuadro siempre muestra la dirección de la celda marcada, así que no tienes que contar.

## Ejercicio

En Customers escribes C5 en el cuadro de nombres y pulsas Entrar. ¿Qué contiene esa celda? ¿Qué escribirías para ir al nombre de Marta? La maqueta omite la columna A.

```interfaz
app: excel
valores:
  barra-de-titulo: ventas.xlsx - Excel
  pestanas: [Sales, Customers, Products, Targets, Leads, Scratch]
hoja:
  datos: excel-ventas@1
  pestana: Customers
  mostrar: B1:C6
  seleccionar: B1
descripcion: Excel muestra la hoja Customers. En las columnas B y C están los títulos name y country, y en las filas 2 a 6 los clientes Ana, Luis, Marta, Leo y Eva con su país.
```

### Solución

C5 está vacía: es el país de Leo, que no se anotó. Para el nombre de Marta escribes B4: columna de nombres, fila de Marta.

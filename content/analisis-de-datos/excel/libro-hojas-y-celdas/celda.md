---
monta: hoja-de-calculo/celda
orden: 7
---

## Ejemplo [1] · Ir a una celda con el cuadro de nombres

En la hoja Sales quieres llegar a la celda A2, la del primer número de pedido. Haz clic en el cuadro de nombres (Name Box), arriba a la izquierda, encima de la columna A. Borra lo que tenga, escribe A2 y pulsa la tecla Entrar (Enter), la que confirma lo que acabas de escribir. Recuerda que basta con seguir la maqueta si no tienes Excel.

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

Excel selecciona la celda A2, que contiene 101. La celda seleccionada se marca con un borde y su dirección queda en el cuadro de nombres.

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

Llegas a A2 porque Excel lee la letra como columna y el número como fila, igual que tú. El cuadro se llama «de nombres» porque también puede mostrar nombres que pongas a las celdas; por ahora te enseña su dirección.

## Ejemplo [2] · Leer la dirección en el cuadro de nombres

Ahora haces el camino inverso. En la hoja Products, price significa precio. Haz clic en el precio del Cable, que es 50, y mira el cuadro de nombres.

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

El cuadro de nombres muestra D4. El precio está en la columna D, porque su título price está en D1, y el Cable ocupa la fila 4. El cuadro de nombres siempre enseña la dirección de la celda seleccionada, así que te ahorra contar.

## Ejercicio

En la hoja Customers escribes C5 en el cuadro de nombres y pulsas Entrar. ¿Qué contiene la celda que queda seleccionada? ¿Qué escribirías para seleccionar el nombre de Marta? La maqueta empieza en la columna B.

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

C5 está vacía: es la celda del país de Leo, porque la columna C guarda los países y Leo ocupa la fila 5, y ese dato no se escribió. Para seleccionar el nombre de Marta escribes B4, porque los nombres están en la columna B y Marta ocupa la fila 4.

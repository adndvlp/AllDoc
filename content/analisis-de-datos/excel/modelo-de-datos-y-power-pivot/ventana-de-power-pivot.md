---
titulo: Ventana de Power Pivot
orden: 15
busqueda: [manage data model, diagram view, vista de diagrama, complemento COM, activar Power Pivot, pestaña Power Pivot]
ensena: ventana-de-power-pivot
terminos: [Power Pivot]
anticipa: [tabla-dinamica-del-modelo]
requiere: [analisis-de-datos/excel/modelo-de-datos-y-power-pivot/definicion]
referencia: https://support.microsoft.com/es-es/Excel/start-the-power-pivot-add-in-for-excel
---

## Qué aprenderás

A abrir la ventana de Power Pivot para ver qué tablas tiene un modelo de datos y cómo están unidas.

## Para qué sirve

Has unido dos tablas, pero en las hojas no se nota nada. Dentro de un mes, quien abra el libro querrá saber qué hay en ese modelo. Con dos tablas aún te acuerdas. Con cinco, ya no.

## Idea intuitiva

En una casa ves las habitaciones, pero no los tubos que van por dentro de las paredes. El plano enseña las dos cosas. Si algo se rompe, lo arreglas en la casa, no en el plano.

Las hojas son las habitaciones, las relaciones son los tubos y Power Pivot te abre el plano.

```diagrama
tipo: contenedor
nodos:
  - {id: libro, rotulo: 'modelo.xlsx'}
  - {id: hojas, rotulo: 'Las hojas · lo que ves al abrir el libro', dentro: libro}
  - {id: modelo, rotulo: 'El modelo · se ve con Power Pivot', dentro: libro}
  - {id: s, rotulo: 'tSales', dentro: modelo}
  - {id: c, rotulo: 'tCustomers', dentro: modelo}
  - {id: r, rotulo: 'la relación entre las dos', dentro: modelo}
descripcion: El libro modelo.xlsx tiene dos partes. Una son las hojas, lo que ves al abrir el libro. La otra es el modelo, que se ve con Power Pivot. Dentro del modelo están tSales, tCustomers y la relación entre las dos.
```

## Definición precisa

**Power Pivot** es un complemento de Excel para Windows, es decir, una pieza que se le añade. Pone una pestaña más en la cinta y abre el modelo de datos en una ventana propia. Muchas ediciones de Excel ya lo traen, pero hay que activarlo una vez.

La ventana enseña el modelo de dos maneras:

- Vista de datos (Data View): las filas de una tabla. Abajo hay una pestaña por cada tabla.
- Vista de diagrama (Diagram View): un dibujo. Cada tabla es una caja con los nombres de sus columnas, y cada relación, una línea entre dos cajas.

Las filas se leen aquí, pero se corrigen en la hoja.

## Ejemplo [1] · Abrir el modelo

Trabaja en modelo.xlsx, con la relación de la ficha «Modelo de datos y Power Pivot».

1. Activa el complemento; solo hace falta la primera vez. Pulsa estos nombres, en este orden:

```datos
tablas:
  - nombre: 'qué pulsar'
    columnas: ['en español', 'en inglés']
    filas: [['Archivo', 'File'], ['Opciones', 'Options'], ['Complementos', 'Add-ins'], ['Administrar', 'Manage'], ['Complementos COM', 'COM Add-ins'], ['Ir', 'Go']]
descripcion: Seis pasos en orden. Archivo, File. Opciones, Options. Complementos, Add-ins. Administrar, Manage. Complementos COM, COM Add-ins. Ir, Go.
```

Archivo está en la cinta. En la pantalla que se abre, Opciones está abajo a la izquierda; si no cabe, está dentro del último botón (Más…, More…). Se abre un cuadro. Complementos está en la lista de la izquierda, y Administrar es una lista desplegable, abajo. Ahí eliges Complementos COM; COM es el nombre de una clase de complementos.

2. Marca el cuadrito de Microsoft Power Pivot for Excel y pulsa Aceptar (OK). En la cinta aparece una pestaña nueva, Power Pivot:

```interfaz
app: excel-complementos
resaltar: complementos
valores:
  barra-de-titulo: 'Complementos COM'
  complementos: ['☑ Microsoft Power Pivot for Excel']
  botones: ['Aceptar', 'Cancelar']
descripcion: El cuadro Complementos COM, con la lista recortada. Está marcado Microsoft Power Pivot for Excel. Debajo están los botones Aceptar y Cancelar.
```

3. En la pestaña Power Pivot, pulsa Administrar, el primer botón de la izquierda. Se abre otra ventana con las filas de una tabla. Abajo, haz clic en la pestaña tSales:

```interfaz
app: excel-power-pivot
resaltar: datos
valores:
  cinta: ['Archivo', 'Inicio', 'Diseñar', 'Avanzadas']
  tablas: ['tSales', 'tCustomers']
elegir: {cinta: 'Inicio', tablas: 'tSales'}
vista:
  columnas: {order_id: entero, customer_id: texto, amount: entero}
  filas:
    - [101, 'C1', 200]
    - [102, 'C2', 300]
    - [103, 'C1', 600]
    - [104, 'C3', 300]
    - [105, 'C2', 100]
    - [106, 'C1', 200]
    - [107, 'C4', 300]
    - [108, 'C3', 100]
descripcion: La ventana de Power Pivot con los ocho pedidos de tSales. Se ven order_id, customer_id y amount. Abajo hay dos pestañas, tSales, elegida, y tCustomers.
```

La figura muestra 3 de las 9 columnas.

4. Haz clic en la pestaña tCustomers. Ahora ves los cinco clientes. A Leo le falta el país, igual que en la hoja:

```interfaz
app: excel-power-pivot
resaltar: datos
valores:
  cinta: ['Archivo', 'Inicio', 'Diseñar', 'Avanzadas']
  tablas: ['tSales', 'tCustomers']
elegir: {cinta: 'Inicio', tablas: 'tCustomers'}
vista:
  columnas: {customer_id: texto, name: texto, country: texto}
  filas:
    - ['C1', 'Ana', 'Mexico']
    - ['C2', 'Luis', 'Mexico']
    - ['C3', 'Marta', 'Spain']
    - ['C4', 'Leo', '']
    - ['C5', 'Eva', 'Mexico']
descripcion: La ventana de Power Pivot con la pestaña tCustomers elegida. Cinco clientes. C1 Ana, C2 Luis y C5 Eva, de Mexico. C3 Marta, de Spain. C4 Leo, con el país vacío.
```

5. En la pestaña Inicio (Home) de esa ventana, pulsa Vista de diagrama.

### Resultado

```interfaz
app: excel-power-pivot
resaltar: diagrama
valores:
  cinta: ['Archivo', 'Inicio', 'Diseñar', 'Avanzadas']
  boton: 'Vista de diagrama'
elegir: {cinta: 'Inicio'}
modelo:
  tablas:
    tSales: [order_id, order_date, customer_id, product_id, amount]
    tCustomers: [customer_id, name, country]
  relaciones: [[tSales.customer_id, tCustomers.customer_id]]
descripcion: La vista de diagrama. A la izquierda, tSales, con cinco de sus columnas. A la derecha, tCustomers, con customer_id, name y country. Una línea une las dos columnas customer_id. Junto a tSales hay un asterisco y junto a tCustomers, un 1. En la línea, una flecha apunta hacia tSales.
```

- Cada caja es una tabla. La figura muestra solo cinco columnas de tSales.
- La línea es la relación que creaste. Haz clic en ella y Excel señala las dos columnas que une.
- El 1 está junto a la tabla donde cada código aparece una sola vez. El asterisco (*) está junto a la tabla donde un código puede repetirse.
- La flecha va de la tabla que da los grupos a la tabla que se suma. En un resumen por países, tCustomers dice qué clientes son de Spain, y en tSales cuentan solo los pedidos de esos clientes.

En tu pantalla las cajas pueden estar en otro sitio. Se mueven arrastrando su título, y eso no cambia el modelo.

Cierra esta ventana con la X de su esquina. El libro sigue abierto. Guárdalo.

## Comprueba

¿Qué vista abres para contestar cada pregunta?

1. ¿Está tCustomers unida a otra tabla?
2. ¿Qué país tiene Marta?

### Respuesta

1. La vista de diagrama. Si de la caja sale una línea, está unida.
2. La vista de datos, en la pestaña tCustomers. Marta tiene Spain.

## Error frecuente

Querer corregir un dato en esta ventana. Haces clic en el nombre de Ana, escribes y no pasa nada, porque la ventana solo muestra lo que hay en las hojas. El nombre se corrige en la hoja de clientes (Customers), y el modelo lo toma de ahí.

No escribas ahora el país que le falta a Leo. Las fichas siguientes enseñan qué pasa cuando falta.

## Nota

- Si Microsoft Power Pivot for Excel no está en la lista, tu edición de Excel no lo trae. El botón Relaciones de la pestaña Datos funciona igual, y las figuras te enseñan lo que verías aquí.
- El nombre del complemento cambia un poco con la versión.

## Para recordar

Los datos contestan «¿qué hay?». El diagrama contesta «¿qué se une con qué?».

## Ejercicio

Este es el modelo de una clínica veterinaria:

```interfaz
app: excel-power-pivot
resaltar: diagrama
valores:
  cinta: ['Archivo', 'Inicio', 'Diseñar', 'Avanzadas']
  boton: 'Vista de diagrama'
elegir: {cinta: 'Inicio'}
modelo:
  tablas:
    tCitas: [cita, mascota, fecha]
    tMascotas: [mascota, nombre, especie]
    tPrecios: [servicio, precio]
  relaciones: [[tCitas.mascota, tMascotas.mascota]]
descripcion: La vista de diagrama con tres tablas. tCitas tiene cita, mascota y fecha. tMascotas tiene mascota, nombre y especie. Una línea une las dos columnas mascota, con un asterisco junto a tCitas y un 1 junto a tMascotas. tPrecios, con servicio y precio, no tiene ninguna línea.
```

1. ¿Cuántas relaciones hay y qué columnas unen?
2. ¿En qué tabla puede aparecer varias veces la misma mascota? ¿Qué signo lo dice?
3. ¿Qué tabla está suelta? ¿Podrías unirla con tCitas tal como está?

### Solución

1. Una. Une la columna mascota de tCitas con la columna mascota de tMascotas.
2. En tCitas, que tiene el asterisco. Una mascota puede ir a la clínica muchas veces.
3. tPrecios. No puedes unirla, porque las dos tablas no comparten ninguna columna. Antes habría que apuntar en cada cita qué servicio se hizo.

---
titulo: Recuento distinto
orden: 55
busqueda: [distinct count, count distinct, contar valores únicos en una tabla dinámica, contar sin repetir]
ensena: recuento-distinto
terminos: [Recuento distinto]
requiere: [analisis-de-datos/excel/modelo-de-datos-y-power-pivot/pivot-desde-el-modelo, analisis-de-datos/excel/tablas-dinamicas/suma-recuento-y-promedio]
referencia: https://support.microsoft.com/es-es/office/cambie-la-funci%C3%B3n-de-resumen-o-el-c%C3%A1lculo-personalizado-por-un-campo-en-un-informe-de-tabla-din%C3%A1mica-ea8945fb-9969-4bac-a16c-4f67b0f7b239
---

## Qué aprenderás

A contar en una tabla dinámica cuántos valores diferentes hay, sin repetir ninguno.

## Para qué sirve

En Mexico hay cinco pedidos. ¿Son cinco clientes o uno que ha comprado cinco veces? El recuento normal cuenta pedidos. Para saber cuánta gente compra, hay que contar a cada persona una sola vez.

## Idea intuitiva

El vigilante de un estacionamiento anota la placa de cada auto que entra. Al final de la semana hay cuatro líneas, pero solo dos autos.

```datos
tablas:
  - nombre: 'entradas'
    columnas: ['día', 'placa']
    filas: [['lunes', 'AB12'], ['lunes', 'CD34'], ['martes', 'AB12'], ['miércoles', 'AB12']]
  - nombre: 'dos maneras de contar'
    columnas: ['pregunta', 'resultado']
    filas: [['¿cuántas entradas?', 4], ['¿cuántos autos?', 2]]
    resaltar: {filas: [2]}
descripcion: Cuatro entradas. Lunes, AB12. Lunes, CD34. Martes, AB12. Miércoles, AB12. Son 4 entradas y 2 autos distintos.
```

## Definición precisa

**Recuento distinto** (Distinct Count) es una de las cuentas del área Valores. Dice cuántos valores diferentes tiene un campo en cada grupo.

- Solo funciona en una tabla dinámica del modelo.
- Si hay celdas vacías, el vacío cuenta como un valor más.
- El total general no suma las filas. Cuenta otra vez, con todos los datos juntos.

## Ejemplo [1] · Contar clientes compradores

Empieza en la hoja Países de modelo.xlsx, la de la ficha «Tabla dinámica del modelo». Tiene country (país) en Filas.

1. En el panel Campos de tabla dinámica (PivotTable Fields), quita la marca de amount. En la tabla tSales, arrastra customer_id, el código del cliente, hasta el área Valores (Values). Como son textos, Excel los cuenta. Ese es el recuento normal, que cuenta pedidos:

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: modelo.xlsx - Excel
  barra-de-formulas: '5'
  pestanas: ['Países', 'Sales', 'Calendar', 'SalesCopy', 'Customers', 'Products', 'Targets', 'Leads', 'Scratch', 'Jan', 'Feb']
hoja:
  datos:
    - ['Etiquetas de fila', 'Recuento de customer_id']
    - ['Mexico', '5']
    - ['Spain', '2']
    - ['(en blanco)', '1']
    - ['Total general', '8']
  desde: A3
  pestana: Países
  mostrar: A3:B7
  seleccionar: B4
  dinamica: A3:B7
descripcion: La hoja Países con el recuento de customer_id. Mexico tiene 5, Spain 2 y (en blanco) 1. El total general es 8.
```

2. Haz clic con el botón derecho en B4. Elige Resumir valores por y después la última opción (Más opciones…, More Options…). Se abre el cuadro Configuración de campo de valor (Value Field Settings).
3. En la lista, baja hasta el final y elige Recuento distinto.
4. En el campo Nombre personalizado (Custom Name), borra lo que hay y escribe Clientes. Será el título de la columna. Pulsa Aceptar:

```interfaz
app: excel-configuracion-de-campo-de-valor
resaltar: [nombre-personalizado, resumir]
valores:
  nombre-del-origen: 'customer_id'
  nombre-personalizado: 'Clientes'
  resumir: ['Suma', 'Recuento', 'Promedio', '…', 'Recuento distinto']
  botones: ['Formato de número', 'Aceptar', 'Cancelar']
elegir: {resumir: 'Recuento distinto'}
descripcion: El cuadro Configuración de campo de valor. El origen es customer_id y el nombre personalizado, resaltado, es Clientes. En la lista Resumir campo de valor por, resaltada, está elegido Recuento distinto, la última opción.
```

### Resultado

```interfaz
app: excel
resaltar: cuadricula
valores:
  barra-de-titulo: modelo.xlsx - Excel
  barra-de-formulas: '2'
  pestanas: ['Países', 'Sales', 'Calendar', 'SalesCopy', 'Customers', 'Products', 'Targets', 'Leads', 'Scratch', 'Jan', 'Feb']
hoja:
  datos:
    - ['Etiquetas de fila', 'Clientes']
    - ['Mexico', '2']
    - ['Spain', '1']
    - ['(en blanco)', '1']
    - ['Total general', '4']
  desde: A3
  pestana: Países
  mostrar: A3:B7
  seleccionar: B4
  dinamica: A3:B7
descripcion: La hoja Países con la columna Clientes. Mexico tiene 2, Spain 1 y (en blanco) 1. El total general es 4.
```

```datos
tablas:
  - nombre: 'pedidos de cada cliente'
    columnas: ['país', 'cliente', 'pedidos']
    filas: [['Mexico', 'Ana', 3], ['Mexico', 'Luis', 2], ['Spain', 'Marta', 2], ['(en blanco)', 'Leo', 1]]
descripcion: En Mexico, Ana tiene 3 pedidos y Luis 2. En Spain, Marta tiene 2. Leo, sin país, tiene 1.
```

- Mexico tiene cinco pedidos y 2 clientes, Ana y Luis.
- Spain tiene dos pedidos y 1 cliente, Marta.
- (en blanco) tiene un pedido y 1 cliente, Leo.
- En total, 8 pedidos y 4 clientes.

En la ficha «Clientes únicos» salían 3. Allí solo contaban los pedidos completados, y el de Leo está pendiente.

Guarda el libro.

## Comprueba

Imagina, sin tocar la hoja, que cambias country por category (categoría), de tProducts. ¿Cuántos clientes salen en cada categoría y en el total?

```datos
tablas:
  - nombre: 'pedidos con su categoría'
    columnas: ['order_id', 'customer_id', 'category']
    filas: [[101, 'C1', 'Electronics'], [102, 'C2', 'Electronics'], [103, 'C1', 'Electronics'], [104, 'C3', 'Electronics'], [105, 'C2', 'Accessories'], [106, 'C1', 'Accessories'], [107, 'C4', 'Electronics'], [108, 'C3', 'Accessories']]
descripcion: Ocho pedidos. En Electronics, el 101 de C1, el 102 de C2, el 103 de C1, el 104 de C3 y el 107 de C4. En Accessories, el 105 de C2, el 106 de C1 y el 108 de C3.
```

### Respuesta

Electronics, 4: C1, C2, C3 y C4. Accessories, 3: C1, C2 y C3. El total general es 4, no 7. Tres clientes compraron de las dos categorías, y en el total cada uno cuenta una vez.

## Error frecuente

Arrastrar customer_id desde tCustomers y no desde tSales. En tCustomers están todos los clientes, también los que nunca han comprado. Mexico daría 3, porque contaría a alguien que no ha pedido nada (Eva). Para contar a quien hizo algo, usa el código de la tabla de hechos.

## Nota

Si Recuento distinto no aparece en la lista, tu tabla dinámica no lee el modelo de datos. No se puede cambiar después: créala otra vez desde el modelo.

## Para recordar

El recuento normal cuenta visitas. El distinto cuenta visitantes.

Si las filas suman más que el total, alguien está en varios grupos.

## Ejercicio

Una clínica anota sus visitas en una tabla del modelo. Pones el mes en Filas y el paciente en Valores.

```datos
tablas:
  - nombre: 'visitas'
    columnas: ['mes', 'paciente']
    filas: [['enero', 'Rosa'], ['enero', 'Iván'], ['enero', 'Rosa'], ['febrero', 'Rosa'], ['febrero', 'Sara']]
descripcion: Cinco visitas. En enero, Rosa, Iván y Rosa. En febrero, Rosa y Sara.
```

1. ¿Qué da el recuento normal en cada mes y en el total?
2. ¿Y el recuento distinto?
3. En marzo alguien apunta una visita y deja vacío el paciente. ¿Qué da el recuento distinto en marzo y en el total?

### Solución

1. enero 3, febrero 2 y total 5.
2. enero 2, Rosa e Iván. febrero 2, Rosa y Sara. El total es 3, no 4, porque Rosa está en los dos meses.
3. marzo 1, porque el vacío cuenta como un valor. El total pasa a 4: Rosa, Iván, Sara y el vacío.

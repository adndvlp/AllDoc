---
titulo: VLOOKUP
orden: 20
busqueda: [BUSCARV, búsqueda vertical]
ensena: funcion-vlookup
terminos: [VLOOKUP, BUSCARV, búsqueda vertical]
referencia: https://support.microsoft.com/es-es/excel/functions/vlookup-function
---

## Qué aprenderás

A elegir correctamente la columna que debe devolver una búsqueda vertical.

## Para qué sirve

Solo conoces el código C3 de un cliente y quieres saludarlo por su nombre. La lista contiene también su país.

## Idea intuitiva

Baja por la columna de códigos. Al llegar a C3, avanza por la misma fila hasta el nombre. Si avanzas un lugar más, llegas al país.

```datos
tablas:
  - nombre: Customers
    fuente: excel-ventas@1/Customers
    columnas: [customer_id, name, country]
    filas: [[C1, Ana, Mexico], [C2, Luis, Mexico], [C3, Marta, Spain], [C4, Leo, ''], [C5, Eva, Mexico]]
    resaltar: {filas: [3]}
descripcion: La primera columna muestra el código (customer_id), la segunda el nombre (name) y la tercera el país (country). La fila resaltada contiene C3, Marta y Spain, España. Mexico significa México.
```

## Definición precisa

VLOOKUP (BUSCARV) recibe el valor buscado, el rango, la posición de la columna que quieres devolver y la forma de buscar. Con FALSE pide coincidencia exacta y toma la primera si se repite. La primera columna del rango siempre ocupa la posición 1.

## Ejemplo [1] · Identificar al cliente de un pedido

1. En Customers identifica el rango A2:C6. Las comillas de `"C3"` indican un texto, no la dirección de una celda.

2. En A881 de Scratch escribe la fórmula. Usa 2 para leer el nombre y FALSE para exigir que exista el código. Pulsa Entrar y selecciona A881.

```excel probar
=VLOOKUP("C3",Customers!A2:C6,2,FALSE)
```

### Resultado

```text
Marta
```

```interfaz
app: excel
resaltar:
  - barra-de-formulas
  - cuadricula
valores:
  barra-de-titulo: ventas.xlsx - Excel
  barra-de-formulas: '=VLOOKUP("C3",Customers!A2:C6,2,FALSE)'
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
    - [Marta, '']
    - ['', '']
  desde: A881
  pestana: Scratch
  mostrar: A881:B882
  seleccionar: A881
descripcion: En Scratch, tras pulsar Entrar, A881 muestra Marta. Con A881 seleccionada, la barra de fórmulas muestra =VLOOKUP("C3",Customers!A2:C6,2,FALSE).
```

El código C3 aparece en A4. Al recorrer esa fila hasta la segunda columna llegas a B4 y recuperas Marta.

## Comprueba

Cambia mentalmente el 2 por un 3. ¿Qué texto recibirías y por qué?

### Respuesta

Spain, España. La clave sigue siendo C3, pero ahora pides la tercera columna.

## Error frecuente

`=VLOOKUP("C9",Customers!A2:C6,2,FALSE)` devuelve `#N/A`, dato no disponible. Verifica que el código exista en la primera columna del rango antes de buscar otro nombre.

## Para recordar

Cuenta desde el borde izquierdo del rango y asegúrate de que el código identifica una sola fila.

## Ejercicio

El cliente C2 quiere revisar el país registrado. ¿Cómo lo consultas sin cambiar la tabla?

### Solución

`=VLOOKUP("C2",Customers!A2:C6,3,FALSE)` da Mexico. El 3 devuelve el país de la fila de Luis.

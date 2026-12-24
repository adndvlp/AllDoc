---
titulo: Cambiar el origen de una conexión
orden: 55
busqueda: [data source settings, change source, no se encontró el archivo, archivo movido, ruta, configuración de origen de datos]
ensena: cambiar-origen-de-conexion
terminos: [ruta de acceso, Configuración de origen de datos, Cambiar origen]
requiere: [analisis-de-datos/excel/importacion-y-conexiones/actualizar-y-administrar-conexiones]
referencia: https://support.microsoft.com/es-ES/Excel/manage-data-source-settings-and-permissions-power-query
---

## Qué aprenderás

A arreglar una conexión cuando su archivo cambió de nombre o de carpeta.

## Para qué sirve

Pulsas Actualizar todo y Excel dice que no encuentra el archivo. Nadie lo borró: alguien le cambió el nombre. Tu libro sigue buscando el de antes.

## Idea intuitiva

Tu vecina cambia de número de teléfono. No borras su contacto con todas sus notas. Lo abres y corriges el número.

```datos
tablas:
  - nombre: contacto de antes
    columnas: [nombre, número, nota]
    filas: [[vecina, 555 0101, sin nueces]]
  - nombre: contacto corregido
    columnas: [nombre, número, nota]
    filas: [[vecina, 555 0199, sin nueces]]
    resaltar: {columnas: [número]}
descripcion: El contacto tiene un nombre, un número y una nota. Al corregirlo solo cambia el número, resaltado, de 555 0101 a 555 0199. La nota se conserva.
```

## Definición precisa

La conexión guarda la **ruta de acceso** (file path) del archivo: la lista de carpetas que hay que abrir para llegar a él, y al final su nombre. En Windows se escribe con barras hacia atrás, como `c:\users\ana\documents\products.csv`. La carpeta de tus documentos puede salir con su nombre en inglés, documents. Si cambia cualquier parte, Excel no sabe adónde ir.

**Cambiar origen** (Change Source) corrige esa ruta. Se hace en el cuadro **Configuración de origen de datos** (Data Source Settings). Todo lo demás se conserva: la tabla, los tipos que elegiste y las fórmulas que la usan. El archivo nuevo debe tener los mismos encabezados que el anterior.

## Ejemplo [1] · Seguir a un archivo que cambió de nombre

1. En tu computadora, abre la carpeta donde está products.csv. Haz clic derecho en products.csv y elige Cambiar nombre (Rename). Que se llame products-2026.csv, y pulsa Entrar. Si tu computadora no muestra el .csv del final, escribe solo products-2026.
2. En importaciones.xlsx, pulsa Datos > Actualizar todo. Sale un aviso: Excel no encuentra el archivo products.csv. Ciérralo. La tabla conserva los tres productos que ya tenía.
3. Pulsa Datos > Obtener datos > Configuración de origen de datos.
4. Arriba, deja elegido Orígenes de datos del libro actual (Data sources in current workbook). En la lista, haz clic en la ruta que acaba en products.csv y pulsa Cambiar origen:

```interfaz
app: excel-origen-de-datos
resaltar: [origenes, botones]
valores:
  botones: [Cambiar origen…, Editar permisos…, Cerrar]
  ambito: ['◉ Orígenes de datos del libro actual', '○ Permisos globales']
  origenes: ['c:\users\ana\documents\catalog.xlsx', 'c:\users\ana\documents\products.csv']
elegir: {origenes: 'c:\users\ana\documents\products.csv', botones: 'Cambiar origen…'}
descripcion: El cuadro Configuración de origen de datos, con la opción Orígenes de datos del libro actual marcada. La lista, resaltada, tiene la ruta de catalog.xlsx y la de products.csv, que está elegida. Abajo, resaltados, los botones, con Cambiar origen elegido.
```

La figura muestra solo dos rutas. En tu lista habrá una por cada archivo que importaste.

5. Se abre otro cuadro con la ruta vieja. Pulsa su botón para buscar (Examinar, Browse), elige products-2026.csv y acepta. Cierra después el primer cuadro.
6. Pulsa otra vez Actualizar todo.

### Resultado

Ya no sale el aviso. La tabla products sigue en su hoja, con sus 3 productos y 4 columnas, y en Configuración de origen de datos su ruta acaba ahora en products-2026.csv.

La consulta aún se llama products. Ese nombre es tuyo, y no depende del archivo.

## Comprueba

En el archivo nuevo, la columna price se llama precio. Cambias el origen y actualizas. ¿Funciona?

### Respuesta

No. Excel encuentra el archivo, pero uno de los pasos que guardó busca una columna llamada price, y ya no está. Da error, y la tabla se queda como estaba. Cambiar el origen corrige la dirección, no el contenido.

## Error frecuente

Borrar la tabla e importar el archivo otra vez. Pierdes los tipos que elegiste, y las fórmulas que leían la tabla borrada dan `#REF!`. Con Cambiar origen, si los encabezados son los mismos, todo sigue funcionando.

## Nota

En Mac, el botón del paso 4 se llama Cambiar ruta de acceso del archivo (Change File Path).

## Para recordar

¿No encuentra el archivo? Corrige la ruta, no empieces de nuevo.

Mover una carpeta también cambia la ruta de lo que lleva dentro.

## Ejercicio

Tu libro importa un archivo que está en esta ruta:

```datos
tablas:
  - nombre: ruta guardada
    columnas: [ruta de acceso]
    filas: [['c:\datos\ventas\enero.csv']]
descripcion: 'La ruta guardada es c:\datos\ventas\enero.csv.'
```

Alguien cambia el nombre de la carpeta ventas por ventas-2026.

1. ¿Cuál es la ruta nueva del archivo?
2. El archivo se sigue llamando enero.csv. ¿Por qué falla la actualización?
3. ¿Qué haces para arreglarlo?

Para terminar, devuelve a products-2026.csv su nombre, products.csv, y cambia el origen otra vez. Así lo practicas en sentido contrario.

### Solución

1. `c:\datos\ventas-2026\enero.csv`.
2. La ruta incluye las carpetas, y una de ellas ha cambiado. Excel busca una carpeta llamada ventas que ya no existe.
3. Datos > Obtener datos > Configuración de origen de datos. Eliges la ruta vieja, pulsas Cambiar origen, buscas enero.csv en ventas-2026, aceptas, cierras y actualizas.

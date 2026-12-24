---
titulo: Importar de una base de datos
orden: 40
busqueda: [SQL, ODBC, conexión externa, SQL Server, servidor, From Database, credenciales]
ensena: importar-de-base-de-datos
terminos: [base de datos, bases de datos, servidor, servidores]
requiere: [analisis-de-datos/excel/importacion-y-conexiones/otros-libros-y-carpetas]
referencia: https://support.microsoft.com/es-es/office/importar-datos-de-or%C3%ADgenes-de-datos-power-query-be4330b3-5356-486c-a168-b68e9e616f5a
---

## Qué aprenderás

A reconocer qué te pide Excel para traer una tabla de una base de datos.

## Para qué sirve

En una tienda, tres cajas apuntan ventas a la vez. No sirve un archivo que se mandan unas a otras: siempre habría alguna copia atrasada. Las ventas se guardan en un solo sitio, y desde ahí puede leerlas Excel.

## Idea intuitiva

Es como la sala de revistas de una biblioteca. Las revistas no se prestan: vas a la dirección, muestras tu carnet, pides una y te llevas una fotocopia.

```datos
tablas:
  - nombre: qué es cada cosa
    columnas: [biblioteca, en Excel]
    filas:
      - [dirección, servidor]
      - [sala, base de datos]
      - [carnet, credenciales]
      - [revista, tabla]
      - [fotocopia, copia en tu hoja]
descripcion: La dirección de la biblioteca corresponde al servidor, la sala a la base de datos, el carnet a las credenciales, la revista a una tabla y la fotocopia a la copia que queda en tu hoja.
```

## Definición precisa

- Una **base de datos** (database) es un conjunto organizado de tablas. La maneja una aplicación propia, que deja trabajar en ella a varias personas a la vez. SQL Server, de Microsoft, es una de esas aplicaciones.
- El **servidor** (server) es la computadora donde está. Tiene un nombre, y con él lo encuentran las demás.
- Las credenciales (credentials) demuestran que tienes permiso. Suelen ser un usuario y una contraseña.

Excel pide el servidor y las credenciales, y después te deja elegir la tabla. La base de datos puedes escribirla al principio o elegirla luego.

Lo que llega a tu hoja es una copia, con su conexión, igual que con un archivo. Quien reciba tu libro verá todo lo que trajiste.

## Ejemplo [1] · Traer una tabla de una tienda

Este ejemplo se lee, no se practica: hace falta una base de datos de verdad y permiso para entrar. Imagina que la persona encargada te da estos datos:

```datos
tablas:
  - nombre: datos para entrar
    columnas: [dato, valor]
    filas: [[servidor, tienda-srv], [base de datos, comercio], [usuario, lectura], [tabla, products]]
descripcion: El servidor se llama tienda-srv, la base de datos comercio, el usuario lectura y la tabla products.
```

La contraseña te la dan aparte. La tabla products tiene los mismos tres productos que ya conoces.

1. En la pestaña Datos, pulsas Obtener datos > Desde una base de datos (From Database) > Desde una base de datos de SQL Server (From SQL Server Database):

```interfaz
app: excel-menu
resaltar: lista
valores:
  cinta: [Archivo, Inicio, Insertar, Fórmulas, Datos]
  boton: Obtener datos ▾ Desde una base de datos ▸
  lista: ['Desde una base de datos de SQL Server', 'Desde una base de datos de Microsoft Access']
elegir: {cinta: Datos, lista: 'Desde una base de datos de SQL Server'}
descripcion: La pestaña Datos elegida en la cinta y, debajo, el botón Obtener datos con la opción Desde una base de datos. En la lista, resaltada, está elegido Desde una base de datos de SQL Server.
```
2. Excel pregunta dónde está. Escribes el servidor y la base de datos, y pulsas Aceptar:

```interfaz
app: excel-conectar-base-de-datos
resaltar: [servidor, base-de-datos]
valores:
  barra-de-titulo: Base de datos de SQL Server
  servidor: tienda-srv
  base-de-datos: comercio
descripcion: El cuadro Base de datos de SQL Server. En Servidor, resaltado, está escrito tienda-srv. En Base de datos (opcional), también resaltado, comercio. Abajo están los botones Aceptar y Cancelar.
```

La base de datos es opcional. Si dejas ese campo vacío, después verás todas las que ese servidor te permite ver.

3. Excel pregunta quién eres. A la izquierda eliges la forma de entrar. Windows usa la cuenta con la que entras en la computadora, y es habitual en oficinas. Base de datos (Database) usa un usuario y una contraseña propios. Aquí es la segunda. Los escribes y pulsas Conectar (Connect):

```interfaz
app: excel-conectar-base-de-datos
resaltar: [usuario, contrasena]
valores:
  barra-de-titulo: Base de datos de SQL Server
  usuario: lectura
  contrasena: '••••••••'
  botones: [Conectar, Cancelar]
descripcion: El cuadro que pide las credenciales. En Nombre de usuario, resaltado, está escrito lectura. En Contraseña, también resaltada, solo se ven puntos. Abajo están los botones Conectar y Cancelar.
```

4. Se abre Navegador, como con un libro. Eliges products y pulsas Cargar.

### Resultado

Una tabla nueva con 3 productos y 4 columnas, igual a la que importaste de products.csv. En el panel hay una consulta más, que mira a la base de datos comercio del servidor tienda-srv.

## Comprueba

Te escriben: «La base se llama clinica, está en srv-salud y tu usuario es visitas». ¿Qué pones en Servidor y qué en Base de datos? ¿Dónde va visitas?

### Respuesta

En Servidor, srv-salud: es la computadora. En Base de datos, clinica. El usuario, visitas, no va en ese cuadro, sino en el siguiente, el que pregunta quién eres.

## Error frecuente

Apuntar la contraseña en una celda del libro para no olvidarla. Quien reciba el libro podrá leerla. No hace falta: Excel recuerda la credencial de cada conexión que ya usaste y no vuelve a pedirla cada vez.

## Nota

La lista de bases de datos cambia con la versión de Excel y con tu plan. Algunas necesitan además que se instale una pieza aparte, el controlador. Lo ves en la ficha siguiente.

## Para recordar

Dónde, quién y qué: servidor, credenciales y tabla.

La base se queda en su sitio; tú te llevas una copia.

Pide solo la tabla que vas a usar.

## Ejercicio

Un gimnasio guarda sus datos en la computadora srv-centro. Allí hay una base de datos llamada gimnasio, con las tablas socios, clases y pagos. clases tiene 25 filas y 6 columnas. Tu usuario es recepcion. Quieres el horario de clases.

1. ¿Qué escribes en el primer cuadro y qué en el segundo?
2. ¿Qué eliges en Navegador, y qué tamaño tendrá la tabla en tu hoja?
3. ¿Por qué no te traes también socios y pagos, «por si acaso»?

### Solución

1. En el primero, Servidor srv-centro y Base de datos gimnasio. En el segundo, el usuario recepcion y su contraseña.
2. clases. Tendrá 25 filas de datos y 6 columnas, más la fila de encabezados.
3. Porque para el horario no hacen falta, y llevan datos personales: los vería cualquiera que reciba tu libro.

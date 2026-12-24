---
titulo: ODBC
orden: 45
busqueda: [DSN, driver, controlador ODBC, From ODBC, Open Database Connectivity, origen de datos ODBC]
ensena: odbc
terminos: [ODBC, DSN, controlador ODBC]
requiere: [analisis-de-datos/excel/importacion-y-conexiones/bases-de-datos-y-odbc]
referencia: https://support.microsoft.com/es-es/access/administer-odbc-data-sources
---

## Qué aprenderás

A conectar Excel con una base de datos que no tiene su propio botón en la lista.

## Para qué sirve

Abres Obtener datos y buscas el nombre de la base de datos de tu empresa. No está. Muchas bases de datos se entienden con Excel de otra manera: a través de ODBC.

## Idea intuitiva

Hablas español y necesitas algo de alguien que solo habla japonés. No aprendes japonés: hablas con un traductor, siempre en español, y él se encarga del resto.

```diagrama
tipo: flujo
nodos:
  - {id: excel, rotulo: Excel}
  - {id: traductor, rotulo: Controlador}
  - {id: base, rotulo: Base de datos}
flechas:
  - [excel, traductor, pide una tabla]
  - [traductor, base, lo traduce]
descripcion: Excel pide una tabla al controlador, siempre de la misma forma. El controlador traduce el pedido al idioma de la base de datos.
```

## Definición precisa

- **ODBC** (Open Database Connectivity, conectividad abierta de bases de datos) es una forma común de pedir datos, la misma para cualquier base de datos.
- El **controlador ODBC** (ODBC driver) es el traductor. Se instala en tu computadora y entiende una clase de base de datos. Suele darlo la empresa que la hace.
- Un **DSN** (data source name, nombre del origen de datos) es un nombre guardado en tu computadora. Reúne qué controlador usar y adónde ir: el servidor y la base de datos.

Un DSN funciona como un contacto del celular. Tocas el nombre y no marcas el número.

## Ejemplo [1] · Conectar con un DSN

Este ejemplo también se lee, no se practica. Imagina que la persona encargada ya instaló el controlador en tu computadora y guardó un DSN llamado tienda. Dentro de él van el servidor y la base de datos.

1. En la pestaña Datos, pulsas Obtener datos > Desde otros orígenes (From Other Sources) > Desde ODBC (From ODBC):

```interfaz
app: excel-menu
resaltar: lista
valores:
  cinta: [Archivo, Inicio, Insertar, Fórmulas, Datos]
  boton: Obtener datos ▾ Desde otros orígenes ▸
  lista: ['Desde la web', 'Desde ODBC', 'Consulta en blanco']
elegir: {cinta: Datos, lista: 'Desde ODBC'}
descripcion: La pestaña Datos elegida en la cinta y, debajo, el botón Obtener datos con la opción Desde otros orígenes. En la lista, resaltada, está elegido Desde ODBC.
```
2. En Nombre del origen de datos (DSN) abres la lista, eliges tienda y pulsas Aceptar:

```interfaz
app: excel-conectar-base-de-datos
resaltar: dsn
valores:
  barra-de-titulo: Desde ODBC
  dsn: tienda
descripcion: El cuadro Desde ODBC. En Nombre del origen de datos (DSN), resaltado, está elegido tienda. Abajo están los botones Aceptar y Cancelar.
```

3. Excel pregunta quién eres. Como con SQL Server, eliges Base de datos a la izquierda, escribes tu usuario y tu contraseña, y aceptas (Conectar).
4. Se abre Navegador. Eliges la tabla products y pulsas Cargar.

### Resultado

Una tabla con 3 productos y 4 columnas, como las otras veces. Cambia lo que tuviste que escribir:

```datos
tablas:
  - nombre: qué escribes tú
    columnas: [dato, SQL Server, ODBC]
    filas: [[servidor, sí, no], [base de datos, sí, no], [DSN, no, sí], [usuario, sí, sí]]
descripcion: Con el botón de SQL Server escribes el servidor, la base de datos y el usuario. Con ODBC eliges el DSN y escribes el usuario; el servidor y la base de datos ya van dentro del DSN.
```

## Comprueba

Abres el mismo libro en otra computadora. Al ir a Desde ODBC, tienda no sale en la lista. ¿Ha desaparecido la base de datos?

### Respuesta

No. El DSN está guardado en la primera computadora, no en el libro ni en el servidor. En la segunda hay que instalar el controlador y crear otro DSN con ese nombre.

## Error frecuente

Instalar un controlador de 32 bits cuando tu Excel es de 64 bits. Son dos variantes de una misma aplicación, y Excel las llama arquitecturas. Excel y el controlador deben ser de la misma. Si no, el DSN no aparece o sale un aviso de que las arquitecturas no coinciden. Tu Excel dice cuál es en su ventana de información (Archivo > Cuenta > Acerca de Excel).

## Para recordar

El controlador traduce; el DSN recuerda la dirección.

Si hay un botón propio para tu base de datos, prueba ese primero.

El DSN vive en la computadora, no en el libro.

## Ejercicio

Una clínica te pasa cuatro cosas para trabajar con ODBC:

- a) una pieza que descargas e instalas en tu computadora
- b) inventario, un nombre que eliges en la lista de Desde ODBC
- c) srv-almacen, la computadora donde están los datos
- d) una contraseña

1. Di qué es cada una: servidor, DSN, credencial o controlador.
2. La clínica compra otra computadora y los datos pasan a srv-nuevo. ¿Qué hay que corregir, tu libro o el DSN?

### Solución

1. a) controlador, b) DSN, c) servidor, d) credencial.
2. El DSN. El libro solo dice «inventario», y ese nombre no cambia. La dirección del servidor va dentro del DSN: se corrige ahí y el libro sigue funcionando.

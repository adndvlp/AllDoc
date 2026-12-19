# G8 · Excel · Referencias

Implementado el 2026-12-19 · Node 26.13.1 · Base `4c898ec` · [Procedimiento de G8](../../contenido/07-didactica.md#g8--reescritura-por-grupo-repetible) · [Índice de Excel](G8-excel.md)

## Qué cambió

- **«Referencias» cumple entero el contrato desde cero.** Las siete fichas se escribieron de nuevo, sin `plantilla: curso`. Cada una enseña un solo concepto. Se conservan:
  - los IDs, las claves `[1]` y las palabras de `busqueda`;
  - los dos bloques `excel probar`, con su práctica (`=Sales!I2` y `=Customers!B2`).

  | Orden | Ficha (ID) | Enseña | Términos | Dónde escribe |
  | ---: | --- | --- | --- | --- |
  | 10 | definicion, «Referencias» | enlazar celdas | enlazar, enlaza | Scratch, fila 21 |
  | 20 | relativas | referencia relativa | referencia relativa, referencias relativas | SalesCopy, columna J |
  | 30 | absolutas | referencia absoluta | referencia absoluta, referencias absolutas | Scratch, filas 31 a 33 |
  | 40 | mixtas | referencia mixta | referencia mixta, referencias mixtas | Scratch, filas 41 a 44 |
  | 50 | entre-hojas-y-libros | vínculo de libro | vínculo de libro, vínculos de libro | Scratch, filas 51 y 52, y un libro nuevo, clientes.xlsx |
  | 60 | referencias-3d | referencia 3D | referencia 3D, referencias 3D | hojas nuevas Jan y Feb; Scratch, fila 61 |
  | 70 | rangos-con-nombre | rango con nombre | rango con nombre, rangos con nombre | nombre importes sobre Sales!I2:I9; Scratch, fila 71 |

- **Filas propias en Scratch.** Las columnas A a Z ya tienen las pruebas de los grupos anteriores en las filas 1 a 6. Por eso este grupo usa una decena de filas por ficha, desde la 21. La ficha de relativas trabaja en SalesCopy, la copia de Sales de «Mover y copiar hojas», para no tocar Sales.
- **Todos los términos tienen dos palabras.** La palabra «referencia» aparece en el título del grupo y en fichas anteriores. Un término de una sola palabra crearía ciclos en la ruta, como pasó en Fórmulas. La definición enseña a enlazar una celda con otra. La forma `hoja!celda` ya llegó con Fórmulas.
- **«Entre hojas y libros» se centra en otros libros**, como pedía la bitácora de Fórmulas. El lector crea clientes.xlsx y escribe el vínculo con = y un clic, y Excel lo escribe con $. La ficha también enseña:
  - el vínculo con el libro cerrado;
  - los apóstrofos para nombres con espacios;
  - el aviso de habilitar contenido.
- **Salidas registradas.** `_salidas.json` añade `referencias/definicion/1` (200) y `referencias/entre-hojas-y-libros/1` (Ana). `excel-engine` sigue en 126 ejemplos.
- **Maquetas.** Cada resultado se dibuja con la celda seleccionada y la barra de fórmulas. Las ideas usan tablas `datos`:
  - J con sus fórmulas;
  - la copia con $ y sin $;
  - la tabla de importes;
  - A1 de Jan y Feb.

  Las ideas de la definición, del vínculo y de los nombres usan diagramas de flujo. Desde la ficha 3D, las pestañas muestran Jan y Feb.

## Prueba inicial

Al empezar, `content:audit -- analisis-de-datos/excel/referencias` daba 7 fichas, 0 en el contrato y 7 pendientes (A1 · `plantilla: curso`). Los problemas de partida:
- las fichas usaban SUM sin enseñarlo;
- la de 3D daba por hechas las hojas Jan y Feb;
- la de libros solo repetía `Customers!B2`.

## Comandos y resultados

| Comando | Resultado |
| --- | --- |
| `npm run content:audit -- analisis-de-datos/excel/referencias` | 7 fichas · 7 en el contrato · 0 pendientes · 0 errores · 0 avisos |
| `npm run content:audit -- analisis-de-datos/excel` | 263 fichas · 29 en el contrato · 234 pendientes · 0 errores · 4 avisos, los ya revisados |
| `npm run content:audit` | 6860 fichas · 38 en el contrato · 6822 pendientes · 0 errores · 8 avisos |
| `npm run content:validate` | 4802 fichas, sin errores |
| `npm run content:generate` (dos veces) | la segunda, 0 archivos actualizados |
| `npm run content:check` | 5678 archivos verificados |
| `npm run typecheck` y `npm run typecheck:tests` | sin errores |
| Pruebas de contenido, catálogo, Excel y Google Sheets | 165/165 |
| `npm test`, tanda 1 (148 archivos), repetida tras el último cambio de texto | 909/909 |
| `npm test`, tanda 2 (`c-foundation`, `c-modern`, `c-projects`, `cpp-foundation`), sola | 55 pruebas · 50 pasan · 0 fallan · 5 omitidas |

**Pruebas ajustadas.** `content-audit` exige el contrato completo a los cuatro grupos reescritos. Como ejemplo de ficha pendiente, `content-audit` y `content-flow` pasan a usar `tablas-de-excel/columna-calculada-y`.

**Búsqueda.** Las palabras de búsqueda antiguas siguen en `busqueda` y en `src/content/generated/keywords.ts`.

## Revisión de §8

Columnas: E enlazar, R relativa, A absoluta, M mixta, V vínculo de libro, 3 referencia 3D, N rango con nombre.

| # | Punto | E | R | A | M | V | 3 | N | Cómo se comprobó |
| ---: | --- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | --- |
| 1 | Se entiende cada palabra | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | A6 sin avisos. Fn, el $, los corchetes, los apóstrofos, el + de las pestañas y el cuadro de nombres se explican donde aparecen. «Antes de empezar» se revisó en las siete. |
| 2 | El problema antes que la solución | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | Un número escrito a mano se queda viejo; ocho fórmulas casi iguales; la referencia al 10% se mueve; tabla de doble entrada; datos en otro archivo; una hoja por mes; `Sales!I2:I9` no dice qué guarda. |
| 3 | Intuitiva antes que precisa, y la precisa coincide con la referencia | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | Ver «Hechos verificados». |
| 4 | La maqueta representa el concepto y su descripción basta | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | Ventana a otra celda; fórmulas de J; la copia con $ y sin $; tabla de importes; vínculo en tres pasos; A1 de cada hoja; etiqueta sobre un rango. |
| 5 | El ejemplo muestra la entrada, dónde se actúa y un resultado justificado | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | Pasos numerados hasta la celda que muestra la maqueta, con la fórmula en la barra. |
| 6 | «Comprueba» obliga a aplicar | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | Enlace frente a valores pegados; J5; copia a la derecha; C42; libro y hoja con espacio juntos; una hoja insertada entre los extremos; MIN sobre el nombre. |
| 7 | El error frecuente es real y se comprobó | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | Número a mano; rellenar de más da 0; $ en todo da 20; fijar las dos partes da 200 y 600; vínculos sin habilitar; sacar una hoja de en medio; nombres con espacios. Las cifras salen de IronCalc. |
| 8 | «Para recordar» usa palabras nuevas | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | A5 sin errores. |
| 9 | El ejercicio usa otros datos y razona | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | Marta en Customers; precio por unidad en K4; tipo de cambio 1.5; cantidad 4; categoría en productos.xlsx; hoja nueva con 100; metas en Targets. |
| 10 | Un solo concepto | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | `ensena` único por ficha y términos de dos palabras. |
| 11 | No hace falta otra tecnología | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | Solo Excel, la maqueta o la práctica. |
| 12 | Cifras recalculadas | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | Ver «Hechos verificados». |

### Hechos verificados

- **Ayuda de Microsoft, leída en español:**
  - Información general sobre fórmulas:
    - una referencia identifica una celda o un rango e indica dónde buscar los valores;
    - la relativa se ajusta al copiar y la absoluta no;
    - las mixtas son $A1 y A$1;
    - una hoja con espacios va entre apóstrofos;
    - `=SUMA(Hoja2:Hoja13!B5)` toma B5 de todas las hojas entre los extremos;
    - insertar una hoja entre los extremos la suma, y sacarla la quita.
  - Cambiar entre referencias relativas, absolutas y mixtas:
    - B4*C4 copiada una fila abajo pasa a B5*C5;
    - la tabla de $A$1, A$1, $A1 y A1 copiadas;
    - F4 cambia entre los tipos.
  - Crear vínculos de libro:
    - con el libro abierto, `[Budget.xlsx]Annual!C10:C25`;
    - con el libro cerrado, la ruta completa entre apóstrofos;
    - Excel pone los apóstrofos por sí mismo al seleccionar el rango de origen, y escribe el vínculo con referencias absolutas;
    - los vínculos se habilitan con Habilitar contenido; si no, Excel conserva los últimos valores.
  - Nombres en fórmulas:
    - el primer carácter es una letra, un guion bajo o una barra inversa;
    - sin espacios;
    - no puede ser igual a una referencia de celda;
    - no distingue mayúsculas;
    - se define en el cuadro Nombre, pulsando Entrar.
- **Por conocimiento de Excel, sin fuente escrita:**
  - en muchos portátiles F4 se pulsa con Fn;
  - el botón + crea la hoja a la derecha de la activa;
  - una hoja se renombra con doble clic en su pestaña;
  - un libro nuevo trae Hoja1;
  - el cambio de ventana con Alt+Tab o con el menú Ventana en Mac.
- **Cifras calculadas en IronCalc 0.9.1** sobre el libro de práctica:
  - 200 y Marta;
  - 300, 300 y 0;
  - 20, 30, 2, 300, 450, 0 y 20;
  - 200, 600, 300, 900, 400 y 1200, y 200 y 600 con las dos partes fijas;
  - Ana y Electronics;
  - 600, 100 y 650.
  - La práctica solo admite las columnas A a P y pocas filas, así que las fórmulas de Scratch se comprobaron con la misma forma desde A1.
  - Las referencias 3D no se calcularon en IronCalc: el libro de práctica no tiene Jan ni Feb. Se comprobaron como MAX y MIN de los mismos valores: 700, 900 y 100.

## Lectura en frío

El mismo agente de los grupos anteriores siguió la ruta con el texto de pantalla, la alternativa de cada maqueta y las capturas de celular. Resolvió los catorce Comprueba y Ejercicios antes de abrir las soluciones y acertó todos.

**Primera ronda.** Una ficha podía atascar, y había un error técnico.

| Hallazgo | Corrección |
| --- | --- |
| **Puede atascar.** El paso 2 de «Entre hojas y libros» pedía un vínculo a un libro que no existe, y nunca se practicaba. | El lector crea clientes.xlsx y escribe el vínculo con = y un clic. |
| **Error técnico.** «Si el archivo está cerrado, Excel escribe delante su carpeta, entre apóstrofos»: los apóstrofos rodean la carpeta, el archivo y la hoja juntos. | Ejemplo completo con el libro cerrado. |
| La Comprueba del vínculo repetía la definición. | Pide juntar libro y hoja con espacio. |
| La ficha 3D pedía renombrar hojas sin enseñarlo, y su ejercicio no ponía nada a prueba. | Doble clic en la pestaña; ejercicio con una hoja de 100 entre los extremos. |
| «Sujeta la columna o la fila que lleva delante» era ambiguo, y F4 no basta en muchos portátiles. | «Sujeta lo que va justo detrás», con ejemplos, y Fn. |
| Las maquetas de relativas y mixtas mostraban otra celda que la que dejaban seleccionada los pasos. | Paso «Haz clic en J3» y «Haz clic en C43». |
| La solución de la definición no decía qué se ve; repeticiones; «tasa», «resumen» y «doble entrada» sin explicar; la ficha de nombres no mostraba Jan y Feb. | Corregidos. |

**Segunda ronda, de comprobación.** Nada bloquea. Tres detalles corregidos:
- la barra de fórmulas de la maqueta de Customers muestra customer_id;
- el cambio de ventana dice cómo hacerlo en Windows y en Mac;
- el ejercicio 3D crea la hoja en lugar de suponerla.

Después, la revisión de «Antes de empezar» encontró dos enlaces que corregir:
- «tecla de función» hacía que Absolutas pidiera «Argumentos y funciones»;
- «rango» no enlazaba Rangos y selección en la ficha de nombres.

Las fichas quedan entre 199 y 309 palabras visibles. La de vínculos es la más larga porque trae dos ejemplos.

## Capturas

- [Celular, 390 px: Mixtas](capturas/g8-referencias-celular.png) y [laptop, 1280 px: Entre hojas y libros](capturas/g8-referencias-laptop.png), a página completa y en tema oscuro.
- Las siete fichas se capturaron en los dos tamaños, en su versión final, con el servidor de desarrollo y Playwright. Ninguna tiene desbordamiento horizontal, desplazamiento interno ni errores en la página.
- La caché de webpack se borró después de cada captura.

## Pendientes y reversión

- **Texto alineado a la derecha.** La cuadrícula de las maquetas alinea a la derecha el texto, como Ana en A51. Excel lo alinea a la izquierda. Es un pendiente ya anotado.
- **«Antes de empezar» enlaza Archivo** por la pestaña de la cinta, como en los grupos anteriores.
- **Botón de copiar en los resultados**, igual que en Fórmulas.
- **Comprobación en el sitio construido**, y **revisión del responsable** de las siete fichas.
- **Sin verificación en Excel:** los hechos marcados como conocimiento de Excel, los pasos con dos libros y las cifras de la ficha 3D.
- **Para revertir:**
  1. Devuelve las siete fichas a su versión de `4c898ec` y quita las dos salidas `referencias/…` de `_salidas.json`.
  2. Restaura `content-audit` y `content-flow`.
  3. Ejecuta `npm run content:generate`.

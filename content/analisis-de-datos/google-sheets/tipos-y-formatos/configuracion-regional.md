---
titulo: Configuración regional
orden: 50
ensena: configuracion-regional
terminos: [configuración regional]
referencia: https://support.google.com/docs/answer/58515?hl=es-419&co=GENIE.Platform%3DDesktop
busqueda: [Configuración regional, configurar los ejemplos, coma decimal, punto decimal, punto y coma, zona horaria, formato de fecha]
requiere: [analisis-de-datos/google-sheets/tipos-y-formatos/fecha-como-numero]
anticipa: [funcion]
---

## Qué aprenderás

A elegir con las reglas de qué país escribe un archivo los números, las fechas y las monedas.

## Para qué sirve

Copias de este curso una fórmula con 0.5 y en tu archivo da error. A una amiga de otro país le funciona. Tampoco leen igual 3/4/2026: para una de las dos es abril y para la otra, marzo.

## Idea intuitiva

Los países escriben los números y las fechas con reglas distintas, igual que en unos se conduce por la derecha y en otros por la izquierda. Ninguna es mejor; lo peligroso es mezclarlas. La configuración regional le dice al archivo cuál seguir.

```datos
tablas:
  - nombre: el mismo dato en dos países
    columnas: [dato, EE. UU., España]
    filas:
      - [medio, '0.5', '0,5']
      - [diez mil, '10,000', '10.000']
      - [4 de marzo, 3/4/2026, 4/3/2026]
descripcion: En Estados Unidos, la mitad se escribe 0.5, diez mil es 10,000 y el 4 de marzo es 3/4/2026, con el mes primero. En España se escriben 0,5, 10.000 y 4/3/2026, con el día primero.
```

## Definición precisa

La **configuración regional** (Locale) es el país que sigue un archivo de Google Sheets. Según la ayuda de Google, decide los formatos de moneda, fecha y número que el archivo usa si no eliges otros, y el signo que separa los decimales. Vale para todo el archivo y para todas las personas que lo abren. No cambia el idioma de los menús.

En el mismo lugar está la zona horaria (Time zone), que usan las fórmulas que preguntan qué hora es.

## Ejemplo [1] · Configurar los ejemplos

En este curso los decimales llevan punto, y los datos dentro de los paréntesis de una fórmula se separan con comas. Así funciona un archivo que sigue a Estados Unidos. Pon igual Papelería, y verás en ella lo mismo que en los dibujos:

1. Abre el menú Archivo (File) y elige Configuración (Settings).
2. En Configuración regional (Locale), elige Estados Unidos (United States).
3. En Zona horaria (Time zone), elige la de tu ciudad.
4. Si aparece la casilla Usar siempre nombres de funciones en inglés, déjala marcada: el curso los escribe así.
5. Haz clic en Guardar configuración (Save settings).

```interfaz
app: google-sheets-configuracion
resaltar: [configuracion-regional, zona-horaria]
valores:
  configuracion-regional: Estados Unidos ▾
  zona-horaria: (GMT-06:00) Ciudad de México ▾
  idioma-de-visualizacion: ☑ Usar siempre nombres de funciones en inglés
  botones: [Cancelar, Guardar configuración]
descripcion: El cuadro Configuración de Google Sheets, en su parte General. La configuración regional es Estados Unidos y la zona horaria, Ciudad de México. Debajo está marcada la casilla de usar siempre nombres de funciones en inglés.
```

### Resultado

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Papelería
  pestanas: […, Pedidos]
hoja:
  datos:
    - ['pedido', 'fecha']
    - [101, '1/5/2026']
    - [102, '2026-01-10']
  pestana: Pedidos
  mostrar: A1:B3
  seleccionar: B2
descripcion: La hoja Pedidos de Papelería. B2, con el formato Fecha, se ve ahora como 1/5/2026, con el mes primero. B3 sigue como la escribiste, 2026-01-10.
```

Papelería ya acepta 0.5, y las fórmulas del curso funcionan tal como están escritas. En Pedidos, la celda con el formato Fecha muestra primero el mes: 1/5/2026 es el 5 de enero. Tus otros archivos no cambian. Para volver a tu país, repite los pasos y elígelo en la lista.

## Comprueba

Un archivo que sigue a Estados Unidos muestra 7/2/2026. ¿Qué día es? ¿Cómo se vería ese mismo día en un archivo que sigue a España?

### Respuesta

Es el 2 de julio de 2026: primero va el mes. En el de España se vería 2/7/2026.

## Error frecuente

Cambiar la configuración regional para que los menús salgan en español. Guardas y los menús siguen en inglés, porque el archivo solo cambia sus números, fechas y monedas. El idioma de los menús se elige en tu cuenta de Google.

## Nota

Si prefieres que tu archivo siga con coma decimal, cambia dos cosas al copiar las fórmulas del curso: el punto de los decimales por una coma, y cada coma dentro de los paréntesis por punto y coma.

```datos
tablas:
  - nombre: la misma fórmula
    columnas: [en el curso, con coma]
    filas:
      - ['=B2*0.5', '=B2*0,5']
      - ['=DATE(2026,9,2)', '=DATE(2026;9;2)']
descripcion: En el curso escribes =B2*0.5; con coma decimal, =B2*0,5. La función DATE, que arma una fecha con el año, el mes y el día, pasa de =DATE(2026,9,2) a =DATE(2026;9;2).
```

`DATE` (fecha) arma una fecha con el año, el mes y el día. La usarás más adelante.

## Para recordar

Antes de escribir una fecha en un archivo ajeno, mira qué país sigue.

Año, mes y día, como 2026-03-04, no se presta a confusión.

## Ejercicio

Te comparten un archivo que sigue a España. Tienes que escribir mil quinientos con cincuenta centavos y el 7 de agosto de 2026. ¿Cómo los escribes? ¿Y en uno que sigue a Estados Unidos?

```datos
tablas:
  - nombre: qué escribes en cada archivo
    columnas: [dato, España, EE. UU.]
    filas:
      - [importe, '¿?', '¿?']
      - [7 de agosto, '¿?', '¿?']
descripcion: Una tabla por completar, con el importe y la fecha en las filas y un archivo de España y otro de Estados Unidos en las columnas.
```

### Solución

En el de España: 1500,50 y 7/8/2026. En el de Estados Unidos: 1500.50 y 8/7/2026. En los dos sirve también 2026-08-07.

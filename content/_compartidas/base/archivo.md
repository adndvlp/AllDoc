---
titulo: Archivo
ensena: archivo
terminos: [archivo, archivos, extensión]
referencia: https://support.microsoft.com/es-es/windows/extensiones-de-nombre-de-archivo-comunes-en-windows-da4a4430-8e76-89c5-59f7-1cdbbc75cb01
busqueda: [archivo, nombre de archivo, extensión, guardar]
---

## Qué aprenderás

A reconocer un archivo por su nombre y a leer su extensión.

## Para qué sirve

Escribes una lista de gastos y apagas la computadora. Mañana quieres seguir con esa lista, no empezarla de nuevo. Para eso debe quedar guardada con un nombre.

## Idea intuitiva

Un archivo es un trabajo guardado con un nombre, como un sobre con su etiqueta.

```diagrama
tipo: flujo
nodos:
  - {id: lista, rotulo: Escribes tu lista de gastos}
  - {id: guardado, rotulo: gastos.xlsx}
  - {id: abierto, rotulo: La misma lista otro día}
flechas:
  - [lista, guardado, guardar con un nombre]
  - [guardado, abierto, abrir]
descripcion: Tu lista se guarda con el nombre gastos.xlsx. Otro día abres ese nombre y aparece la lista tal como la dejaste.
```

El trabajo se hace en una aplicación: lo que usas en la computadora o el celular para una tarea, como el navegador con el que lees esto. **Guardar** conserva el trabajo como archivo; **abrir** lo vuelve a mostrar.

En gastos.xlsx, el punto separa dos partes. La primera, gastos, la eliges tú. La segunda, xlsx, es la **extensión**: anuncia el tipo de contenido. xlsx es la de Excel, una aplicación para ordenar datos en cuadrículas.

## Definición precisa

Un archivo es información guardada con un nombre para abrirla más tarde. Tras el punto va la extensión, que indica qué aplicación lo creó o puede abrirlo. Así lo explica Microsoft, la empresa que hace Excel. Algunas computadoras ocultan la extensión y solo muestran la parte elegida.

## Ejemplo [1] · Separar la parte elegida y la extensión

Corta cada nombre por el punto.

```datos
tablas:
  - nombre: archivos
    columnas: [nombre completo]
    filas: [[vacaciones.jpg], [gastos.xlsx], [receta.txt]]
  - nombre: partes
    columnas: [parte elegida, extensión, anuncia]
    filas:
      - [vacaciones, jpg, una foto]
      - [gastos, xlsx, datos]
      - [receta, txt, texto]
    resaltar: {columnas: [extensión]}
operacion: separar cada nombre por el punto
descripcion: Tres nombres de archivo. Al cortarlos por el punto queda la parte elegida y, resaltada, la extensión. La última columna dice qué anuncia cada extensión, que es una foto, datos o texto.
```

### Resultado

jpg, xlsx y txt. La computadora usa esa pista para elegir con qué aplicación abrir cada archivo.

## Comprueba

¿Son el mismo archivo informe.txt e informe.xlsx?

### Respuesta

No. La extensión también es parte del nombre, y es distinta: uno anuncia texto y el otro, datos de Excel.

## Error frecuente

Renombrar foto.jpg como foto.xlsx para convertirla. Microsoft advierte que cambiar la extensión no convierte el archivo: solo cambia el nombre. Sigue siendo una foto y Excel no podrá leerla. Devuélvele su nombre, foto.jpg. Para cambiar de tipo, ábrelo en su aplicación y guárdalo como el otro tipo, si lo permite.

## Para recordar

Guardar con nombre permite reabrir el trabajo.

Lo que sigue al punto anuncia el contenido.

Renombrar cambia la etiqueta, nunca lo de dentro.

## Ejercicio

¿Cuántos de estos archivos anuncian datos de Excel: ventas-marzo.xlsx, perro.jpg, notas.txt y clientes.xlsx? ¿Cuál es la parte elegida de cada uno de los cuatro?

### Solución

Dos: ventas-marzo.xlsx y clientes.xlsx, por su extensión xlsx. Las partes elegidas son ventas-marzo, perro, notas y clientes. El guion es parte del nombre elegido: solo el punto separa la extensión.

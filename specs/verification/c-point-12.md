# C · Punto 12. Cabeceras y proyectos de varios archivos

Ocho fichas permiten abrir y editar sus archivos `.c` y `.h` en el navegador. El botón Ejecutar compila todas las unidades del proyecto aunque esté seleccionada una cabecera. El editor conserva el contenido y el historial de edición por archivo y lleva cada diagnóstico de Clang a su ruta y línea. [Recetas habilitadas](../../src/practice/adapters/c/examples.ts)

Clang genera un objeto por unidad y LLD los enlaza en un ejecutable WASI. Los archivos fuente se montan en memoria, separados de los datos de ejecución. Se aceptan rutas de proyecto relativas, hasta ocho archivos, cuatro unidades `.c`, 64 KiB por archivo y 256 KiB en total. Los ejercicios de Make, `ar`, bibliotecas compartidas y C++ tienen sus comandos de ejecución local en las fichas. [Etapas del compilador y enlace](https://clang.llvm.org/docs/Toolchain.html)

## Verificación

- Rojo. Chromium rechazó la lista de archivos porque el motor esperaba un único texto de `main.c`. También fallaron las pruebas de contrato de proyecto, apertura de la ficha y asignación de diagnósticos a archivos auxiliares.
- Verde. Chromium 159.0.8154.6 aprobó las 62 recetas acreditadas, incluidas las ocho nuevas, con la red bloqueada después de preparar el compilador. La sonda ejecutó dos unidades, cambió el resultado al editar el segundo `.c` y la cabecera, distinguió símbolos ausentes y duplicados, comprobó diagnósticos en ambos tipos de archivo y recuperó la ejecución después del error. Las pruebas de rutas cubrieron el rechazo de `../`, la ausencia de archivos de la máquina y la carpeta nueva entre compilaciones.
- En Apple M1 y con entrega interceptada, el proyecto de dos unidades tardó 60 ms al compilar, enlazar y ejecutar por primera vez y 56 ms al ejecutar la edición. Son tiempos de una muestra con el compilador preparado.
- Pasaron 87 pruebas dirigidas y los tipos. En una prueba aislada en Chromium, CodeMirror conservó un historial de deshacer por archivo y seleccionó el rango indicado en la segunda unidad.
- La sonda de Firefox y WebKit corre en GitHub Actions. El caso `C-02` reutiliza el build completo del flujo de despliegue para probar la apertura, la ejecución editada, el salto al diagnóstico y la recarga. El mismo recorrido está disponible en Chromium. [Flujo de despliegue](../../.github/workflows/deploy.yml) · [Prueba del panel](../../tests/fixtures/c-project-ui.ts)

# C · Punto 10. Archivos virtuales y panel Datos

Once fichas del grupo Archivos pueden ejecutarse con C17 y WASI. Las 43 recetas anteriores también pasaron la sonda. Los ejemplos con `tmpfile()` conservan su receta para el entorno local. [Recetas habilitadas](../../src/practice/adapters/c/examples.ts)

En Datos se pueden abrir y descargar los archivos iniciales. Después de ejecutar, el mismo panel muestra los archivos creados, modificados y eliminados. La vista previa muestra texto UTF-8 o bytes hexadecimales. Editar el código marca la salida anterior con su revisión. Cada ejecución vuelve a partir de su semilla y el reinicio conserva el borrador.

La carpeta virtual en memoria admite 32 archivos y 1 MiB en total. Los datos iniciales definen las subcarpetas disponibles. El host aplica la cuota antes de ampliar un archivo. El acceso se resuelve respecto del único directorio virtual preabierto. Las llamadas WASI que intentan abrir una ruta absoluta o subir por encima de ese directorio se rechazan. [Resolución de rutas en WASI](https://github.com/WebAssembly/WASI/blob/main/proposals/filesystem/imports.md)

## Verificación

- Rojo. Fallaban la resolución de la semilla por ficha y la transmisión de cambios de archivo con la revisión de ejecución.
- Verde. Pasaron 76 pruebas dirigidas, los tipos de la aplicación y de las pruebas, y la comprobación de las 179 fichas generadas. La prueba de sesión verificó la conservación del borrador tras reiniciar y tras alternar dos fichas de archivos.
- Chromium 159.0.8154.6 en Apple M1 aprobó las 54 recetas con la red bloqueada después de la preparación. La sonda comprobó lectura y escritura de bytes, `fseek`, `ftell`, EOF, renombrado, borrado, rutas confinadas, las dos cuotas y la semilla limpia tras otra ejecución. La preparación tomó 654 ms y la edición de control 65 ms con entrega interceptada.
- En Chromium se probó el componente Datos a 390 px con la semilla generada. Se verificaron el plegado por teclado, la vista hexadecimal, los cuatro bytes descargados, el aviso de revisión anterior y la vuelta al estado inicial.
- La sonda de Firefox y WebKit corre en GitHub Actions. El recorrido completo del panel en celular y laptop quedó registrado en Playwright para ejecutarlo sobre una compilación del sitio. [Sonda de C en GitHub Actions](../../.github/workflows/c-browser-probe.yml) · [Prueba de Datos](../../tests/ui/c-practice.spec.ts)

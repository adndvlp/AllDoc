# C · Punto 15. C moderno, concurrencia y plataformas

El bloque F completa el temario con 22 fichas. C suma 261 fichas. Los ejemplos declaran el modo de compilación y los requisitos de biblioteca o sistema. [C moderno](../c.md#c-moderno) · [Concurrencia y plataformas](../c.md#concurrencia-y-plataformas)

Ocho recetas abren el editor con el motor C17 actual. Incluyen los ejemplos compatibles de C99 y C11, la detección de versión y una operación atómica en un solo hilo. Las recetas de C23, hilos, POSIX, Win32 y bibliotecas de plataforma muestran los comandos para su entorno. El ejemplo de interoperabilidad genera un módulo Wasm sin WASI y llama a una exportación desde Node.js.

## Verificación

- Rojo. Cuatro pruebas detectaron la ausencia de los dos grupos, sus rutas y los términos de búsqueda.
- Verde. Apple Clang 21 y GCC 15.2 aprobaron 19 recetas de la plataforma disponible, incluidos los literales C23, `constexpr`, `#embed`, POSIX, GLib y la llamada al módulo Wasm. Las pruebas rechazaron `nullptr` en C17 y comprobaron la ruta de respaldo para `<stdbit.h>`.
- El SDK de macOS no ofrece `<threads.h>`. El flujo Linux ejecuta los dos ejemplos de hilos y el trabajo Win32 compila y verifica la salida redirigida con MSVC. El CI de apuntes verifica en los siete tamaños que la ficha C23 muestre sus comandos locales y que `_Generic` ofrezca el editor. [CI de apuntes](../../.github/workflows/c-docs.yml)
- La sonda `npm run probe:c:browser -- --smoke --recipes` aprobó las 96 recetas acreditadas en Chromium 159.0.8154.6, incluidas las ocho nuevas. Se registraron cero peticiones tras bloquear la red. [CI del motor](../../.github/workflows/c-browser-probe.yml)

# Rust · Punto 6. Práctica en AllDoc

Rust usa el panel existente con `main.rs` en edición 2024, guardado en IndexedDB entre fichas y recargas. «Probar este ejemplo» prepara el código, conserva la versión anterior y enfoca el editor. El botón Ejecutar y `Cmd/Ctrl+Enter` compilan el archivo completo. CodeMirror resalta Rust y sugiere palabras clave y plantillas. El resultado distingue `stdout`, `stderr` y diagnósticos con ubicación en `main.rs` cuando rustc la proporciona.

El iframe y el Worker se inician al abrir la práctica. El Worker usa el mismo compilador y sysroot con los que se hizo la prueba técnica. Se reciben como archivos estáticos de hasta 16 MiB, con 151.8 MiB en conjunto sin comprimir. Cada ejecución corre en una instancia WASM con un sistema de archivos virtual y sin red. La cancelación termina el entorno, el gestor descarta eventos de sesiones anteriores y el borrador queda disponible para el siguiente intento. El límite de ejecución es de diez segundos. La captura y los eventos enviados por el canal se acotan a 1 MiB. [Prueba técnica y archivos](rust-point-5.md) · [Avisos y fuentes del compilador](../rust/browser-licenses.txt)

## Ejemplos

El verificador usa el compilador WASM real y la biblioteca WASI de la publicación. Probó 102 ejemplos autocontenidos. Coincidieron las 92 salidas, los ocho diagnósticos y los dos errores de ejecución. La matriz incluye una huella del código y del resultado esperado. Si cambia el ejemplo, vuelve a ofrecerse con los comandos de entorno propio hasta que se verifique. [Matriz de ejemplos](../rust/wasip1-examples.json)

Los otros 12 ejemplos conservan los pasos para el entorno propio. Incluyen instalación, proyectos Cargo, el compilador invocado con opciones especiales y pruebas de Rust. **Límites de enteros** muestra ambos modos en una sola ficha. Ante un navegador sin las capacidades de práctica, las instrucciones locales siguen disponibles.

## Verificación

- TDD del contexto, los mensajes del puente, los eventos de Rust y la disponibilidad por navegador. La fase inicial falló con el comportamiento previo. La suite final aprobó las 525 pruebas de código y ambos controles de tipos.
- El compilador nativo también reprodujo los 114 ejemplos del temario. El ejecutor informa 115 pruebas al contar el caso que los agrupa.
- Chromium aprobó 14 casos en celular emulado y laptop. Incluyen foco, sugerencias, ejecución del archivo completo con texto seleccionado, cambios de revisión, cancelación, recuperación y persistencia del borrador. Se repitieron los dos casos cuyo selector de completado coincidía con `println!` y `eprintln!`.
- Firefox y WebKit aprobaron seis casos de escritorio. Cada motor ejecutó código editado de Rust sin red y mostró el diagnóstico `E0382`. Ambos pasaron las comprobaciones de regresión de SQL y pandas.
- El build del runtime generó 23 archivos de Rust, todos dentro del límite por archivo de Cloudflare. El manifiesto de entrega incluye sus hashes.
- La compilación de cliente y servidor pasó con Webpack. La generación estática del sitio se completó al retomar el build con esos bundles tras recuperar espacio en el disco.

## Reproducción

```sh
npm run prepare:rust:runtime
npm run test:rust:wasi
npm run prepare:rust -- --check
npm run test:ui:rust:practice
npm run test:browser:smoke -- --grep=RUST-01
```

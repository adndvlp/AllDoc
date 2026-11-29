# Rust · Punto 2. Fundamentos

El catálogo de Lenguajes incluye 45 fichas en ocho grupos. La fuente editorial combina la revisión de `tmp/Rust` con fichas de expresiones, control de flujo y funciones. Cada ficha tiene una ruta canónica bajo `/apuntes/lenguajes/rust/`. [Fuente editorial](../rust.md) · [Inventario original](../rust/source-inventory.json)

Los ejemplos ofrecen «Ejecutar en tu entorno» con los archivos y comandos de terminal. La instalación usa `rustup`, los ejemplos de archivo suelto usan `rustc` y el proyecto de muestra usa Cargo sin dependencias externas.

## Comprobación de ejemplos

Para comprobar una salida exacta, `Resultado esperado` contiene una cadena JSON. Así se conservan los espacios y los saltos de línea. `Canal` puede indicar `stderr` para una salida de diagnóstico. Los ejemplos con fallo de compilación declaran el código de `rustc`. Los fallos de ejecución declaran el fragmento estable del mensaje.

Los casos focalizados comenzaron con dos fallos funcionales. El catálogo aún carecía de Rust y el parser descartaba la salida verificable. Después de la integración, las pruebas confirman la jerarquía, las rutas, la búsqueda por `E0425` y los canales de salida.

Con Rust y Cargo **1.99.1**, se comprobaron **44 salidas**, un diagnóstico de compilación `E0425` con ubicación y un panic por desbordamiento. El caso de instalación compara la presencia de las herramientas. [Pruebas nativas](../../tests/rust-examples.native.mjs)

```sh
npm run prepare:rust -- --check
npm run test:rust
```

## Comprobación en navegador

Se revisó el HTML generado para las 45 rutas canónicas, sus 47 ejemplos y el catálogo contraído. El primer build quedó incompleto durante la generación estática. Se reutilizaron los bundles para repetir esa fase y el build terminó con 5,154 rutas en el sitemap, incluidas las 45 de Rust. Pasaron los tipos de la aplicación y de las pruebas. Los cuatro casos que fallaron por recursos durante la suite de código pasaron al repetirlos en serie.

Pasaron **49 casos en Chromium** en los siete tamaños, incluyendo lectura a 320 px, búsqueda, enlaces directos y el catálogo de escritorio. Se revisaron las cinco capturas de Lenguajes que cambiaron. La primera ejecución se agotó durante el build. Playwright dispone de diez minutos para arrancar el servidor y las pruebas de Rust pueden usar un build existente. [Pruebas de Rust en navegador](../../tests/ui/rust.spec.ts)

```sh
npm run test:ui:rust -- --update-snapshots=changed
```

Con un build vigente en `.ui-build`, `PLAYWRIGHT_SKIP_BUILD=1` permite reutilizarlo en esa prueba.

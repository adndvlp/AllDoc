# Rust · Punto 4. Módulos, tipos genéricos y proyecto final

Se añadieron 28 fichas en ocho grupos. Lenguajes → Rust reúne 103 fichas en 23 grupos del núcleo. El proyecto final reproduce un inventario en cuatro archivos con una biblioteca, un binario y pruebas. [Fuente editorial](../rust.md)

## Ejemplos nativos

Las tres comprobaciones iniciales fallaron por fichas todavía ausentes, por la falta de un recuento verificable de pruebas y por el proyecto final pendiente. Tras la implementación, Rust y Cargo **1.99.1** verificaron 31 ejemplos nuevos en edición 2024.

- 24 ejemplos con salida exacta, incluidos los proyectos Cargo y la resolución de la dependencia local con `--locked`.
- Tres diagnósticos con ubicación primaria y variante corregida. Cubren acceso privado (`E0603`), una referencia que sobrevive al dueño (`E0597`) y una closure que intenta devolver un préstamo local (`E0373`).
- Seis pruebas en las fichas que enseñan a usar el ejecutor. El proyecto final aporta otras cuatro pruebas y verifica la salida del binario. Incluye dos pruebas unitarias, una de integración y una de documentación.

El campo `Pruebas esperadas` declara cuántos casos deben pasar en cada ejemplo de prueba. También se usa cuando una salida de Cargo requiere ejecutar sus pruebas antes del binario. La verificación comprueba los resúmenes del ejecutor y la salida exacta declarada. [Pruebas nativas](../../tests/rust-examples.native.mjs)

```sh
npm run prepare:rust -- --check
npm run test:rust
```

## Navegación

Pasaron las 518 pruebas de código y las comprobaciones de tipos. El build optimizado generó 5,212 rutas. Se cotejaron las 103 rutas de Rust del sitemap, el HTML de sus 114 ejemplos y el orden de sus 23 grupos en el catálogo.

Se verificaron los 63 casos de Chromium en siete tamaños. Pasaron 56 en la corrida general. Los siete del inventario pasaron al acotar el selector de los nombres de archivo a los bloques de código y repetir esos casos. Se revisó la captura actualizada del catálogo a 320 px. [Pruebas de Chromium](../../tests/ui/rust.spec.ts)

La suite comprueba el catálogo, la búsqueda del inventario, sus cuatro archivos, los comandos para reproducirlo y la salida esperada. También comprueba el comando de `rustc --test` y la ficha de pruebas unitarias. Con un build vigente en `.ui-build`, se puede ejecutar con `PLAYWRIGHT_SKIP_BUILD=1 npm run test:ui:rust`.

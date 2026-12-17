# E4 · Rust

[Proveedores](E4.md) · Motor `rust-wasip1` · Node 26.13.1 · Base `327e95d`

`compiled.ts` declara la compatibilidad y el límite de fuente. `compiled-start.ts` prepara el archivo inicial del curso. Una ficha Markdown de lectura añadida a Hola Mundo no adquiere por defecto autorización para compilar.

Los identificadores de perfil comprobados son `rust-wasip1`.

## Pruebas

Carga diferida de main.rs, ejecución completa, cancelación, recuperación y alcance de la práctica según la variante. La comprobación local de ejemplos es `npm run test:rust:wasi`.

```sh
node --experimental-strip-types --test tests/rust-foundation.test.mjs tests/rust-practice.test.ts
npx playwright test tests/ui/rust.spec.ts tests/ui/rust-practice.spec.ts --project=celular --project=laptop
```

El manifiesto de WASI coincidió con 131 de 139 ejemplos candidatos. Los ocho de concurrencia y ejecución asíncrona restantes necesitan el entorno local. Firefox y WebKit de escritorio ejecutaron el caso de compilación y diagnóstico.

Los requisitos y los resultados por entorno están en el [registro de verificación](README.md).

## Reversión

Recuperar el arranque anterior y conservar el identificador del borrador y el manifiesto WASI.

# Rust · Punto 1. Inventario y contrato editorial

El [inventario](../rust/source-inventory.json) registra los 18 archivos de contenido, la referencia principal, sus bytes y SHA-256, y la decisión editorial y destinos para cada fuente. La instantánea permite verificar los datos desde un checkout limpio. Si `tmp/Rust` está disponible, la prueba compara también los archivos originales. El ejemplo vacío de *underflow* y el de *overflow* comparten la futura ficha «Overflow y underflow de enteros».

El [árbol](../../src/content/rust/curriculum.ts) fija **27 grupos y 107 destinos** bajo `/apuntes/lenguajes/rust/`. En cada grupo, «Definición» es la primera ficha. El punto 2 tiene 45 fichas previstas, el punto 3 tiene 30 y el punto 4 tiene 28. Los cuatro grupos de ampliación reservan su ruta de «Definición». El catálogo seguirá el orden del árbol.

## Formato de los ejemplos

El [validador de Rust](../../scripts/lib/rust-notes.mjs) usa el formato de la guía editorial y exige dos campos por ejemplo. `Tipo de resultado` acepta `salida`, `error-compilacion`, `error-ejecucion`, `prueba` o `procedimiento`. `Resultado esperado` describe el efecto observable en una línea. Los errores de compilación pueden incluir `Código de error` con un identificador de `rustc` como `E0425`.

Un bloque `rust` por sí solo representa `main.rs`. Los proyectos declaran cada archivo con `**Archivo**` y su ruta relativa entre acentos graves. Cada bloque usa el lenguaje correspondiente. Un bloque `bash` documenta los comandos necesarios para reproducir el proyecto o un procedimiento de terminal. El bloque `Datos compartidos` es opcional. [Guía editorial de AllDoc](../guia-apuntes-herramientas.md)

````markdown
# Rust

## Hola Mundo

**Clave** `hola-mundo`

### Definición

**Clave** `definicion`

**Definición** Un programa ejecutable de Rust comienza en main.
**Búsqueda** primer programa, punto de entrada
**Para recordar** El código dentro de main se ejecuta al iniciar el programa.

#### Confirmar el inicio de una importación

**Tipo de resultado** salida

```rust
fn main() {
    println!("Importación iniciada");
}
```

**Resultado esperado** La consola muestra "Importación iniciada".

## Fuentes

- [Hello, World!](https://doc.rust-lang.org/book/ch01-02-hello-world.html)
````

## Evidencia TDD

Las tres primeras pruebas fallaron con el parser anterior al intentar validar Lenguajes con datos opcionales y claves de ruta. Después, cuatro casos fallaron al validar proyectos, resultados, orden y encabezados incluidos dentro del código. Las 11 pruebas focalizadas pasaron tras las correcciones.

```sh
node --test tests/rust-foundation.test.mjs
```

La comprobación cubre la estructura del material. Los cuerpos editoriales y sus pruebas con `rustc` se incorporan desde el punto 2. El punto 5 comprueba la ejecución en navegador.

El inventario pasó también en un directorio sin `tmp/Rust`. Pasaron las **514 pruebas de código**, los chequeos de tipos y el cotejo de los 25 generadores de apuntes existentes. El build aprobó tras liberar espacio de compilaciones temporales. Su sitemap contiene 5109 rutas canónicas, incluidas las de SQL y R, y reserva la publicación de las fichas de Rust para el punto 2.

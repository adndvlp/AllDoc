# Rust

Rust estable, edición 2024. Los ejemplos de este bloque se pueden reproducir con la biblioteca estándar y el compilador local. Para un archivo suelto, guarda el código como `main.rs`. En los ejemplos de Cargo, respeta las rutas indicadas.

## Hola Mundo

**Clave** `hola-mundo`

### Definición

**Clave** `definicion`

**Definición** Rust es un lenguaje compilado. En un programa ejecutable, `fn main()` define el punto donde empieza el código del programa.
**Búsqueda** Rust, empezar, hola mundo, programa inicial, punto de entrada
**Para recordar** Escribe el código en `main.rs` y compílalo para obtener un ejecutable.

#### Mostrar el estado de un programa

**Tipo de resultado** salida

```rust
fn main() {
    println!("Inventario listo");
}
```

**Resultado esperado** "Inventario listo\n"

### Instalar Rust

**Clave** `instalacion`

**Definición** `rustup` instala y actualiza herramientas de Rust. El canal estable incluye `rustc`, que compila archivos, y `cargo`, que gestiona proyectos.
**Búsqueda** instalar Rust, instalación, rustup, toolchain, stable
**Para recordar** Sigue la instalación de `rustup.rs` en tu sistema y comprueba `rustc` y `cargo` en una terminal nueva.
**Nota** En Windows, la instalación puede pedir las herramientas de compilación de C++ de Visual Studio. En macOS puede pedir las herramientas de línea de comandos de Xcode.

#### Comprobar la instalación

**Tipo de resultado** procedimiento

```bash
rustup toolchain install stable
rustup default stable
rustc --version
cargo --version
```

**Resultado esperado** Aparecen las versiones instaladas de rustc y Cargo.

### rustc y Cargo

**Clave** `rustc-y-cargo`

**Definición** `rustc` puede compilar un archivo suelto. Cargo lee `Cargo.toml` y coordina comandos como `cargo check`, `cargo build` y `cargo run`.
**Búsqueda** Rust, compilar, rustc, cargo, cargo check, cargo build, cargo run
**Para recordar** Para un archivo aislado indica la edición a `rustc`. En Cargo declárala en el manifiesto.
**Nota** `cargo check` comprueba el proyecto sin generar el ejecutable final.

#### Compilar un archivo sin crear un proyecto

**Tipo de resultado** salida

```rust
fn main() {
    let unidades = 8;
    println!("Unidades: {unidades}");
}
```

**Resultado esperado** "Unidades: 8\n"

### Primer programa

**Clave** `primer-programa`

**Definición** Las llaves delimitan el cuerpo de `main`. Dentro puedes invocar `println!` para escribir un texto y terminar la línea.
**Búsqueda** Rust, fn main, primer programa, println, guardar main.rs
**Para recordar** Guarda el archivo en UTF-8 para conservar tildes y otros caracteres.

#### Mostrar el nombre y la cantidad

**Tipo de resultado** salida

```rust
fn main() {
    println!("Artículo: lámpara");
    println!("En almacén: 4");
}
```

**Resultado esperado** "Artículo: lámpara\nEn almacén: 4\n"

### Crear un proyecto con Cargo

**Clave** `proyecto-cargo`

**Definición** `cargo new inventario` crea un proyecto binario con un manifiesto `Cargo.toml` y un punto de entrada en `src/main.rs`.
**Búsqueda** Rust, cargo new, proyecto, Cargo.toml, src/main.rs, manifiesto
**Para recordar** Ejecuta `cargo run` desde la carpeta que contiene `Cargo.toml`.
**Nota** En un proyecto existente, puedes reemplazar el contenido de los dos archivos con los de este ejemplo.

#### Ejecutar un proyecto sin dependencias

**Tipo de resultado** salida

**Archivo** `Cargo.toml`

```toml
[package]
name = "inventario"
version = "0.1.0"
edition = "2024"
```

**Archivo** `src/main.rs`

```rust
fn main() {
    println!("Proyecto de inventario");
}
```

```bash
cargo run --quiet --offline
```

**Resultado esperado** "Proyecto de inventario\n"

## Salida y formato

**Clave** `salida-y-formato`

### Definición

**Clave** `definicion`

**Definición** Las macros de formato combinan texto y valores. `println!` escribe en la salida estándar y `eprintln!` escribe en la salida de diagnóstico.
**Búsqueda** Rust, imprimir, formato, stdout, stderr, println, print, eprintln
**Para recordar** Deja el resultado normal en `stdout` y los avisos en `stderr`.

#### Presentar un total

**Tipo de resultado** salida

```rust
fn main() {
    println!("Total: {} euros", 18 + 7);
}
```

**Resultado esperado** "Total: 25 euros\n"

### println!

**Clave** `println`

**Definición** `println!` escribe una cadena formateada en `stdout` y añade un salto de línea. Con `println!()` puedes imprimir una línea en blanco.
**Búsqueda** Rust, println, salto de línea, imprimir, salida estándar
**Para recordar** Cada llamada a `println!` termina la línea.

#### Separar el encabezado del total

**Tipo de resultado** salida

```rust
fn main() {
    println!("Ventas del día");
    println!();
    println!("Pedidos: 6");
}
```

**Resultado esperado** "Ventas del día\n\nPedidos: 6\n"

### print!

**Clave** `print`

**Definición** `print!` escribe en `stdout` sin añadir un salto de línea. Puedes usarlo para completar una línea en varias llamadas.
**Búsqueda** Rust, print, misma línea, sin salto, flush
**Para recordar** Si pides datos antes de terminar la línea, vacía el búfer con `std::io::Write::flush` para mostrar el mensaje antes de esperar la entrada.

#### Escribir una etiqueta y su valor en la misma línea

**Tipo de resultado** salida

```rust
fn main() {
    print!("Pedido ");
    println!("#{}", 73);
}
```

**Resultado esperado** "Pedido #73\n"

### Interpolación y argumentos posicionales

**Clave** `interpolacion`

**Definición** En una cadena de formato, `{nombre}` captura una variable del ámbito. Los marcadores numerados como `{0}` apuntan a argumentos por su posición, desde cero.
**Búsqueda** Rust, interpolación, argumentos posicionales, marcadores, llaves, placeholders
**Para recordar** Usa `{{` y `}}` para imprimir llaves literales.

#### Reordenar un par de valores

**Tipo de resultado** salida

```rust
fn main() {
    let ciudad = "Puebla";
    println!("{ciudad}: {1} de {0} pedidos", 12, 9);
}
```

**Resultado esperado** "Puebla: 9 de 12 pedidos\n"

### Precisión y formato de depuración

**Clave** `formato`

**Definición** `{valor:.2}` fija dos decimales al mostrar un flotante. `{:?}` usa el formato `Debug`, útil para inspeccionar colecciones y otros valores.
**Búsqueda** Rust, decimales, precisión, formato, depuración, Debug, Display
**Para recordar** La precisión cambia la presentación. El valor de la variable se conserva.

#### Mostrar el promedio y revisar las muestras

**Tipo de resultado** salida

```rust
fn main() {
    let promedio = 7.125;
    let muestras = [6, 8, 7];
    println!("{promedio:.2}");
    println!("{muestras:?}");
}
```

**Resultado esperado** "7.12\n[6, 8, 7]\n"

### Salida de diagnóstico con eprintln!

**Clave** `stderr`

**Definición** `eprintln!` escribe un mensaje con salto de línea en `stderr`. El estado de salida del proceso permanece igual.
**Búsqueda** Rust, eprintln, stderr, diagnóstico, avisos, error estándar
**Para recordar** El canal y el código de salida son independientes.

#### Avisar que faltan datos opcionales

**Tipo de resultado** salida
**Canal** stderr

```rust
fn main() {
    eprintln!("Aviso: el pedido no tiene teléfono");
}
```

**Resultado esperado** "Aviso: el pedido no tiene teléfono\n"

## Comentarios

**Clave** `comentarios`

### Definición

**Clave** `definicion`

**Definición** Los comentarios explican decisiones del código. Rust también admite comentarios de documentación que `rustdoc` presenta junto a los elementos descritos.
**Búsqueda** Rust, comentario, comentarios, documentar, notas, rustdoc
**Para recordar** Explica el motivo de una decisión que el código por sí solo no cuenta.

#### Documentar de dónde sale una cantidad

**Tipo de resultado** salida

```rust
fn main() {
    // El conteo incluye las reservas del día anterior.
    let reservas = 3;
    println!("Reservas: {reservas}");
}
```

**Resultado esperado** "Reservas: 3\n"

### Comentarios de línea y bloque

**Clave** `linea-y-bloque`

**Definición** `//` comenta hasta el fin de la línea. `/* ... */` abarca un bloque y admite comentarios de bloque anidados.
**Búsqueda** Rust, comentario de línea, comentario de bloque, comentarios anidados
**Para recordar** Cierra cada bloque `/*` con su propio `*/`.

#### Anotar una regla con un bloque anidado

**Tipo de resultado** salida

```rust
fn main() {
    /*
       Se descuentan los pedidos cancelados.
       /* La regla también aplica a pedidos de prueba. */
    */
    println!("{}", 14 - 2); // Pedidos activos
}
```

**Resultado esperado** "12\n"

### Comentarios de documentación

**Clave** `documentacion`

**Definición** `///` documenta el elemento que sigue. `//!` documenta el módulo o crate que contiene el comentario.
**Búsqueda** Rust, comentarios de documentación, rustdoc, cargo doc, documentación interna
**Para recordar** Usa `cargo doc --open` para consultar la documentación de un proyecto Cargo.

#### Explicar qué calcula una función

**Tipo de resultado** salida

```rust
//! Operaciones con cantidades de inventario.

/// Suma las unidades de dos cajas.
fn sumar_cajas(a: u32, b: u32) -> u32 {
    a + b
}

fn main() {
    println!("{}", sumar_cajas(4, 7));
}
```

**Resultado esperado** "11\n"

## Variables

**Clave** `variables`

### Definición

**Clave** `definicion`

**Definición** Un binding vincula un nombre con un valor. `let` crea un binding local y `mut` permite cambiarlo. Su ámbito determina dónde puedes usar el nombre.
**Búsqueda** Rust, variables, binding, let, mutabilidad, alcance
**Para recordar** Empieza con `let` y usa `mut` cuando necesites cambiar el valor del mismo binding.

#### Nombrar un valor antes de usarlo

**Tipo de resultado** salida

```rust
fn main() {
    let pedidos = 6;
    println!("Pendientes: {pedidos}");
}
```

**Resultado esperado** "Pendientes: 6\n"

### let

**Clave** `let`

**Definición** `let` declara un binding local e inmutable por defecto. Puedes inicializarlo en la declaración o asignarle el valor una vez antes de leerlo.
**Búsqueda** Rust, let, declarar variable, inicialización, asignar, inmutable
**Para recordar** El compilador comprueba que el binding esté inicializado en todos los caminos que llegan a una lectura.

#### Declarar con inferencia y con anotación

**Tipo de resultado** salida

```rust
fn main() {
    let unidades = 12;
    let precio: i32 = 5;
    let total;
    total = unidades * precio;
    println!("{total}");
}
```

**Resultado esperado** "60\n"

### mut

**Clave** `mut`

**Definición** `let mut` permite reasignar un binding local. Las asignaciones posteriores deben respetar su tipo.
**Búsqueda** Rust, mut, mutable, reasignar, incrementar, actualización
**Para recordar** Usa `+=` para sumar una cantidad al valor actual.

#### Reponer unidades en almacén

**Tipo de resultado** salida

```rust
fn main() {
    let mut stock = 5;
    stock += 3;
    println!("{stock}");
}
```

**Resultado esperado** "8\n"

### const

**Clave** `const`

**Definición** Una constante declarada con `const` requiere un tipo explícito y una expresión que pueda evaluarse al compilar. Puede declararse dentro de una función o en el módulo.
**Búsqueda** Rust, const, constante, compilación, tipo explícito
**Para recordar** Usa mayúsculas con guiones bajos por convención, como `UNIDADES_POR_CAJA`.

#### Calcular la capacidad de dos cajas

**Tipo de resultado** salida

```rust
const UNIDADES_POR_CAJA: u32 = 2 * 6;

fn main() {
    let cajas = 2;
    println!("{}", cajas * UNIDADES_POR_CAJA);
}
```

**Resultado esperado** "24\n"

### Shadowing

**Clave** `shadowing`

**Definición** Una nueva declaración `let` puede reutilizar un nombre y ocultar el binding anterior en ese ámbito. El nuevo binding puede tener otro tipo.
**Búsqueda** Rust, shadowing, sombreado, ocultar variable, redeclarar, cambiar tipo
**Para recordar** Repite `let` para crear otro binding con el mismo nombre.

#### Conservar el nombre al cambiar de representación

**Tipo de resultado** salida

```rust
fn main() {
    let codigo = 72;
    let codigo = format!("P-{codigo}");
    println!("{codigo}");
}
```

**Resultado esperado** "P-72\n"

### Ámbito de bloque

**Clave** `ambito-de-bloque`

**Definición** Un nombre declarado dentro de `{ }` deja de estar disponible al salir del bloque. Rust marca las referencias a ese nombre fuera del ámbito.
**Búsqueda** Rust, ámbito, alcance, scope, bloque, E0425, cannot find value, secreto
**Para recordar** Declara el binding en el ámbito que lo necesita o devuelve un valor desde el bloque.

#### Referir un nombre después de que terminó su ámbito

**Tipo de resultado** error-compilacion
**Código de error** `E0425`

```rust
fn main() {
    {
        let secreto = 37;
        println!("{secreto}");
    }
    println!("{secreto}");
}
```

**Resultado esperado** E0425. El compilador señala el segundo uso de `secreto` porque el binding solo existe dentro del bloque.

#### Devolver el valor del bloque

**Tipo de resultado** salida

```rust
fn main() {
    let codigo = {
        let secreto = 37;
        secreto + 1
    };
    println!("{codigo}");
}
```

**Resultado esperado** "38\n"

## Tipos

**Clave** `tipos`

### Definición

**Clave** `definicion`

**Definición** El compilador determina el tipo de cada valor. Los escalares incluyen enteros, flotantes, booleanos y caracteres. Las tuplas y los arrays reúnen varios valores.
**Búsqueda** Rust, tipos de datos, escalares, compuestos, tipos estáticos
**Para recordar** El tipo define qué valores y operaciones están disponibles.

#### Combinar valores de varios tipos

**Tipo de resultado** salida

```rust
fn main() {
    let articulo: (char, u8, bool) = ('A', 5, true);
    println!("{}: {} unidades, activo={}", articulo.0, articulo.1, articulo.2);
}
```

**Resultado esperado** "A: 5 unidades, activo=true\n"

### Inferencia y anotaciones

**Clave** `inferencia`

**Definición** Una anotación `: Tipo` fija el tipo del binding. Sin anotación, Rust usa el valor inicial y sus usos para inferirlo.
**Búsqueda** Rust, inferencia, inferir, anotación, tipo explícito, sufijo
**Para recordar** Usa la anotación o un sufijo en el literal cuando quieras fijar el tamaño o el signo.

#### Inferir un entero a partir de otra variable

**Tipo de resultado** salida

```rust
fn main() {
    let stock: u16 = 150;
    let reserva = 25;
    let disponible: u16 = stock - reserva;
    println!("{disponible}");
}
```

**Resultado esperado** "125\n"

### Enteros

**Clave** `enteros`

**Definición** Los tipos `i8` a `i128` tienen signo. Los tipos `u8` a `u128` representan enteros no negativos. `isize` y `usize` tienen el tamaño de un puntero en el destino.
**Búsqueda** Rust, enteros, signed, unsigned, i32, u8, u16, usize, isize, mínimo, máximo
**Para recordar** Usa `usize` para tamaños e índices de arrays y consulta `MIN` y `MAX` para ver los límites.

#### Consultar los límites de tipos de ocho bits

**Tipo de resultado** salida

```rust
fn main() {
    println!("i8: {} a {}", i8::MIN, i8::MAX);
    println!("u8: {} a {}", u8::MIN, u8::MAX);
}
```

**Resultado esperado** "i8: -128 a 127\nu8: 0 a 255\n"

### Overflow y underflow de enteros

**Clave** `limites-de-enteros`

**Definición** Sumar por encima de `MAX` o restar por debajo de `MIN` desborda el tipo. Los operadores aritméticos pueden provocar un panic en tiempo de ejecución si está activa la comprobación de desbordamiento.
**Búsqueda** Rust, overflow, underflow, desbordamiento, límite, checked_add, checked_sub, wrapping, saturating
**Para recordar** Usa `checked_*` para detectar límites, `wrapping_*` para dar la vuelta y `saturating_*` para conservar el extremo.
**Nota** Las comprobaciones de los operadores comunes están activas por defecto en el perfil `dev` de Cargo. Si el comportamiento importa, decláralo en la operación o fija `-C overflow-checks=yes` al compilar.

#### Elegir el comportamiento al superar un límite

**Tipo de resultado** salida

```rust
fn main() {
    println!("{:?}", u8::MAX.checked_add(1));
    println!("{:?}", u8::MIN.checked_sub(1));
    println!("{}", u8::MIN.wrapping_sub(1));
    println!("{}", u8::MIN.saturating_sub(1));
}
```

`None` indica que no hay un resultado representable. `wrapping_sub` pasa de cero a 255 y `saturating_sub` conserva cero.

**Resultado esperado** "None\nNone\n255\n0\n"

#### Observar la resta con comprobación activa

**Tipo de resultado** error-ejecucion

**Archivo** `main.rs`

```rust
fn main() {
    let stock = std::hint::black_box(0_u8);
    println!("{}", stock - 1);
}
```

```bash
rustc --edition=2024 -C overflow-checks=yes main.rs -o ejemplo
./ejemplo
```

`black_box` conserva el cálculo como operación de ejecución para este ejemplo. El mensaje de `stderr` incluye el motivo del panic, además de la ubicación que reporte el compilador.

**Resultado esperado** "attempt to subtract with overflow"

### Punto flotante

**Clave** `flotantes`

**Definición** `f32` y `f64` representan números en punto flotante binario. `f64` es el tipo predeterminado cuando el contexto no requiere otro.
**Búsqueda** Rust, f32, f64, float, flotante, decimal, precisión
**Para recordar** Para importes que deben conservar centavos exactos, una opción es trabajar con centavos enteros.

#### Calcular una media con fracción

**Tipo de resultado** salida

```rust
fn main() {
    let total: f64 = 11.0;
    let media = total / 4.0;
    println!("{media:.2}");
}
```

**Resultado esperado** "2.75\n"

### Booleanos

**Clave** `booleanos`

**Definición** `bool` admite `true` y `false`. Las comparaciones producen booleanos que se pueden combinar con operadores lógicos.
**Búsqueda** Rust, bool, booleano, true, false, condición
**Para recordar** La condición de un `if` requiere un booleano explícito.

#### Comprobar disponibilidad

**Tipo de resultado** salida

```rust
fn main() {
    let unidades = 0;
    let disponible: bool = unidades > 0;
    println!("{disponible}");
}
```

**Resultado esperado** "false\n"

### char y Unicode

**Clave** `char`

**Definición** Un `char` contiene un valor escalar Unicode y se escribe con comillas simples. Un carácter visible puede estar formado por varios valores escalares.
**Búsqueda** Rust, char, carácter, Unicode, UTF-8, comillas simples
**Para recordar** Usa comillas dobles para una cadena y simples para un `char`.

#### Comparar un carácter con su longitud en UTF-8

**Tipo de resultado** salida

```rust
fn main() {
    let letra: char = 'ñ';
    println!("{letra}: {} bytes en UTF-8", letra.len_utf8());
}
```

**Resultado esperado** "ñ: 2 bytes en UTF-8\n"

### Tuplas y unidad

**Clave** `tuplas`

**Definición** Una tupla agrupa un número fijo de valores que pueden tener tipos distintos. `()` es el tipo unidad y su único valor.
**Búsqueda** Rust, tupla, tuple, unidad, unit, desestructurar
**Para recordar** Accede con `.0`, `.1` o desestructura la tupla con `let (a, b) = par`.

#### Leer una etiqueta y su cantidad

**Tipo de resultado** salida

```rust
fn main() {
    let articulo: (&str, u32) = ("taza", 9);
    let (nombre, cantidad) = articulo;
    let unidad: () = ();
    println!("{nombre}: {cantidad}, unidad={unidad:?}");
}
```

**Resultado esperado** "taza: 9, unidad=()\n"

### Arrays

**Clave** `arrays`

**Definición** Un array contiene una cantidad fija de valores del mismo tipo. Su tipo `[T; N]` indica el tipo de elemento y la longitud.
**Búsqueda** Rust, array, arreglo, longitud fija, índice, inicializar, len
**Para recordar** Los índices empiezan en cero. `[valor; N]` repite un valor al construir el array.

#### Reservar tres lugares y asignar el primero

**Tipo de resultado** salida

```rust
fn main() {
    let mut espacios: [u8; 3] = [0; 3];
    espacios[0] = 12;
    println!("{espacios:?}, longitud {}", espacios.len());
}
```

**Resultado esperado** "[12, 0, 0], longitud 3\n"

### Conversiones con as

**Clave** `conversion-con-as`

**Definición** `as` aplica una conversión explícita de tipos permitida por Rust. Al convertir a un entero más estrecho se conservan solo los bits bajos. Un flotante finito en rango pierde su fracción al convertirlo a entero.
**Búsqueda** Rust, as, cast, conversión explícita, truncar, pérdida de precisión, from
**Para recordar** Si necesitas rechazar valores que no caben, usa una conversión comprobada como `TryFrom` cuando el tipo la ofrezca.

#### Comparar una ampliación con dos conversiones que pierden información

**Tipo de resultado** salida

```rust
fn main() {
    println!("{}", u16::from(240_u8));
    println!("{}", 260_u16 as u8);
    println!("{}", -3.75_f64 as i32);
}
```

**Resultado esperado** "240\n4\n-3\n"

## Expresiones y operadores

**Clave** `expresiones-y-operadores`

### Definición

**Clave** `definicion`

**Definición** Una expresión se evalúa a un valor. Los operadores combinan operandos para calcular un resultado, comparar valores o comprobar condiciones.
**Búsqueda** Rust, expresiones, operadores, valor, evaluación, precedencia
**Para recordar** Usa paréntesis cuando quieras dejar explícito el orden de las operaciones.

#### Agrupar el cálculo de dos cajas

**Tipo de resultado** salida

```rust
fn main() {
    let total = (4 + 3) * 2;
    println!("{total}");
}
```

**Resultado esperado** "14\n"

### Sentencias y expresiones

**Clave** `sentencias-y-expresiones`

**Definición** `let` es una sentencia que declara un binding. Su inicializador es una expresión. Una expresión seguida de `;` se usa como sentencia y se descarta su valor.
**Búsqueda** Rust, sentencia, statement, expresión, punto y coma, valor, unidad
**Para recordar** Un bloque sin expresión final produce `()`.

#### Comparar el mismo bloque con y sin punto y coma

**Tipo de resultado** salida

```rust
fn main() {
    let valor = { doble(5) };
    let unidad = { doble(5); };
    println!("{valor}, {unidad:?}");
}

fn doble(base: i32) -> i32 {
    base * 2
}
```

**Resultado esperado** "10, ()\n"

### Bloques y expresión final

**Clave** `bloques`

**Definición** Un bloque reúne sentencias y puede terminar en una expresión cuyo valor se devuelve al contexto que lo contiene.
**Búsqueda** Rust, bloque, expresión final, valor de bloque, llaves
**Para recordar** Deja la expresión final sin `;` cuando el bloque deba producir su valor.

#### Calcular un subtotal con un dato temporal

**Tipo de resultado** salida

```rust
fn main() {
    let subtotal = {
        let precio = 15;
        precio * 3
    };
    println!("{subtotal}");
}
```

**Resultado esperado** "45\n"

### Operaciones y división

**Clave** `aritmetica`

**Definición** `+`, `-`, `*`, `/` y `%` realizan las operaciones aritméticas básicas. La división de enteros trunca el cociente hacia cero y `%` devuelve el resto.
**Búsqueda** Rust, división entera, dividir, cociente, resto, módulo, residuo, aritmética
**Para recordar** Para conservar una fracción, usa operandos de punto flotante.

#### Calcular cuántas cajas se llenan y cuántas unidades sobran

**Tipo de resultado** salida

```rust
fn main() {
    let unidades = 17;
    let capacidad = 5;
    println!("Cajas: {}, sobran: {}", unidades / capacidad, unidades % capacidad);
    println!("Promedio: {:.1}", f64::from(unidades) / f64::from(capacidad));
}
```

**Resultado esperado** "Cajas: 3, sobran: 2\nPromedio: 3.4\n"

### Comparación y lógica

**Clave** `comparacion-y-logica`

**Definición** `==`, `!=`, `<`, `<=`, `>` y `>=` comparan valores. `&&` y `||` omiten el operando derecho cuando el izquierdo ya determina el resultado. `!` niega un booleano.
**Búsqueda** Rust, comparación, lógica, corto circuito, operadores booleanos, &&, ||
**Para recordar** Coloca primero una validación que debe cumplirse antes del segundo cálculo.

#### Evitar dividir entre cero con corto circuito

**Tipo de resultado** salida

```rust
fn main() {
    let cajas = 0;
    let unidades = 12;
    let distribuir = cajas != 0 && unidades / cajas >= 2;
    println!("{distribuir}");
}
```

**Resultado esperado** "false\n"

## Control de flujo

**Clave** `control-de-flujo`

### Definición

**Clave** `definicion`

**Definición** El control de flujo decide qué código corre y cuántas veces. `if` elige una rama y los bucles repiten un bloque.
**Búsqueda** Rust, flujo, condicional, repetir, bucle, ciclo, iterar
**Para recordar** Usa `if` para elegir, `for` para recorrer valores, `while` para repetir bajo una condición y `loop` para salir con `break`.

#### Contar los pedidos que necesitan reposición

**Tipo de resultado** salida

```rust
fn main() {
    let mut faltantes = 0;
    for stock in [2, 0, 4, 1] {
        if stock < 2 {
            faltantes += 1;
        }
    }
    println!("Reponer: {faltantes}");
}
```

**Resultado esperado** "Reponer: 2\n"

### if y else

**Clave** `if-y-else`

**Definición** `if` ejecuta una rama según una condición booleana. Si se usa su valor, las ramas deben producir tipos compatibles.
**Búsqueda** Rust, if, else, else if, condición, ramas, expresión condicional
**Para recordar** Asigna el resultado de toda la expresión `if … else` cuando quieras compartir un solo binding.

#### Elegir una etiqueta con tres ramas

**Tipo de resultado** salida

```rust
fn main() {
    let stock = 1;
    let estado = if stock == 0 {
        "agotado"
    } else if stock < 3 {
        "últimas unidades"
    } else {
        "disponible"
    };
    println!("{estado}");
}
```

**Resultado esperado** "últimas unidades\n"

### Rangos

**Clave** `rangos`

**Definición** `inicio..fin` excluye el extremo superior. `inicio..=fin` lo incluye. Ambos pueden recorrerse con `for` cuando sus valores admiten iteración.
**Búsqueda** Rust, rangos, range, inclusivo, exclusivo, extremos
**Para recordar** `0..n` tiene `n` posiciones si `n` es un entero no negativo.

#### Cambiar el límite de un recorrido

**Tipo de resultado** salida

```rust
fn main() {
    println!("Exclusivo: {}", (1..4).count());
    println!("Inclusivo: {}", (1..=4).count());
}
```

**Resultado esperado** "Exclusivo: 3\nInclusivo: 4\n"

### loop

**Clave** `loop`

**Definición** `loop` repite el cuerpo sin comprobar una condición al inicio. `break valor` permite terminar el bucle y devolver un resultado.
**Búsqueda** Rust, loop, bucle, ciclo, break con valor, repetir
**Para recordar** Asegúrate de que la condición de salida pueda alcanzarse.

#### Buscar el primer múltiplo de cuatro después de diez

**Tipo de resultado** salida

```rust
fn main() {
    let mut candidato = 10;
    let multiplo = loop {
        candidato += 1;
        if candidato % 4 == 0 {
            break candidato;
        }
    };
    println!("{multiplo}");
}
```

**Resultado esperado** "12\n"

### while

**Clave** `while`

**Definición** `while` evalúa la condición antes de cada vuelta. Si al principio vale `false`, el cuerpo se omite.
**Búsqueda** Rust, while, mientras, condición, bucle condicionado
**Para recordar** Actualiza dentro del bucle el estado que permite que la condición deje de cumplirse.

#### Agotar un saldo en pasos de tres

**Tipo de resultado** salida

```rust
fn main() {
    let mut saldo = 8;
    while saldo >= 3 {
        saldo -= 3;
    }
    println!("Saldo: {saldo}");
}
```

**Resultado esperado** "Saldo: 2\n"

### for

**Clave** `for`

**Definición** `for elemento in valores` ejecuta el cuerpo una vez por cada elemento que entrega el iterador.
**Búsqueda** Rust, for, recorrer, array, iterable, iterar, elemento
**Para recordar** Recorre los valores directamente cuando el índice no interviene en el cálculo.

#### Sumar cantidades de tres pedidos

**Tipo de resultado** salida

```rust
fn main() {
    let mut total = 0;
    for cantidad in [3, 1, 6] {
        total += cantidad;
    }
    println!("{total}");
}
```

**Resultado esperado** "10\n"

### break y continue

**Clave** `break-y-continue`

**Definición** `break` termina el bucle actual. `continue` pasa a la siguiente vuelta y deja sin ejecutar el resto de la actual.
**Búsqueda** Rust, break, continue, salir, saltar, for, interrumpir
**Para recordar** Al anidar bucles, una etiqueta permite elegir a cuál se dirige la instrucción.

#### Saltar ceros y detenerse en la primera marca negativa

**Tipo de resultado** salida

```rust
fn main() {
    let mut total = 0;
    for cantidad in [4, 0, 3, -1, 10] {
        if cantidad == 0 {
            continue;
        }
        if cantidad < 0 {
            break;
        }
        total += cantidad;
    }
    println!("{total}");
}
```

**Resultado esperado** "7\n"

## Funciones

**Clave** `funciones`

### Definición

**Clave** `definicion`

**Definición** `fn` define código que puedes llamar por su nombre. La firma indica los tipos de los parámetros y, si devuelve un valor distinto de `()`, el tipo de retorno.
**Búsqueda** Rust, funciones, fn, firma, llamada, parámetros, retorno
**Para recordar** En un mismo módulo puedes llamar una función declarada después de su primer uso.

#### Llamar una función desde main

**Tipo de resultado** salida

```rust
fn main() {
    imprimir_estado();
}

fn imprimir_estado() {
    println!("Pedidos revisados");
}
```

**Resultado esperado** "Pedidos revisados\n"

### Parámetros

**Clave** `parametros`

**Definición** Los parámetros se escriben `nombre: Tipo` en la firma. Los argumentos son los valores que se pasan al llamar la función.
**Búsqueda** Rust, parámetros, argumentos, tipos, firma, función
**Para recordar** Respeta el orden y los tipos que indica la firma al invocar la función.

#### Calcular el importe con dos parámetros

**Tipo de resultado** salida

```rust
fn importe(unidades: u32, precio: u32) -> u32 {
    unidades * precio
}

fn main() {
    println!("{}", importe(4, 12));
}
```

**Resultado esperado** "48\n"

### Expresión final y return

**Clave** `retorno`

**Definición** `-> Tipo` declara qué devuelve una función. La expresión final entrega el resultado y `return valor;` permite terminar antes.
**Búsqueda** Rust, retorno, return, devolver, expresión final, punto y coma
**Para recordar** Usa `return` para una salida temprana. La expresión que cierra el cuerpo va sin `;` si de ella sale el valor.

#### Dar un costo especial a pedidos grandes

**Tipo de resultado** salida

```rust
fn envio(unidades: u32) -> u32 {
    if unidades >= 5 {
        return 0;
    }
    20
}

fn main() {
    println!("Cuatro: {}, cinco: {}", envio(4), envio(5));
}
```

**Resultado esperado** "Cuatro: 20, cinco: 0\n"

## Ownership

**Clave** `ownership`

### Definición

**Clave** `definicion`

**Definición** Ownership es el conjunto de reglas que determina quién posee un valor y cuándo se destruye. Un valor puede cambiar de dueño al asignarlo, pasarlo a una función o devolverlo.
**Búsqueda** Rust, ownership, propiedad, dueño, poseer, transferir, memoria
**Para recordar** Una función puede recibir un valor por propiedad y devolverlo si el llamador lo necesita después.

#### Transferir la propiedad de una etiqueta a una función y recuperarla

**Tipo de resultado** salida

```rust
fn marcar(mut etiqueta: String) -> String {
    etiqueta.push_str("-revisada");
    etiqueta
}

fn main() {
    let etiqueta = String::from("caja-4");
    let revisada = marcar(etiqueta);
    println!("{revisada}");
}
```

**Resultado esperado** "caja-4-revisada\n"

### Move

**Clave** `move`

**Definición** Al asignar o pasar por valor un `String` se transfiere su propiedad. Una vez movido, el binding anterior queda inutilizable hasta que se inicialice de nuevo.
**Búsqueda** Rust, move, mover, valor movido, transferir propiedad, use after move, E0382
**Para recordar** Usa el nuevo dueño tras un move. Si solo necesitas leer el valor en otra función, pasa una referencia.

#### Leer la etiqueta que ya pasó a otro binding

**Tipo de resultado** error-compilacion
**Código de error** `E0382`

```rust
fn main() {
    let etiqueta = String::from("lote-82");
    let guardada = etiqueta;
    println!("{guardada}");
    println!("{etiqueta}");
}
```

**Resultado esperado** E0382. El compilador señala el uso de `etiqueta` después del move a `guardada`.

#### Usar la etiqueta desde su nuevo dueño

**Tipo de resultado** salida

```rust
fn main() {
    let etiqueta = String::from("lote-82");
    let guardada = etiqueta;
    println!("Archivada: {guardada}");
}
```

**Resultado esperado** "Archivada: lote-82\n"

### Copy y Clone

**Clave** `copy-y-clone`

**Definición** Un tipo que implementa `Copy`, como `u32`, se copia al asignarlo por valor. `clone()` solicita una duplicación explícita y su costo depende del tipo.
**Búsqueda** Rust, Copy, Clone, copiar, clonar, duplicar, String
**Para recordar** Clonar un `String` crea otro texto con su propia memoria. Consulta el comportamiento de `clone()` para otros tipos.

#### Copiar una cantidad y clonar un nombre editable

**Tipo de resultado** salida

```rust
fn main() {
    let original = 12_u32;
    let mut cantidad = original;
    cantidad += 3;

    let nombre = String::from("caja");
    let mut copia = nombre.clone();
    copia.push_str("-reserva");

    println!("{original} | {cantidad}");
    println!("{nombre} | {copia}");
}
```

**Resultado esperado** "12 | 15\ncaja | caja-reserva\n"

### Ámbito y destrucción

**Clave** `ambito-y-destruccion`

**Definición** Al salir de su ámbito, un binding que todavía posee un valor lo destruye. Si antes lo movió, la destrucción corresponde al nuevo dueño.
**Búsqueda** Rust, drop, destruir, destructor, fin de ámbito, RAII, liberar recursos
**Para recordar** `drop(valor)` consume un valor y permite adelantar su destrucción.

#### Observar cuándo se cierra un registro temporal

**Tipo de resultado** salida

```rust
struct Registro(&'static str);

impl Drop for Registro {
    fn drop(&mut self) {
        println!("Cierre: {}", self.0);
    }
}

fn main() {
    {
        let _registro = Registro("conteo");
        println!("Conteo en curso");
    }
    println!("Conteo terminado");
}
```

`Drop` permite observar la destrucción. `_registro` sigue siendo un binding y conserva el valor hasta que termina su ámbito.

**Resultado esperado** "Conteo en curso\nCierre: conteo\nConteo terminado\n"

## Referencias y préstamos

**Clave** `referencias-y-prestamos`

### Definición

**Clave** `definicion`

**Definición** Una referencia permite usar un valor que sigue perteneciendo a otro binding. `&T` presta acceso compartido y `&mut T` presta acceso exclusivo que puede modificarlo.
**Búsqueda** Rust, borrowing, préstamos, referencias, ampersand, &, &mut, compartir
**Para recordar** Decide si la función necesita leer, modificar o tomar la propiedad y elige el parámetro correspondiente.

#### Consultar una cantidad sin consumir el registro

**Tipo de resultado** salida

```rust
struct Pedido {
    cajas: u32,
}

fn cajas(pedido: &Pedido) -> u32 {
    pedido.cajas
}

fn main() {
    let pedido = Pedido { cajas: 3 };
    println!("Consulta: {}", cajas(&pedido));
    println!("Registro: {}", pedido.cajas);
}
```

**Resultado esperado** "Consulta: 3\nRegistro: 3\n"

### Referencias compartidas

**Clave** `referencias-compartidas`

**Definición** Varias referencias `&T` pueden leer el mismo valor al mismo tiempo. Cada referencia debe apuntar a un valor que siga siendo válido durante su uso.
**Búsqueda** Rust, &T, referencia compartida, préstamo inmutable, lectura, borrow
**Para recordar** Usa un préstamo compartido cuando el llamador deba conservar la propiedad y la función solo lea el dato.

#### Consultar dos veces el mismo código

**Tipo de resultado** salida

```rust
fn empieza_por_lote(codigo: &str) -> bool {
    codigo.starts_with("L-")
}

fn main() {
    let codigo = String::from("L-52");
    let almacen = &codigo;
    let inventario = &codigo;
    println!("Lote válido: {}", empieza_por_lote(almacen));
    println!("Código: {inventario}");
}
```

**Resultado esperado** "Lote válido: true\nCódigo: L-52\n"

### Referencias mutables

**Clave** `referencias-mutables`

**Definición** Una referencia `&mut T` permite modificar un valor prestado. Mientras el préstamo exclusivo esté activo, otras referencias al mismo valor entran en conflicto.
**Búsqueda** Rust, &mut, referencia mutable, préstamo exclusivo, modificar, desreferenciar
**Para recordar** Crea la referencia con `&mut valor` y usa `*referencia` cuando necesites asignar directamente al valor referido.

#### Reponer unidades mediante un préstamo mutable

**Tipo de resultado** salida

```rust
fn reponer(stock: &mut u32, unidades: u32) {
    *stock += unidades;
}

fn main() {
    let mut stock = 4;
    reponer(&mut stock, 6);
    println!("Stock: {stock}");
}
```

**Resultado esperado** "Stock: 10\n"

### Conflictos de préstamos

**Clave** `conflictos`

**Definición** Dos préstamos que se superponen sobre el mismo valor entran en conflicto si uno necesita acceso exclusivo. En estos ejemplos el préstamo dura hasta el último uso de la referencia.
**Búsqueda** Rust, borrow checker, conflicto, dos referencias mutables, préstamo simultáneo, E0499, E0502
**Para recordar** Separa los usos para que el primer préstamo termine antes de crear el siguiente.

#### Pedir dos préstamos mutables a la vez

**Tipo de resultado** error-compilacion
**Código de error** `E0499`

```rust
fn main() {
    let mut stock = 4;
    let primero = &mut stock;
    let segundo = &mut stock;
    *primero += 2;
    *segundo += 3;
}
```

**Resultado esperado** E0499. El segundo préstamo se crea antes del último uso de `primero`.

#### Terminar cada préstamo antes del siguiente

**Tipo de resultado** salida

```rust
fn main() {
    let mut stock = 4;
    let primero = &mut stock;
    *primero += 2;

    let segundo = &mut stock;
    *segundo += 3;
    println!("{stock}");
}
```

El último uso de `primero` ocurre antes de crear `segundo`, aunque los dos bindings estén en el mismo bloque.

**Resultado esperado** "9\n"

#### Intentar escribir mientras sigue pendiente una lectura

**Tipo de resultado** error-compilacion
**Código de error** `E0502`

```rust
fn main() {
    let mut stock = 4;
    let lectura = &stock;
    let ajuste = &mut stock;
    *ajuste += 2;
    println!("{lectura}");
}
```

**Resultado esperado** E0502. El acceso mutable se solicita antes del último uso de `lectura`.

#### Completar la lectura antes de ajustar el valor

**Tipo de resultado** salida

```rust
fn main() {
    let mut stock = 4;
    let lectura = &stock;
    println!("Antes: {lectura}");

    let ajuste = &mut stock;
    *ajuste += 2;
    println!("Después: {stock}");
}
```

**Resultado esperado** "Antes: 4\nDespués: 6\n"

## Slices y texto

**Clave** `slices-y-texto`

### Definición

**Clave** `definicion`

**Definición** Un slice presta una secuencia contigua de datos. `&[T]` sirve para una secuencia de elementos y `&str` sirve para texto UTF-8.
**Búsqueda** Rust, slice, vista, segmento, subcadena, colección, &str
**Para recordar** Pasa un slice cuando la función solo necesite recorrer los datos o una parte de ellos.

#### Leer dos mediciones de una secuencia

**Tipo de resultado** salida

```rust
fn total(valores: &[u32]) -> u32 {
    let mut suma = 0;
    for &valor in valores {
        suma += valor;
    }
    suma
}

fn main() {
    let mediciones = [4, 8, 11, 6];
    println!("{}", total(&mediciones[1..3]));
}
```

**Resultado esperado** "19\n"

### Slices de colecciones

**Clave** `slices`

**Definición** `&datos[inicio..fin]` presta un tramo de un array o vector. `&mut [T]` deja modificar los elementos del tramo.
**Búsqueda** Rust, &[T], &mut [T], slice, rebanada, rango, préstamo parcial
**Para recordar** El rango `inicio..fin` excluye `fin`. Usa `get` para consultar un tramo que podría quedar fuera de límites.

#### Ajustar solo las dos cantidades centrales

**Tipo de resultado** salida

```rust
fn descontar(valores: &mut [u32]) {
    for valor in valores {
        *valor -= 1;
    }
}

fn main() {
    let mut cajas = [8, 5, 7, 9];
    descontar(&mut cajas[1..3]);
    println!("{cajas:?}");
}
```

El slice mutable toma prestados los índices uno y dos. El array sigue perteneciendo a `cajas`.

**Resultado esperado** "[8, 4, 6, 9]\n"

### String y &str

**Clave** `string-y-str`

**Definición** `String` posee texto UTF-8 y puede cambiar de tamaño. `&str` presta texto de un literal, un `String` u otra porción válida de texto.
**Búsqueda** Rust, String, &str, cadena, texto prestado, string slice, push_str
**Para recordar** Usa `&str` en parámetros de lectura para aceptar tanto literales como texto de un `String`.

#### Formatear un literal y una etiqueta construida

**Tipo de resultado** salida

```rust
fn mostrar(etiqueta: &str) {
    println!("Etiqueta: {etiqueta}");
}

fn main() {
    let mut temporal = String::from("serie");
    temporal.push_str("-18");
    mostrar("manual");
    mostrar(&temporal);
}
```

**Resultado esperado** "Etiqueta: manual\nEtiqueta: serie-18\n"

### UTF-8 y límites de los slices

**Clave** `utf-8`

**Definición** Los rangos de `str` usan posiciones en bytes. Un rango válido queda dentro del texto y empieza y termina entre valores escalares Unicode.
**Búsqueda** Rust, UTF-8, bytes, caracteres, char_indices, límite de caracteres, is_char_boundary, get
**Para recordar** Usa `get` cuando el rango pueda ser inválido. Para recorrer valores escalares usa `chars` y para saber sus posiciones en bytes usa `char_indices`.
**Nota** Un carácter visible puede estar compuesto por varios valores escalares. `chars().count()` cuenta valores escalares.

#### Comprobar un borde válido y otro que parte una ñ

**Tipo de resultado** salida

```rust
fn main() {
    let texto = "ñandú";
    println!("{} bytes, {} valores escalares", texto.len(), texto.chars().count());
    println!("Primer byte: {:?}", texto.get(..1));
    println!("Primeros dos bytes: {:?}", texto.get(..2));
}
```

**Resultado esperado** "7 bytes, 5 valores escalares\nPrimer byte: None\nPrimeros dos bytes: Some(\"ñ\")\n"

#### Cortar directamente en medio del primer carácter

**Tipo de resultado** error-ejecucion

```rust
fn main() {
    let texto = String::from("ñandú");
    println!("{}", &texto[..1]);
}
```

El programa compila y falla al evaluar el rango. Usa `texto.get(..1)` para obtener `None` y decidir cómo continuar.

**Resultado esperado** "byte index 1 is not a char boundary"


## Structs y métodos

**Clave** `structs-y-metodos`

### Definición

**Clave** `definicion`

**Definición** Un `struct` reúne datos bajo un tipo propio. Un bloque `impl` añade operaciones a ese tipo.
**Búsqueda** Rust, struct, estructura, registro, tipo propio, métodos, impl
**Para recordar** Usa campos con nombres que expliquen qué representa cada dato.

#### Representar una ubicación de almacén

**Tipo de resultado** salida

```rust
struct Ubicacion {
    pasillo: u8,
    espacio: u8,
}

fn main() {
    let destino = Ubicacion { pasillo: 2, espacio: 6 };
    println!("Pasillo {}, espacio {}", destino.pasillo, destino.espacio);
}
```

**Resultado esperado** "Pasillo 2, espacio 6\n"

### struct y sus campos

**Clave** `struct`

**Definición** Un `struct` de campos nombrados especifica el nombre y tipo de cada dato. Al construirlo, puedes abreviar `campo: campo` como `campo` cuando el binding se llama igual.
**Búsqueda** Rust, struct, campos, field, literal, inicializar, abreviación, destructurar
**Para recordar** Accede a un campo con `instancia.campo`. Para asignarle otro valor, declara mutable el binding que posee la instancia.

#### Inicializar un registro y actualizar una cantidad

**Tipo de resultado** salida

```rust
struct Etiqueta {
    codigo: String,
    piezas: u16,
}

fn main() {
    let codigo = String::from("A-19");
    let mut etiqueta = Etiqueta { codigo, piezas: 4 };
    etiqueta.piezas += 2;
    println!("{}: {}", etiqueta.codigo, etiqueta.piezas);
}
```

**Resultado esperado** "A-19: 6\n"

### impl y receptores

**Clave** `impl`

**Definición** Los métodos se definen dentro de `impl` con un receptor. `&self` presta, `&mut self` permite modificar y `self` recibe la instancia por valor.
**Búsqueda** Rust, impl, método, receptor, receiver, self, &self, &mut self
**Para recordar** Elige el receptor según lo que haga la operación. Usa `self` por valor cuando deba consumir la instancia.

#### Consultar, actualizar y consumir un conteo

**Tipo de resultado** salida

```rust
struct Conteo {
    etiqueta: String,
    piezas: u16,
}

impl Conteo {
    fn piezas(&self) -> u16 {
        self.piezas
    }

    fn agregar(&mut self, nuevas: u16) {
        self.piezas += nuevas;
    }

    fn cerrar(self) -> String {
        self.etiqueta
    }
}

fn main() {
    let mut conteo = Conteo { etiqueta: String::from("pendientes"), piezas: 4 };
    println!("Antes: {}", conteo.piezas());
    conteo.agregar(3);
    println!("Después: {}", conteo.piezas());
    println!("Cierre: {}", conteo.cerrar());
}
```

**Resultado esperado** "Antes: 4\nDespués: 7\nCierre: pendientes\n"

### Funciones asociadas

**Clave** `funciones-asociadas`

**Definición** Una función asociada declarada dentro de `impl` puede prescindir del receptor. Se invoca con `Tipo::funcion(...)`.
**Búsqueda** Rust, función asociada, constructor, new, Self, Tipo::
**Para recordar** `Self` se refiere al tipo del `impl`. `new` es un nombre habitual para una función que construye ese tipo.

#### Abrir un conteo con cero piezas

**Tipo de resultado** salida

```rust
struct Conteo {
    zona: String,
    piezas: u16,
}

impl Conteo {
    fn new(zona: &str) -> Self {
        Self { zona: String::from(zona), piezas: 0 }
    }
}

fn main() {
    let conteo = Conteo::new("norte");
    println!("Zona {}: {}", conteo.zona, conteo.piezas);
}
```

**Resultado esperado** "Zona norte: 0\n"

## Enums y patrones

**Clave** `enums-y-patrones`

### Definición

**Clave** `definicion`

**Definición** Un `enum` representa un valor que está en una de varias variantes. Un patrón permite distinguir la variante y extraer los datos que contiene.
**Búsqueda** Rust, enum, enumeración, variante, patrón, pattern matching, estados
**Para recordar** Usa un enum para estados que se excluyen entre sí y `match` para decidir qué hacer en cada estado.

#### Seleccionar una acción según el destino

**Tipo de resultado** salida

```rust
enum Destino {
    Retiro,
    Reparto,
}

fn accion(destino: Destino) -> &'static str {
    match destino {
        Destino::Retiro => "Colocar en mostrador",
        Destino::Reparto => "Asignar ruta",
    }
}

fn main() {
    println!("{}", accion(Destino::Retiro));
    println!("{}", accion(Destino::Reparto));
}
```

**Resultado esperado** "Colocar en mostrador\nAsignar ruta\n"

### enum y sus variantes

**Clave** `enum`

**Definición** Una variante puede prescindir de campos, guardar valores por posición o declarar campos nombrados. Cada valor contiene los datos de la variante con la que se construyó.
**Búsqueda** Rust, enum, variantes, datos asociados, variante tupla, variante struct
**Para recordar** Usa campos nombrados cuando su papel no se entienda por la posición.

#### Representar movimientos con datos propios

**Tipo de resultado** salida

```rust
enum Movimiento {
    Pendiente,
    Entrada(u16),
    Salida { cantidad: u16, destino: String },
}

fn mostrar(movimiento: Movimiento) {
    match movimiento {
        Movimiento::Pendiente => println!("Pendiente"),
        Movimiento::Entrada(cantidad) => println!("Entrada: {cantidad}"),
        Movimiento::Salida { cantidad, destino } => println!("Salida: {cantidad} hacia {destino}"),
    }
}

fn main() {
    mostrar(Movimiento::Pendiente);
    mostrar(Movimiento::Entrada(8));
    mostrar(Movimiento::Salida { cantidad: 3, destino: String::from("sur") });
}
```

**Resultado esperado** "Pendiente\nEntrada: 8\nSalida: 3 hacia sur\n"

### match exhaustivo

**Clave** `match`

**Definición** `match` evalúa un valor y elige el primer brazo cuyo patrón coincide y cuya guarda, si se declara, se cumple. Los brazos deben cubrir todas las posibilidades.
**Búsqueda** Rust, match, exhaustivo, patrón, brazo, comodín, non-exhaustive patterns, E0004
**Para recordar** Nombra cada variante si necesita un tratamiento propio. Usa `_` para un caso común que cubra lo restante.

#### Omitir el estado de espera

**Tipo de resultado** error-compilacion
**Código de error** `E0004`

```rust
enum Estado {
    Listo,
    EnEspera,
}

fn main() {
    let estado = Estado::EnEspera;
    let mensaje = match estado {
        Estado::Listo => "Despachar",
    };
    println!("{mensaje}");
}
```

**Resultado esperado** E0004. Falta un patrón que cubra `Estado::EnEspera`.

#### Dar una salida a ambos estados

**Tipo de resultado** salida

```rust
enum Estado {
    Listo,
    EnEspera,
}

fn accion(estado: Estado) -> &'static str {
    match estado {
        Estado::Listo => "Despachar",
        Estado::EnEspera => "Revisar después",
    }
}

fn main() {
    println!("{}", accion(Estado::Listo));
    println!("{}", accion(Estado::EnEspera));
}
```

**Resultado esperado** "Despachar\nRevisar después\n"

### if let

**Clave** `if-let`

**Definición** `if let patrón = valor` ejecuta el bloque cuando coincide el patrón y permite usar los datos que captura. `else` cubre cualquier otro caso.
**Búsqueda** Rust, if let, coincidencia, extraer, Some, desestructurar condicional
**Para recordar** Usa `if let` cuando te interesa un patrón. Usa `match` si tienes varios casos con comportamientos distintos.

#### Anunciar el muelle solo cuando fue asignado

**Tipo de resultado** salida

```rust
fn main() {
    for reserva in [Some("muelle 2"), None] {
        if let Some(muelle) = reserva {
            println!("Destino: {muelle}");
        } else {
            println!("Destino por asignar");
        }
    }
}
```

**Resultado esperado** "Destino: muelle 2\nDestino por asignar\n"

### Option

**Clave** `option`

**Definición** `Option<T>` representa un valor que puede estar presente. `Some(valor)` contiene el dato y `None` indica su ausencia.
**Búsqueda** Rust, Option, Some, None, opcional, ausencia, get, unwrap_or
**Para recordar** Da un valor predeterminado solo si tiene sentido para el problema. Usa `match` cuando la ausencia requiera otra acción.

#### Consultar una posición presente y otra ausente

**Tipo de resultado** salida

```rust
fn main() {
    let bultos = [3_u16, 9];
    let primero = bultos.get(0).copied();
    let faltante = bultos.get(4).copied();
    println!("{primero:?}");
    println!("{faltante:?}");
    println!("Para el informe: {}", faltante.unwrap_or(0));
}
```

`get` devuelve un préstamo dentro de `Some` cuando hay un elemento. `copied` extrae la cantidad por valor y conserva `None` cuando falta.

**Resultado esperado** "Some(3)\nNone\nPara el informe: 0\n"

## Colecciones

**Clave** `colecciones`

### Definición

**Clave** `definicion`

**Definición** Una colección reúne varios valores. `Vec<T>` conserva una secuencia con posiciones y puede crecer. `HashMap<K, V>` organiza sus valores por clave.
**Búsqueda** Rust, colecciones, collections, Vec, HashMap, secuencia, clave
**Para recordar** Elige un vector cuando importen el orden y la posición. Elige un mapa cuando la búsqueda use una clave.

#### Registrar el orden de las solicitudes recibidas

**Tipo de resultado** salida

```rust
fn main() {
    let solicitudes = vec!["norte", "centro", "sur"];
    for zona in &solicitudes {
        println!("{zona}");
    }
}
```

**Resultado esperado** "norte\ncentro\nsur\n"

### Vec

**Clave** `vec`

**Definición** `Vec<T>` guarda una secuencia contigua y de longitud variable con elementos del mismo tipo. `push` añade un elemento y `pop` devuelve el último mediante `Option`.
**Búsqueda** Rust, Vec, vector, vec!, push, pop, get, len, secuencia, índice
**Para recordar** Usa `get(indice)` para tratar un índice inexistente como `None`.

#### Agregar un pedido y retirar el último

**Tipo de resultado** salida

```rust
fn main() {
    let mut pedidos = vec![101, 103];
    pedidos.push(108);
    println!("Retirado: {:?}", pedidos.pop());
    println!("Pendientes: {pedidos:?}");
    println!("Índice 4: {:?}", pedidos.get(4));
}
```

**Resultado esperado** "Retirado: Some(108)\nPendientes: [101, 103]\nÍndice 4: None\n"

### HashMap

**Clave** `hashmap`

**Definición** `HashMap<K, V>` busca valores mediante claves. `get` devuelve un valor prestado si la clave existe y `entry` permite actualizar o inicializar una posición por clave.
**Búsqueda** Rust, HashMap, mapa, diccionario, clave, insert, get, entry, or_insert, frecuencia
**Para recordar** Si necesitas una salida ordenada, ordena primero las claves o elige una colección con orden.

#### Acumular solicitudes por zona y consultar una clave ausente

**Tipo de resultado** salida

```rust
use std::collections::HashMap;

fn main() {
    let mut por_zona = HashMap::new();
    for zona in ["norte", "sur", "norte"] {
        *por_zona.entry(zona).or_insert(0) += 1;
    }

    println!("Norte: {:?}", por_zona.get("norte"));
    println!("Centro: {:?}", por_zona.get("centro"));
}
```

**Resultado esperado** "Norte: Some(2)\nCentro: None\n"


## Errores y conversiones

**Clave** `errores-y-conversiones`

### Definición

**Clave** `definicion`

**Definición** `Result<T, E>` permite devolver un valor o informar un error al llamador. Un `panic!` interrumpe el flujo cuando el programa detecta una condición que considera irrecuperable.
**Búsqueda** Rust, errores, recuperación, Result, panic, Ok, Err, conversión
**Para recordar** Devuelve un error cuando el llamador pueda elegir cómo responder.

#### Intentar descontar más unidades de las disponibles

**Tipo de resultado** salida

```rust
fn descontar(stock: u16, pedido: u16) -> Result<u16, &'static str> {
    stock.checked_sub(pedido).ok_or("stock insuficiente")
}

fn main() {
    match descontar(4, 7) {
        Ok(resto) => println!("Quedan {resto}"),
        Err(motivo) => println!("Pedido rechazado: {motivo}"),
    }
}
```

`checked_sub` devuelve `None` si la resta quedaría por debajo de cero. `ok_or` lo convierte en un `Err` con un motivo.

**Resultado esperado** "Pedido rechazado: stock insuficiente\n"

### panic!

**Clave** `panic`

**Definición** `panic!` interrumpe la ejecución normal y emite un diagnóstico. Un panic sin capturar en el hilo principal hace que el programa termine con un estado de error.
**Búsqueda** Rust, panic, pánico, fallo en ejecución, irrecuperable, invariantes
**Para recordar** Indica en el mensaje qué condición falló. Si una entrada se puede corregir, devuelve un `Result`.

#### Detener el cálculo con una capacidad inválida

**Tipo de resultado** error-ejecucion

```rust
fn dividir_en_cajas(piezas: u32, capacidad: u32) -> u32 {
    if capacidad == 0 {
        panic!("la capacidad de una caja debe ser positiva");
    }
    piezas / capacidad
}

fn main() {
    println!("{}", dividir_en_cajas(12, 0));
}
```

El ejemplo provoca el panic de forma intencional para mostrar su mensaje. El diagnóstico también incluye la ubicación.

**Resultado esperado** "la capacidad de una caja debe ser positiva"

### Result

**Clave** `result`

**Definición** `Result<T, E>` expresa una operación que puede producir `Ok(valor)` o `Err(error)`. `T` es el tipo del valor y `E` es el tipo del error.
**Búsqueda** Rust, Result, Ok, Err, error recuperable, éxito, match
**Para recordar** Modela con `Err` el motivo que el llamador necesita para decidir qué hacer.

#### Calcular cajas completas con una capacidad válida y otra inválida

**Tipo de resultado** salida

```rust
fn cajas_completas(piezas: u32, capacidad: u32) -> Result<u32, &'static str> {
    if capacidad == 0 {
        return Err("capacidad cero");
    }
    Ok(piezas / capacidad)
}

fn main() {
    println!("{:?}", cajas_completas(12, 5));
    println!("{:?}", cajas_completas(12, 0));
}
```

Un `match` sobre el resultado permite actuar de forma distinta ante `Ok` y `Err`, como en la definición de este grupo.

**Resultado esperado** "Ok(2)\nErr(\"capacidad cero\")\n"

### Propagación con ?

**Clave** `propagacion`

**Definición** Al aplicar `?` a un `Result`, `Ok(valor)` entrega el valor y `Err(error)` retorna el fallo de inmediato. El tipo de retorno de la función debe poder recibirlo.
**Búsqueda** Rust, ?, propagación, early return, propagar error, operador interrogación, ParseIntError
**Para recordar** Usa `?` para llevar el fallo al llamador cuando será ese código el que decida cómo manejarlo.

#### Pasar un error de lectura a quien calcula el total

**Tipo de resultado** salida

```rust
use std::num::ParseIntError;

fn total(unidades: &str, precio: &str) -> Result<u32, ParseIntError> {
    let unidades: u16 = unidades.parse()?;
    let precio: u16 = precio.parse()?;
    Ok(u32::from(unidades) * u32::from(precio))
}

fn main() {
    for unidades in ["8", "ocho"] {
        match total(unidades, "3") {
            Ok(importe) => println!("Importe: {importe}"),
            Err(_) => println!("Revisa la cantidad: {unidades}"),
        }
    }
}
```

Si falla la lectura de `unidades`, la función retorna antes de intentar leer `precio`.

**Resultado esperado** "Importe: 24\nRevisa la cantidad: ocho\n"

### parse

**Clave** `parse`

**Definición** `str::parse` interpreta texto como el tipo solicitado y devuelve un `Result`. En enteros, un texto inválido o un número fuera de rango producen un error.
**Búsqueda** Rust, parse, convertir texto, parsear, FromStr, trim, ParseIntError, turbofish
**Para recordar** Indica el destino con una anotación o con `parse::<Tipo>()`. Usa `trim()` si quieres permitir espacios al principio o al final.

#### Leer una cantidad válida y rechazar dos valores inválidos

**Tipo de resultado** salida

```rust
fn main() {
    for entrada in [" 24 ", "24x", "70000"] {
        let texto = entrada.trim();
        match texto.parse::<u16>() {
            Ok(cantidad) => println!("Cantidad: {cantidad}"),
            Err(_) => println!("No se puede leer como u16: {texto}"),
        }
    }
}
```

`24x` contiene una letra y `70000` supera el máximo de `u16`, que es `65535`.

**Resultado esperado** "Cantidad: 24\nNo se puede leer como u16: 24x\nNo se puede leer como u16: 70000\n"

### Conversiones con TryFrom

**Clave** `try-from`

**Definición** `TryFrom` comprueba una conversión que puede fallar. Al convertir un entero, devuelve `Err` cuando el valor queda fuera del rango del destino.
**Búsqueda** Rust, TryFrom, try_from, TryInto, conversión comprobada, rango, cast, u8
**Para recordar** Elige `try_from` si necesitas detectar que un valor no cabe antes de guardarlo en un tipo más pequeño.

#### Aceptar solo cantidades representables como u8

**Tipo de resultado** salida

```rust
fn main() {
    for unidades in [120_i32, -1, 512] {
        match u8::try_from(unidades) {
            Ok(cantidad) => println!("Guardado: {cantidad}"),
            Err(_) => println!("{unidades}: fuera del rango de u8"),
        }
    }
}
```

`u8` representa enteros de cero a 255. Una cantidad fuera de esos límites conserva su valor original para informar el error.

**Resultado esperado** "Guardado: 120\n-1: fuera del rango de u8\n512: fuera del rango de u8\n"

## Fuentes

- [Instalador rustup](https://rustup.rs/)
- [Primer programa de The Rust Programming Language](https://doc.rust-lang.org/book/ch01-02-hello-world.html)
- [Primer proyecto con Cargo](https://doc.rust-lang.org/book/ch01-03-hello-cargo.html)
- [Tipos de datos](https://doc.rust-lang.org/book/ch03-02-data-types.html)
- [Funciones](https://doc.rust-lang.org/book/ch03-03-how-functions-work.html)
- [Control de flujo](https://doc.rust-lang.org/book/ch03-05-control-flow.html)
- [Operadores, conversiones y overflow](https://doc.rust-lang.org/reference/expressions/operator-expr.html)
- [Métodos de los enteros u8](https://doc.rust-lang.org/std/primitive.u8.html)

- [Ownership](https://doc.rust-lang.org/book/ch04-01-what-is-ownership.html)
- [Referencias y préstamos](https://doc.rust-lang.org/book/ch04-02-references-and-borrowing.html)
- [Slices](https://doc.rust-lang.org/book/ch04-03-slices.html)
- [Texto UTF-8 y métodos de str](https://doc.rust-lang.org/std/primitive.str.html)
- [Structs](https://doc.rust-lang.org/book/ch05-01-defining-structs.html)
- [Métodos](https://doc.rust-lang.org/book/ch05-03-method-syntax.html)
- [Enums y patrones](https://doc.rust-lang.org/book/ch06-02-match.html)
- [if let](https://doc.rust-lang.org/book/ch06-03-if-let.html)
- [Vectores](https://doc.rust-lang.org/book/ch08-01-vectors.html)
- [HashMap](https://doc.rust-lang.org/book/ch08-03-hash-maps.html)
- [Errores recuperables con Result](https://doc.rust-lang.org/book/ch09-02-recoverable-errors-with-result.html)
- [Conversiones con TryFrom](https://doc.rust-lang.org/std/convert/trait.TryFrom.html)

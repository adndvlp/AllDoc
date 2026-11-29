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

## Fuentes

- [Instalador rustup](https://rustup.rs/)
- [Primer programa de The Rust Programming Language](https://doc.rust-lang.org/book/ch01-02-hello-world.html)
- [Primer proyecto con Cargo](https://doc.rust-lang.org/book/ch01-03-hello-cargo.html)
- [Tipos de datos](https://doc.rust-lang.org/book/ch03-02-data-types.html)
- [Funciones](https://doc.rust-lang.org/book/ch03-03-how-functions-work.html)
- [Control de flujo](https://doc.rust-lang.org/book/ch03-05-control-flow.html)
- [Operadores, conversiones y overflow](https://doc.rust-lang.org/reference/expressions/operator-expr.html)
- [Métodos de los enteros u8](https://doc.rust-lang.org/std/primitive.u8.html)


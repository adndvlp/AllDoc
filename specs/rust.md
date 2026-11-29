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

## Módulos, crates y Cargo

**Clave** `modulos-crates-y-cargo`

### Definición

**Clave** `definicion`

**Definición** Un módulo organiza elementos dentro de un crate. Un crate es una unidad de compilación y un paquete de Cargo reúne uno o más crates bajo un manifiesto.
**Búsqueda** Rust, módulos, crates, Cargo, paquete, estructura de proyecto
**Para recordar** Usa módulos para organizar código relacionado y `Cargo.toml` para describir cómo Cargo construye el paquete.

#### Mantener el cálculo dentro del módulo de pedidos

**Tipo de resultado** salida

```rust
mod pedidos {
    pub fn pendientes(recibidos: u32, despachados: u32) -> u32 {
        recibidos - despachados
    }
}

fn main() {
    println!("Pendientes: {}", pedidos::pendientes(19, 12));
}
```

**Resultado esperado** "Pendientes: 7\n"

### mod y use

**Clave** `mod-y-use`

**Definición** `mod` declara un módulo. Si la declaración externa es `mod almacen;` en `src/main.rs`, Rust puede encontrar su contenido en `src/almacen.rs`. `use` introduce un nombre de una ruta en el ámbito actual.
**Búsqueda** Rust, mod, use, importar, módulo en archivo, crate::, as
**Para recordar** Declara el módulo con `mod` y acorta la ruta con `use` donde utilices el nombre.

#### Importar una función desde un módulo en otro archivo

**Tipo de resultado** salida

**Archivo** `Cargo.toml`

```toml
[package]
name = "consulta-almacen"
version = "0.1.0"
edition = "2024"
```

**Archivo** `src/main.rs`

```rust
mod almacen;

use crate::almacen::unidades_disponibles as stock;

fn main() {
    println!("Disponibles: {}", stock(17, 5));
}
```

**Archivo** `src/almacen.rs`

```rust
pub(crate) fn unidades_disponibles(total: u32, reservadas: u32) -> u32 {
    total - reservadas
}
```

```bash
cargo run --quiet --offline
```

`as stock` da un nombre local a la función. `crate::` inicia la ruta en la raíz del crate.

**Resultado esperado** "Disponibles: 12\n"

### Visibilidad

**Clave** `visibilidad`

**Definición** La visibilidad controla desde dónde se puede acceder a un elemento. `pub(crate)` lo expone dentro del crate y `pub` permite exponerlo a otros crates cuando su ruta también es pública.
**Búsqueda** Rust, visibilidad, privado, pub, pub(crate), privacidad, E0603
**Para recordar** Expón las operaciones que otros módulos necesitan y mantén internos sus detalles.

#### Acceder desde fuera a una constante interna

**Tipo de resultado** error-compilacion
**Código de error** `E0603`

```rust
mod catalogo {
    const LIMITE: usize = 8;
}

fn main() {
    println!("{}", catalogo::LIMITE);
}
```

**Resultado esperado** E0603. La constante `LIMITE` es privada para el módulo que intenta leerla.

#### Exponer una consulta sin abrir el detalle interno

**Tipo de resultado** salida

```rust
mod catalogo {
    const LIMITE: usize = 8;

    pub(crate) fn limite() -> usize {
        LIMITE
    }
}

fn main() {
    println!("Límite: {}", catalogo::limite());
}
```

**Resultado esperado** "Límite: 8\n"

### Paquetes y crates

**Clave** `paquetes-y-crates`

**Definición** Cargo llama paquete al proyecto descrito por `Cargo.toml`. Un paquete puede tener un crate de biblioteca y varios crates binarios. Cada binario tiene su propio `main`.
**Búsqueda** Rust, paquete, crate, Cargo.toml, src/bin, default-run, binario
**Para recordar** Cargo descubre los binarios en `src/bin`. Si hay varios, elige uno con `--bin` o establece `default-run`.

#### Elegir el binario predeterminado de un paquete con dos comandos

**Tipo de resultado** salida

**Archivo** `Cargo.toml`

```toml
[package]
name = "herramientas-bodega"
version = "0.1.0"
edition = "2024"
default-run = "resumen"
```

**Archivo** `src/bin/resumen.rs`

```rust
fn main() {
    println!("Resumen de bodega");
}
```

**Archivo** `src/bin/estado.rs`

```rust
fn main() {
    println!("Bodega activa");
}
```

```bash
cargo run --quiet --offline
```

`default-run` indica qué binario recibe la llamada sin `--bin`.

**Resultado esperado** "Resumen de bodega\n"

### Binarios y bibliotecas

**Clave** `binario-y-biblioteca`

**Definición** Cargo usa `src/main.rs` como raíz del binario principal y `src/lib.rs` como raíz de la biblioteca cuando esos archivos existen. El binario del paquete puede importar la API pública de su biblioteca.
**Búsqueda** Rust, biblioteca, binario, src/lib.rs, src/main.rs, API pública
**Para recordar** Pon el cálculo reutilizable en la biblioteca y usa el binario para leer entradas o mostrar resultados.

#### Llamar desde el binario a un cálculo de la biblioteca

**Tipo de resultado** salida

**Archivo** `Cargo.toml`

```toml
[package]
name = "despachos"
version = "0.1.0"
edition = "2024"
```

**Archivo** `src/lib.rs`

```rust
pub fn total_cajas(por_zona: &[u32]) -> u32 {
    por_zona.iter().sum()
}
```

**Archivo** `src/main.rs`

```rust
use despachos::total_cajas;

fn main() {
    println!("Cajas: {}", total_cajas(&[4, 6, 3]));
}
```

```bash
cargo run --quiet --offline
```

**Resultado esperado** "Cajas: 13\n"

### Dependencias y Cargo.lock

**Clave** `dependencias`

**Definición** `Cargo.toml` declara los requisitos de dependencias. Cargo resuelve el conjunto y registra la resolución en `Cargo.lock`. `--locked` exige conservar esa resolución durante la ejecución.
**Búsqueda** Rust, Cargo, dependencias, Cargo.toml, Cargo.lock, path, --locked, --offline
**Para recordar** Mantén el lockfile de la aplicación bajo control de versiones. Cargo lo genera y lo actualiza al cambiar la resolución.
**Nota** La dependencia de este ejemplo vive en `medidas/`. El lockfile registra su nombre y versión. Conserva también los archivos de esa carpeta para repetir el cálculo.

#### Construir con una dependencia local y su lockfile

**Tipo de resultado** salida

**Archivo** `Cargo.toml`

```toml
[package]
name = "cajas-app"
version = "0.1.0"
edition = "2024"

[dependencies]
medidas = { path = "medidas", version = "0.2" }
```

**Archivo** `Cargo.lock`

```toml
# This file is automatically @generated by Cargo.
# It is not intended for manual editing.
version = 4

[[package]]
name = "cajas-app"
version = "0.1.0"
dependencies = [
 "medidas",
]

[[package]]
name = "medidas"
version = "0.2.0"
```

**Archivo** `src/main.rs`

```rust
fn main() {
    println!("Capacidad: {}", medidas::capacidad(6, 12));
}
```

**Archivo** `medidas/Cargo.toml`

```toml
[package]
name = "medidas"
version = "0.2.0"
edition = "2024"
```

**Archivo** `medidas/src/lib.rs`

```rust
pub fn capacidad(cajas: u16, unidades_por_caja: u16) -> u32 {
    u32::from(cajas) * u32::from(unidades_por_caja)
}
```

```bash
cargo run --quiet --offline --locked
```

El ejemplo incluye un lockfile generado por Cargo. El comando usa los archivos locales de `medidas/`.

**Resultado esperado** "Capacidad: 72\n"

## Genéricos

**Clave** `genericos`

### Definición

**Clave** `definicion`

**Definición** Un parámetro genérico representa un tipo que se determina al usar una función o construir un valor. La implementación puede reutilizarse con distintos tipos.
**Búsqueda** Rust, genéricos, generics, parámetro de tipo, T, reutilizar
**Para recordar** Usa un genérico cuando la operación siga siendo la misma aunque cambie el tipo de los datos.

#### Consultar el primer dato de dos colecciones de distinto tipo

**Tipo de resultado** salida

```rust
fn primero<T>(datos: &[T]) -> Option<&T> {
    datos.first()
}

fn main() {
    println!("{:?}", primero(&[9_u16, 12]));
    println!("{:?}", primero(&["norte", "sur"]));
}
```

**Resultado esperado** "Some(9)\nSome(\"norte\")\n"

### Parámetros de tipo

**Clave** `parametros-de-tipo`

**Definición** Los parámetros de tipo se escriben entre ángulos tras el nombre de la función. El compilador suele inferirlos. La sintaxis `::<...>` permite indicarlos en la llamada.
**Búsqueda** Rust, parámetros de tipo, T, U, turbofish, inferencia, tipos genéricos
**Para recordar** Usa el mismo parámetro para las posiciones que deben compartir tipo. Usa parámetros distintos si pueden variar por separado.

#### Combinar una clave y un dato con tipos independientes

**Tipo de resultado** salida

```rust
fn ficha<K, V>(clave: K, valor: V) -> (K, V) {
    (clave, valor)
}

fn main() {
    let cantidad = ficha("piezas", 12_u16);
    let activo = ficha::<u16, bool>(8, true);
    println!("{cantidad:?}");
    println!("{activo:?}");
}
```

**Resultado esperado** "(\"piezas\", 12)\n(8, true)\n"

### Tipos y métodos genéricos

**Clave** `tipos-genericos`

**Definición** Un `struct` genérico puede almacenar distintos tipos. En `impl<T> Medicion<T>`, el primer `T` declara el parámetro y el segundo lo aplica al tipo que recibe los métodos.
**Búsqueda** Rust, struct genérico, impl<T>, métodos genéricos, especializar
**Para recordar** Define en el bloque genérico los métodos comunes. Puedes añadir otros en un `impl` de un tipo concreto.

#### Leer cualquier medición y calcular la mitad cuando es decimal

**Tipo de resultado** salida

```rust
struct Medicion<T> {
    valor: T,
}

impl<T> Medicion<T> {
    fn valor(&self) -> &T {
        &self.valor
    }
}

impl Medicion<f64> {
    fn mitad(&self) -> f64 {
        self.valor / 2.0
    }
}

fn main() {
    let zona = Medicion { valor: "norte" };
    let peso = Medicion { valor: 7.0_f64 };
    println!("Zona: {}", zona.valor());
    println!("Mitad: {}", peso.mitad());
}
```

**Resultado esperado** "Zona: norte\nMitad: 3.5\n"

## Traits

**Clave** `traits`

### Definición

**Clave** `definicion`

**Definición** Un trait describe un comportamiento compartido. Una función puede aceptar cualquier tipo que implemente ese comportamiento.
**Búsqueda** Rust, traits, comportamiento compartido, interfaz, Display, impl Trait
**Para recordar** Pide el comportamiento concreto que necesita la función. `Display` permite formatear con `{}`.

#### Formatear un nombre y un número con la misma función

**Tipo de resultado** salida

```rust
use std::fmt::Display;

fn rotulo(dato: impl Display) -> String {
    format!("[{dato}]")
}

fn main() {
    println!("{}", rotulo("entrada"));
    println!("{}", rotulo(12));
}
```

**Resultado esperado** "[entrada]\n[12]\n"

### Definir e implementar traits

**Clave** `definir-e-implementar`

**Definición** `trait` declara los métodos requeridos y puede proporcionar métodos predeterminados. `impl Trait for Tipo` implementa el comportamiento para un tipo.
**Búsqueda** Rust, trait, impl Trait for, métodos requeridos, implementación predeterminada
**Para recordar** Un método predeterminado puede llamar a otro método que implemente cada tipo.

#### Compartir el formato de resumen entre pedidos y lotes

**Tipo de resultado** salida

```rust
trait Resumen {
    fn codigo(&self) -> &str;

    fn linea(&self) -> String {
        format!("Registro {}", self.codigo())
    }
}

struct Pedido(String);
struct Lote(String);

impl Resumen for Pedido {
    fn codigo(&self) -> &str {
        &self.0
    }
}

impl Resumen for Lote {
    fn codigo(&self) -> &str {
        &self.0
    }
}

fn main() {
    println!("{}", Pedido(String::from("P-6")).linea());
    println!("{}", Lote(String::from("L-12")).linea());
}
```

**Resultado esperado** "Registro P-6\nRegistro L-12\n"

### Trait bounds

**Clave** `bounds`

**Definición** Un bound restringe los tipos que acepta un genérico. Puedes combinar requisitos con `+` y escribirlos en una cláusula `where`.
**Búsqueda** Rust, trait bounds, restricciones, where, Ord, Display, genéricos
**Para recordar** Usa bounds que correspondan a las operaciones del cuerpo. `Ord` permite comparar con un orden total.

#### Comparar dos valores y mostrar el menor

**Tipo de resultado** salida

```rust
use std::fmt::Display;

fn mostrar_menor<T>(a: T, b: T)
where
    T: Ord + Display,
{
    println!("Menor: {}", a.min(b));
}

fn main() {
    mostrar_menor(14, 6);
    mostrar_menor("sur", "norte");
}
```

**Resultado esperado** "Menor: 6\nMenor: norte\n"


## Lifetimes

**Clave** `lifetimes`

### Definición

**Clave** `definicion`

**Definición** Un lifetime describe el intervalo en el que una referencia debe ser válida. El compilador comprueba que el valor prestado siga disponible durante sus usos.
**Búsqueda** Rust, lifetimes, tiempo de vida, referencias, borrow checker, E0597
**Para recordar** Conserva al dueño mientras vayas a usar una referencia a su valor.

#### Leer una referencia cuando el dueño ya salió del bloque

**Tipo de resultado** error-compilacion
**Código de error** `E0597`

```rust
fn main() {
    let referencia;
    {
        let codigo = String::from("L-12");
        referencia = codigo.as_str();
    }
    println!("{referencia}");
}
```

**Resultado esperado** E0597. `codigo` se destruye al salir del bloque y la referencia se usa después.

#### Mantener al dueño en el ámbito exterior

**Tipo de resultado** salida

```rust
fn main() {
    let codigo = String::from("L-12");
    let referencia = {
        codigo.as_str()
    };
    println!("Lote: {referencia}");
}
```

**Resultado esperado** "Lote: L-12\n"

### Anotaciones de lifetime

**Clave** `anotaciones`

**Definición** Una anotación como `&'a str` declara una relación de validez. Si ambos parámetros y la salida usan `'a`, la salida prestada solo puede usarse mientras los dos préstamos de entrada lo permitan.
**Búsqueda** Rust, lifetime, anotación, parámetro de tiempo de vida, referencia devuelta, 'a
**Para recordar** Anota el alcance común que necesita la referencia devuelta. La anotación expresa una relación que el compilador comprueba.

#### Devolver uno de dos nombres prestados

**Tipo de resultado** salida

```rust
fn elegir<'a>(actual: &'a str, anterior: &'a str, confirmado: bool) -> &'a str {
    if confirmado { actual } else { anterior }
}

fn main() {
    let actual = String::from("pasillo norte");
    let anterior = String::from("pasillo central");
    println!("{}", elegir(&actual, &anterior, false));
    println!("{}", elegir(&actual, &anterior, true));
}
```

**Resultado esperado** "pasillo central\npasillo norte\n"

### Elisión

**Clave** `elision`

**Definición** Algunas firmas pueden omitir lifetimes gracias a reglas de elisión. Si la función tiene un solo lifetime de entrada, se usa para la salida prestada. En un método con receptor por referencia, la salida elidida toma el lifetime del receptor.
**Búsqueda** Rust, lifetime, elisión, lifetime elision, &self, firma
**Para recordar** Anota los lifetimes cuando la firma no permita aplicar una regla de elisión para la referencia que devuelve.

#### Obtener un slice de un argumento y otro de un campo

**Tipo de resultado** salida

```rust
fn limpiar(texto: &str) -> &str {
    texto.trim()
}

struct Zona(String);

impl Zona {
    fn nombre(&self) -> &str {
        &self.0
    }
}

fn main() {
    let zona = Zona(String::from(" norte "));
    println!("Zona: {}", limpiar(zona.nombre()));
}
```

**Resultado esperado** "Zona: norte\n"

## Closures

**Clave** `closures`

### Definición

**Clave** `definicion`

**Definición** Una closure es una función anónima que puede capturar valores de su entorno. Se escribe con parámetros entre barras y puede guardarse en un binding.
**Búsqueda** Rust, closures, cierre, función anónima, barras, lambda
**Para recordar** El compilador suele inferir los tipos de los parámetros a partir de cómo llamas a la closure.

#### Calcular cuántas unidades contienen varias cajas

**Tipo de resultado** salida

```rust
fn main() {
    let por_caja = 12;
    let unidades = |cajas| cajas * por_caja;
    println!("{}", unidades(3));
    println!("{}", unidades(5));
}
```

**Resultado esperado** "36\n60\n"

### Captura del entorno

**Clave** `captura`

**Definición** Rust infiere si una closure necesita prestar datos de forma compartida, prestarlos de forma mutable o capturarlos por valor. La decisión depende de lo que hace el cuerpo.
**Búsqueda** Rust, closure, captura, préstamo mutable, entorno, FnMut
**Para recordar** Si una closure modifica un valor capturado, puede necesitar un binding mutable para llamarla.

#### Acumular cantidades desde una closure que modifica su entorno

**Tipo de resultado** salida

```rust
fn main() {
    let mut total = 0;
    let mut registrar = |cantidad| {
        total += cantidad;
        total
    };
    println!("Primera: {}", registrar(5));
    println!("Segunda: {}", registrar(3));
    println!("Total: {total}");
}
```

El préstamo mutable de `total` deja de usarse tras la última llamada a `registrar`.

**Resultado esperado** "Primera: 5\nSegunda: 8\nTotal: 8\n"

### Captura con move

**Clave** `move`

**Definición** `move` captura las variables del entorno por valor. Una closure devuelta puede conservar sus propios datos después de que termine la función que la creó.
**Búsqueda** Rust, move closure, captura por valor, devolver closure, Fn, E0373
**Para recordar** Una closure con `move` puede llamarse varias veces si su cuerpo conserva los valores capturados.

#### Devolver una closure que intenta prestar un dato local

**Tipo de resultado** error-compilacion
**Código de error** `E0373`

```rust
fn formateador(prefijo: String) -> impl Fn(u16) -> String {
    |numero| format!("{prefijo}-{numero}")
}

fn main() {
    let etiqueta = formateador(String::from("P"));
    println!("{}", etiqueta(7));
}
```

**Resultado esperado** E0373. La closure intenta conservar un préstamo de `prefijo` después de que termine la función.

#### Entregar el prefijo a la closure devuelta

**Tipo de resultado** salida

```rust
fn formateador(prefijo: String) -> impl Fn(u16) -> String {
    move |numero| format!("{prefijo}-{numero}")
}

fn main() {
    let etiqueta = formateador(String::from("P"));
    println!("{}", etiqueta(7));
    println!("{}", etiqueta(11));
}
```

**Resultado esperado** "P-7\nP-11\n"

## Iteradores

**Clave** `iteradores`

### Definición

**Clave** `definicion`

**Definición** Un iterador produce un elemento por cada llamada a `next()`. `Some(elemento)` entrega el siguiente valor y `None` indica que en esa llamada no hay otro.
**Búsqueda** Rust, iterador, Iterator, next, secuencia, Some, None
**Para recordar** Llama a `next` para ver cada paso. Usa `for` para recorrer la secuencia hasta que el iterador devuelva `None`.

#### Avanzar de un pasillo al siguiente

**Tipo de resultado** salida

```rust
fn main() {
    let pasillos = ["norte", "sur"];
    let mut pasos = pasillos.iter();
    println!("{:?}", pasos.next());
    println!("{:?}", pasos.next());
    println!("{:?}", pasos.next());
}
```

**Resultado esperado** "Some(\"norte\")\nSome(\"sur\")\nNone\n"

### iter e into_iter

**Clave** `iter-e-into-iter`

**Definición** En un `Vec<T>`, `iter()` produce referencias compartidas y conserva el vector. `into_iter()` sobre el vector por valor lo consume y entrega sus elementos como valores propios.
**Búsqueda** Rust, iter, iter_mut, into_iter, propiedad, consumir Vec, préstamo
**Para recordar** Usa `iter()` para leer y `iter_mut()` para modificar los elementos prestados. Consume el vector cuando necesites mover sus elementos.

#### Consultar un vector y luego mover sus etiquetas a otro

**Tipo de resultado** salida

```rust
fn main() {
    let etiquetas = vec![String::from("L-12"), String::from("M-4")];
    for etiqueta in etiquetas.iter() {
        println!("Vista: {etiqueta}");
    }

    let archivo: Vec<String> = etiquetas.into_iter().collect();
    println!("Archivadas: {}", archivo.join(", "));
}
```

La primera vuelta usa `&String`. Después `collect()` recibe los `String` movidos desde el vector original.

**Resultado esperado** "Vista: L-12\nVista: M-4\nArchivadas: L-12, M-4\n"

### Adaptadores

**Clave** `adaptadores`

**Definición** Adaptadores como `filter` y `map` devuelven iteradores que seleccionan o transforman elementos. El procesamiento ocurre a medida que se solicitan elementos.
**Búsqueda** Rust, adaptadores, map, filter, copied, transformación, evaluación perezosa
**Para recordar** Encadena los pasos de transformación y elige un consumidor para obtener el resultado.

#### Conservar las cantidades suficientes y convertirlas en piezas

**Tipo de resultado** salida

```rust
fn main() {
    let cajas = [6, 2, 5, 1];
    let piezas: Vec<_> = cajas.iter()
        .copied()
        .filter(|&cantidad| cantidad >= 5)
        .map(|cantidad| cantidad * 12)
        .collect();
    println!("{piezas:?}");
}
```

Primero se copian las cantidades prestadas. `filter` conserva 6 y 5. `map` multiplica ambas por 12 al recorrer la cadena.

**Resultado esperado** "[72, 60]\n"

### Consumidores

**Clave** `consumidores`

**Definición** Un consumidor usa los elementos que produce un iterador. `find` se detiene en la primera coincidencia y `sum` recorre los elementos restantes para producir un total.
**Búsqueda** Rust, consumidores, collect, sum, find, fold, resultado de iterador
**Para recordar** `find` puede dejar elementos pendientes. `collect` y `sum` toman el iterador por valor.

#### Encontrar el primer mínimo y sumar lo que queda

**Tipo de resultado** salida

```rust
fn main() {
    let mut cantidades = [8_u16, 2, 3, 9].into_iter();
    let primero = cantidades.find(|&cantidad| cantidad < 4);
    let resto: u16 = cantidades.sum();
    println!("Primera cantidad baja: {primero:?}");
    println!("Total restante: {resto}");
}
```

**Resultado esperado** "Primera cantidad baja: Some(2)\nTotal restante: 12\n"


## Pruebas

**Clave** `pruebas`

### Definición

**Clave** `definicion`

**Definición** Una prueba ejecuta código con una entrada conocida y comprueba el comportamiento. `#[test]` registra una función como prueba. El ejecutable de pruebas informa cuántas pasaron.
**Búsqueda** Rust, pruebas, test, #[test], assert, rustc --test, Cargo
**Para recordar** Cada prueba debe decir qué comportamiento comprueba. Prepara una entrada pequeña y verifica el resultado esperado.

#### Comprobar una cantidad calculada

**Tipo de resultado** prueba
**Pruebas esperadas** 1

```rust
fn piezas(cajas: u16, por_caja: u16) -> u32 {
    u32::from(cajas) * u32::from(por_caja)
}

#[test]
fn tres_cajas_de_doce_tienen_36_piezas() {
    assert_eq!(piezas(3, 12), 36);
}
```

**Resultado esperado** Pasa 1 prueba. Tres cajas de 12 producen 36 piezas.

### Pruebas unitarias

**Clave** `unitarias`

**Definición** Una prueba unitaria comprueba una tarea concreta. Un módulo hijo marcado con `#[cfg(test)]` se compila para las pruebas y puede acceder a funciones privadas del módulo padre.
**Búsqueda** Rust, prueba unitaria, unit test, cfg(test), assert, assert_eq
**Para recordar** Comprueba el caso común y el valor que marca el límite de la regla.

#### Probar la regla de reposición por debajo y justo en el mínimo

**Tipo de resultado** prueba
**Pruebas esperadas** 2

```rust
fn requiere_reposicion(stock: u16, minimo: u16) -> bool {
    stock < minimo
}

#[cfg(test)]
mod tests {
    use super::requiere_reposicion;

    #[test]
    fn repone_si_faltan_unidades() {
        assert!(requiere_reposicion(3, 5));
    }

    #[test]
    fn conserva_el_stock_que_ya_llega_al_minimo() {
        assert!(!requiere_reposicion(5, 5));
    }
}
```

**Resultado esperado** Pasan 2 pruebas. Un stock de 3 requiere reposición y uno de 5 ya alcanza el mínimo.

### Pruebas de integración

**Clave** `integracion`

**Definición** Cargo compila cada archivo raíz en `tests/` como un crate de prueba separado. La prueba importa la API pública de la biblioteca como lo haría otro usuario del paquete.
**Búsqueda** Rust, integración, integration test, tests/, Cargo test, API pública
**Para recordar** Coloca en `tests/` los recorridos de API que deban seguir funcionando desde fuera de la biblioteca.

#### Verificar la API pública con un pedido válido y otro mayor al stock

**Tipo de resultado** prueba
**Pruebas esperadas** 2

**Archivo** `Cargo.toml`

```toml
[package]
name = "registro-stock"
version = "0.1.0"
edition = "2024"
```

**Archivo** `src/lib.rs`

```rust
pub fn restante(stock: u16, pedido: u16) -> Option<u16> {
    stock.checked_sub(pedido)
}
```

**Archivo** `tests/pedidos.rs`

```rust
use registro_stock::restante;

#[test]
fn confirma_un_pedido_con_stock() {
    assert_eq!(restante(9, 4), Some(5));
}

#[test]
fn rechaza_un_pedido_que_supera_el_stock() {
    assert_eq!(restante(4, 9), None);
}
```

```bash
cargo test --quiet --offline
```

**Resultado esperado** Pasan 2 pruebas de integración. La API devuelve Some(5) para el pedido válido y None para el pedido que supera el stock.

### Pruebas de documentación

**Clave** `documentacion`

**Definición** Un bloque Rust dentro de un comentario de documentación puede compilarse y ejecutarse como prueba. Cargo usa `rustdoc` para comprobar estos ejemplos.
**Búsqueda** Rust, doctest, rustdoc, pruebas de documentación, doc comment, cargo test --doc
**Para recordar** Usa una llamada breve que enseñe la API y una aserción que compruebe lo que prometes al lector.

#### Verificar el ejemplo incluido en la documentación de la función

**Tipo de resultado** prueba
**Pruebas esperadas** 1

**Archivo** `Cargo.toml`

```toml
[package]
name = "lotes-doc"
version = "0.1.0"
edition = "2024"
```

**Archivo** `src/lib.rs`

```rust
/// Devuelve el código con la marca del almacén.
///
/// ```rust
/// use lotes_doc::marcar;
/// assert_eq!(marcar("12"), "L-12");
/// ```
pub fn marcar(codigo: &str) -> String {
    format!("L-{codigo}")
}
```

```bash
cargo test --quiet --offline --doc
```

**Resultado esperado** Pasa 1 prueba de documentación. El fragmento de la API devuelve L-12.

## Ejemplo integrador

**Clave** `ejemplo-integrador`

### Definición

**Clave** `definicion`

**Definición** La utilidad de inventario lee registros, separa entradas válidas e inválidas y muestra los artículos que requieren reposición. La biblioteca concentra el análisis de las filas y la selección de artículos.
**Búsqueda** Rust, ejemplo integrador, proyecto, inventario, stock, reposición, diseño
**Para recordar** Separa las transformaciones que puedes comprobar con pruebas del código que presenta los resultados.

#### Modelar qué artículos quedan por debajo del mínimo

**Tipo de resultado** salida

```rust
struct Articulo {
    codigo: &'static str,
    unidades: u16,
}

fn main() {
    let inventario = [
        Articulo { codigo: "L-12", unidades: 2 },
        Articulo { codigo: "Q-8", unidades: 7 },
    ];

    let pendientes: Vec<_> = inventario.iter()
        .filter(|articulo| articulo.unidades < 5)
        .map(|articulo| articulo.codigo)
        .collect();
    println!("Pendientes: {}", pendientes.join(", "));
}
```

**Resultado esperado** "Pendientes: L-12\n"

### Utilidad de inventario

**Clave** `inventario`

**Definición** El proyecto recibe filas sencillas en formato `codigo,unidades`. Cada fila se convierte en un `Articulo` o informa un error. El binario cuenta los rechazos y conserva el orden de entrada al mostrar la reposición.
**Búsqueda** Rust, utilidad de inventario, ejemplo integrador, inventario, reposición, Cargo, proyecto de ejemplo
**Para recordar** Crea los cuatro archivos con las rutas indicadas. Corre las pruebas desde la carpeta del manifiesto y después ejecuta el binario.
**Nota** La entrada es un arreglo incluido en `src/main.rs`. Cambia sus filas para comprobar otras cantidades, códigos sin nombre o números inválidos.

#### Probar y ejecutar la utilidad de inventario completa

**Tipo de resultado** salida
**Pruebas esperadas** 4

**Archivo** `Cargo.toml`

```toml
[package]
name = "inventario-rust"
version = "0.1.0"
edition = "2024"
```

**Archivo** `src/lib.rs`

```rust
#[derive(Debug, PartialEq, Eq)]
pub struct Articulo {
    pub codigo: String,
    pub unidades: u16,
}

#[derive(Debug, PartialEq, Eq)]
pub enum ErrorArticulo {
    Formato,
    CodigoVacio,
    Unidades,
}

impl Articulo {
    /// Lee una fila con el formato código,unidades.
    ///
    /// ```rust
    /// use inventario_rust::Articulo;
    /// let fila = Articulo::desde_linea("Q-8,7").expect("fila válida");
    /// assert_eq!(fila.unidades, 7);
    /// ```
    pub fn desde_linea(linea: &str) -> Result<Self, ErrorArticulo> {
        let (codigo, unidades) = linea.split_once(',').ok_or(ErrorArticulo::Formato)?;
        let codigo = codigo.trim();
        if codigo.is_empty() {
            return Err(ErrorArticulo::CodigoVacio);
        }
        let unidades = unidades.trim().parse().map_err(|_| ErrorArticulo::Unidades)?;
        Ok(Self { codigo: codigo.to_owned(), unidades })
    }
}

pub fn para_reposicion(articulos: &[Articulo], minimo: u16) -> Vec<&str> {
    articulos.iter()
        .filter(|articulo| articulo.unidades < minimo)
        .map(|articulo| articulo.codigo.as_str())
        .collect()
}

#[cfg(test)]
mod tests {
    use super::{Articulo, ErrorArticulo};

    #[test]
    fn recorta_los_campos_de_una_fila_valida() {
        let articulo = Articulo::desde_linea(" L-12 , 2 ").unwrap();
        assert_eq!(articulo.codigo, "L-12");
        assert_eq!(articulo.unidades, 2);
    }

    #[test]
    fn identifica_el_campo_que_impide_leer_la_fila() {
        assert_eq!(Articulo::desde_linea("L-12"), Err(ErrorArticulo::Formato));
        assert_eq!(Articulo::desde_linea(",2"), Err(ErrorArticulo::CodigoVacio));
        assert_eq!(Articulo::desde_linea("L-12,65536"), Err(ErrorArticulo::Unidades));
    }
}
```

**Archivo** `src/main.rs`

```rust
use inventario_rust::{Articulo, para_reposicion};

fn main() {
    let filas = ["L-12,2", "Q-8,7", "M-4,3", "incompleta", "P-1,x"];
    let mut articulos = Vec::new();
    let mut rechazadas = 0;

    for fila in filas {
        match Articulo::desde_linea(fila) {
            Ok(articulo) => articulos.push(articulo),
            Err(_) => rechazadas += 1,
        }
    }

    let reposicion = para_reposicion(&articulos, 5);
    println!("Artículos válidos: {}", articulos.len());
    println!("Filas rechazadas: {rechazadas}");
    println!("Reposición: {}", reposicion.join(", "));
}
```

**Archivo** `tests/inventario.rs`

```rust
use inventario_rust::{Articulo, para_reposicion};

#[test]
fn devuelve_solo_los_codigos_bajo_el_minimo_en_orden() {
    let articulos = ["L-12,2", "Q-8,5", "M-4,3"]
        .map(|fila| Articulo::desde_linea(fila).unwrap());

    assert_eq!(para_reposicion(&articulos, 5), ["L-12", "M-4"]);
}
```

```bash
cargo test --quiet --offline
cargo run --quiet --offline
```

Pasan cuatro pruebas. Dos verifican la lectura de filas, una recorre la API de reposición y otra comprueba el ejemplo de documentación. Después, la salida del binario muestra el recuento y los códigos que quedan por debajo de cinco unidades.

**Resultado esperado** "Artículos válidos: 3\nFilas rechazadas: 2\nReposición: L-12, M-4\n"

## Concurrencia

**Clave** `concurrencia`

### Definición

**Clave** `definicion`

**Definición** La concurrencia permite que varias tareas avancen durante el mismo intervalo. Hay paralelismo cuando ejecutan instrucciones al mismo tiempo. Los hilos permiten repartir trabajo y sincronizar sus resultados.
**Búsqueda** concurrencia, paralelismo, hilos, threads, dividir trabajo, sincronización
**Para recordar** Reparte el trabajo independiente y reúne los resultados en un punto explícito.
**Nota** Los ejemplos que crean hilos requieren Rust nativo. El destino `wasm32-wasip1` del editor admite los ejemplos de este grupo que solo usan un hilo o muestran un diagnóstico del compilador.

#### Reunir los subtotales de dos lotes

**Tipo de resultado** salida

```rust
use std::thread;

fn main() {
    let salidas = [5, 8, 13, 16];
    let (manana, tarde) = salidas.split_at(2);

    let total = thread::scope(|s| {
        let primera = s.spawn(|| manana.iter().sum::<i32>());
        let segunda = s.spawn(|| tarde.iter().sum::<i32>());
        primera.join().unwrap() + segunda.join().unwrap()
    });
    println!("Unidades despachadas: {total}");
}
```

**Resultado esperado** "Unidades despachadas: 42\n"

### Hilos y join

**Clave** `hilos-y-join`

**Definición** `thread::spawn` inicia un hilo del sistema. El `JoinHandle` permite esperar a que termine y recuperar el valor retornado. Si el hilo entra en pánico, `join` devuelve `Err`.
**Búsqueda** thread::spawn, JoinHandle, join, move, 'static, E0373
**Para recordar** Usa `move` cuando el hilo deba quedarse con un valor. Llama a `join` donde necesites su resultado.

#### Transferir una etiqueta y devolver su tamaño

**Tipo de resultado** salida

```rust
use std::thread;

fn main() {
    let etiqueta = String::from("LOTE-17");
    let lector = thread::spawn(move || etiqueta.len());
    let bytes = lector.join().expect("El lector terminó con un error");
    println!("Bytes de la etiqueta: {bytes}");
}
```

`etiqueta` pasa al hilo. El hilo principal recibe un `usize` y puede imprimirlo en un orden definido.

**Resultado esperado** "Bytes de la etiqueta: 7\n"

#### Intentar prestar un String local a spawn

**Tipo de resultado** error-compilacion
**Código de error** `E0373`

```rust
use std::thread;

fn main() {
    let etiqueta = String::from("LOTE-17");
    let lector = thread::spawn(|| etiqueta.len());
    println!("{}", lector.join().unwrap());
}
```

La clausura intenta guardar una referencia local. `spawn` exige que el tipo de la clausura cumpla `'static`, incluso si el código llama a `join` en la línea siguiente. La variante anterior transfiere el `String` con `move`.

**Resultado esperado** El compilador emite `E0373` para la captura por referencia.

### Hilos con alcance

**Clave** `hilos-con-alcance`

**Definición** `thread::scope` permite que un hilo tome prestados datos del bloque que lo creó. El alcance espera a sus hilos antes de regresar.
**Búsqueda** scope, scoped threads, prestar datos, split_at_mut, mutabilidad concurrente
**Para recordar** Divide los datos en porciones disjuntas si dos hilos necesitan modificarlos al mismo tiempo.

#### Ajustar dos zonas sin duplicar los datos

**Tipo de resultado** salida

```rust
use std::thread;

fn main() {
    let mut cantidades = [2_i32, 3, 5, 7];
    let (norte, sur) = cantidades.split_at_mut(2);

    thread::scope(|s| {
        s.spawn(|| {
            for cantidad in norte {
                *cantidad += 1;
            }
        });
        s.spawn(|| {
            for cantidad in sur {
                *cantidad *= 2;
            }
        });
    });

    println!("{cantidades:?}");
}
```

Cada hilo modifica un tramo distinto. Al regresar de `scope`, se puede leer el arreglo completo.

**Resultado esperado** "[3, 4, 10, 14]\n"

### Canales mpsc

**Clave** `canales`

**Definición** `mpsc::channel` devuelve un emisor y un receptor. `send` entrega el valor al canal y `recv` espera hasta recibir un valor o detectar que todos los emisores se cerraron y la cola quedó vacía.
**Búsqueda** mpsc, channel, send, recv, sender, receiver, productor consumidor, mensajes
**Para recordar** Usa un canal para entregar resultados. Para leer el receptor hasta el final, cierra todos los emisores.

#### Entregar un código por el canal

**Tipo de resultado** salida

```rust
use std::sync::mpsc;

fn main() {
    let (envio, recepcion) = mpsc::channel();
    let codigo = String::from("CAJA-04");
    envio.send(codigo).unwrap();
    let recibido = recepcion.recv().unwrap();
    println!("Código recibido: {recibido}");
}
```

El envío mueve el `String` al canal. Aquí el mensaje se encola y se recibe desde el mismo hilo, así que la práctica en navegador puede mostrar ese traspaso.

**Resultado esperado** "Código recibido: CAJA-04\n"

#### Recibir las cajas de un productor

**Tipo de resultado** salida

```rust
use std::{sync::mpsc, thread};

fn main() {
    let (envio, recepcion) = mpsc::channel();
    let productor = thread::spawn(move || {
        for cajas in [4, 3, 5] {
            envio.send(cajas).unwrap();
        }
    });
    let total: i32 = recepcion.iter().sum();
    productor.join().unwrap();
    println!("Cajas recibidas: {total}");
}
```

El productor cierra el único emisor al terminar. El iterador sale después de consumir los mensajes restantes. Este ejemplo requiere un hilo nativo.

**Resultado esperado** "Cajas recibidas: 12\n"

### Arc y Mutex

**Clave** `arc-y-mutex`

**Definición** `Arc<T>` permite que varios dueños mantengan vivo un mismo valor. `Mutex<T>` protege el acceso mientras un hilo posee el guard devuelto por `lock`.
**Búsqueda** Arc, Mutex, Arc::clone, lock, MutexGuard, memoria compartida, sección crítica
**Para recordar** Clona el `Arc` para compartir el valor y limita el tiempo que cada hilo mantiene el guard.
**Nota** El ejemplo usa `unwrap` para señalar un fallo del hilo o un mutex envenenado. Si el programa puede recuperarse, decide cómo manejar cada error.

#### Consolidar ajustes en un total compartido

**Tipo de resultado** salida

```rust
use std::{sync::{Arc, Mutex}, thread};

fn main() {
    let unidades = Arc::new(Mutex::new(10_i32));
    let hilos = [4, -2, 3].map(|ajuste| {
        let unidades = Arc::clone(&unidades);
        thread::spawn(move || {
            *unidades.lock().unwrap() += ajuste;
        })
    });

    for hilo in hilos {
        hilo.join().unwrap();
    }
    println!("Total final: {}", *unidades.lock().unwrap());
}
```

Los ajustes pueden llegar en cualquier orden. El mutex protege cada suma y los `join` garantizan que todas terminaron antes de leer el total.

**Resultado esperado** "Total final: 15\n"

### Send y Sync

**Clave** `send-y-sync`

**Definición** Un tipo es `Send` si es seguro transferir valores de ese tipo entre hilos. `T` es `Sync` si es seguro transferir `&T` entre hilos. El compilador deriva estas propiedades a partir de los componentes de muchos tipos.
**Búsqueda** Send, Sync, Rc, Arc, E0277, auto trait, thread safe, transferir referencias
**Para recordar** Usa un bound `Send` para transferir el dueño de un valor y un bound `Sync` para compartir una referencia.

#### Detectar un Rc que intenta cruzar a otro hilo

**Tipo de resultado** error-compilacion
**Código de error** `E0277`

```rust
use std::{rc::Rc, thread};

fn main() {
    let etiquetas = Rc::new(vec!["AZ-1", "BT-2"]);
    let lector = thread::spawn(move || etiquetas.len());
    println!("{}", lector.join().unwrap());
}
```

`Rc` actualiza un contador de referencias sin sincronización. La clausura lo captura completo y falla el bound `Send` de `spawn`. El compilador detecta el problema antes de crear un hilo.

**Resultado esperado** El compilador emite `E0277` porque `Rc` no implementa `Send`.

#### Comprobar los bounds de datos que pueden compartirse

**Tipo de resultado** salida

```rust
use std::sync::{Arc, Mutex};

fn requiere_send<T: Send>() {}
fn requiere_sync<T: Sync>() {}

fn main() {
    requiere_send::<Arc<Vec<String>>>();
    requiere_sync::<Arc<Vec<String>>>();
    requiere_sync::<Mutex<Vec<String>>>();
    println!("Los bounds se cumplen");
}
```

Las funciones comprueban los bounds al compilar. `Arc<T>` requiere que `T` sea `Send + Sync` para transferir o compartir el `Arc`. Un `Mutex<T>` puede ser `Sync` con un `T: Send` porque el acceso se concede a un guard por vez.

**Resultado esperado** "Los bounds se cumplen\n"

### Operaciones atómicas

**Clave** `atomicos`

**Definición** Una operación atómica actúa sobre un valor indivisiblemente respecto de otras operaciones atómicas sobre ese mismo valor. `AtomicUsize::fetch_add` hace la suma y devuelve el valor anterior.
**Búsqueda** AtomicUsize, fetch_add, load, Ordering, Relaxed, contador atómico
**Para recordar** `Relaxed` sirve para un contador independiente. Para coordinar el acceso a otros datos, define qué necesita sincronizarse.

#### Leer el valor que había antes del incremento

**Tipo de resultado** salida

```rust
use std::sync::atomic::{AtomicUsize, Ordering};

fn main() {
    let revisadas = AtomicUsize::new(4);
    let antes = revisadas.fetch_add(3, Ordering::Relaxed);
    let ahora = revisadas.load(Ordering::Relaxed);
    println!("Antes: {antes}; ahora: {ahora}");
}
```

Se puede probar la semántica de `fetch_add` desde un solo hilo.

**Resultado esperado** "Antes: 4; ahora: 7\n"

#### Contar revisiones terminadas por dos hilos

**Tipo de resultado** salida

```rust
use std::{sync::atomic::{AtomicUsize, Ordering}, thread};

fn main() {
    let revisadas = AtomicUsize::new(0);

    thread::scope(|s| {
        s.spawn(|| {
            revisadas.fetch_add(4, Ordering::Relaxed);
        });
        s.spawn(|| {
            revisadas.fetch_add(6, Ordering::Relaxed);
        });
    });

    println!("Revisiones: {}", revisadas.load(Ordering::Relaxed));
}
```

El contador es independiente del resto de los datos. `scope` espera a que terminen los dos incrementos antes de que el hilo principal lea el total.

**Resultado esperado** "Revisiones: 10\n"

### Interbloqueos

**Clave** `interbloqueos`

**Definición** Un interbloqueo ocurre si dos tareas quedan esperando recursos que se retienen entre sí. Para dos mutex, adquirirlos en el mismo orden elimina esa forma de espera circular.
**Búsqueda** deadlock, interbloqueo, espera circular, locks, orden de adquisición, Mutex
**Para recordar** Si una operación requiere varios locks, usa el mismo orden en cada ruta de acceso.

#### Actualizar el saldo y el registro en un orden fijo

**Tipo de resultado** salida

```rust
use std::{sync::Mutex, thread};

fn registrar(saldo: &Mutex<i32>, movimientos: &Mutex<i32>, ajuste: i32) {
    let mut saldo = saldo.lock().unwrap();
    let mut movimientos = movimientos.lock().unwrap();
    *saldo += ajuste;
    *movimientos += 1;
}

fn main() {
    let saldo = Mutex::new(10);
    let movimientos = Mutex::new(0);
    thread::scope(|s| {
        s.spawn(|| registrar(&saldo, &movimientos, 3));
        s.spawn(|| registrar(&saldo, &movimientos, -1));
    });
    println!("Saldo: {}; movimientos: {}", *saldo.lock().unwrap(), *movimientos.lock().unwrap());
}
```

Ambos hilos toman primero el saldo y después el registro. Si el segundo hilo espera el saldo, sigue sin retener el registro que necesita el primero.

**Resultado esperado** "Saldo: 12; movimientos: 2\n"


## Async

**Clave** `async`

### Definición

**Clave** `definicion`

**Definición** Un futuro representa una operación que puede ceder el control mientras espera un resultado. Llamar a una función `async` construye su futuro. El cuerpo empieza cuando se consulta ese futuro con `poll`.
**Búsqueda** async, await, Future, futuro, ejecución diferida, poll, programación asíncrona
**Para recordar** Crear un futuro y hacerlo avanzar son dos acciones distintas.
**Nota** Los ejemplos de consulta manual muestran el protocolo en un solo hilo. El ejemplo que despierta un ejecutor desde otro hilo requiere Rust nativo.

#### Observar cuándo empieza el trabajo

**Tipo de resultado** salida

```rust
use std::task::{Context, Poll, Waker};

async fn revisar_lote() -> u32 {
    println!("Revisando el lote");
    6
}

fn main() {
    let revision = revisar_lote();
    println!("Futuro creado");

    let mut revision = std::pin::pin!(revision);
    let mut contexto = Context::from_waker(Waker::noop());
    if let Poll::Ready(cajas) = revision.as_mut().poll(&mut contexto) {
        println!("Cajas revisadas: {cajas}");
    }
}
```

El cuerpo imprime su mensaje después de crear el futuro. Este cálculo puede devolver `Ready` en la primera consulta porque no espera otro recurso.

**Resultado esperado** "Futuro creado\nRevisando el lote\nCajas revisadas: 6\n"

### async fn y await

**Clave** `async-y-await`

**Definición** Una `async fn` devuelve un futuro cuyo `Output` es el tipo escrito como retorno de la función. Dentro de código asíncrono, `.await` espera a que un futuro entregue ese valor y puede suspender el avance de la tarea.
**Búsqueda** async fn, await, ready, Future::Output, suspensión, E0728
**Para recordar** Usa `.await` en una función o bloque `async` para obtener el valor del futuro.
**Nota** Si el futuro devuelve `Ready` de inmediato, la tarea puede continuar en la misma consulta.

#### Encadenar dos cálculos con await

**Tipo de resultado** salida

```rust
use std::{future::ready, task::{Context, Poll, Waker}};

async fn total_lote() -> u32 {
    let unidades = ready(5).await;
    let cajas = ready(3).await;
    unidades * cajas
}

fn main() {
    let mut futuro = std::pin::pin!(total_lote());
    let mut contexto = Context::from_waker(Waker::noop());
    if let Poll::Ready(unidades) = futuro.as_mut().poll(&mut contexto) {
        println!("Unidades: {unidades}");
    }
}
```

`ready` construye futuros que entregan su dato sin esperar. Se usa para observar el flujo de `.await` con una salida predecible.

**Resultado esperado** "Unidades: 15\n"

#### Usar await fuera de un bloque async

**Tipo de resultado** error-compilacion
**Código de error** `E0728`

```rust
use std::future::ready;

fn main() {
    let cajas = ready(4).await;
    println!("Cajas: {cajas}");
}
```

`main` es una función síncrona. Coloca la espera dentro de una `async fn` o un bloque `async`, y entrega el futuro a un ejecutor o consúltalo como en el ejemplo anterior.

**Resultado esperado** El compilador emite `E0728` al encontrar `.await` en la función síncrona.

### Captura con async move

**Clave** `async-move`

**Definición** Un bloque `async move` guarda por valor lo que captura. Un `String` capturado pasa a ser propiedad del futuro en el momento de crearlo.
**Búsqueda** async move, captura asíncrona, ownership, String, Future, mover a un futuro
**Para recordar** Usa `async move` cuando el futuro necesite conservar sus propios datos después de que termine el bloque que lo creó.
**Nota** Si el valor capturado es una referencia, se mueve la referencia y su préstamo conserva el mismo lifetime.

#### Conservar la etiqueta después de cerrar el bloque

**Tipo de resultado** salida

```rust
use std::task::{Context, Poll, Waker};

fn main() {
    let preparar = {
        let etiqueta = String::from("LOTE-42");
        async move { etiqueta.to_lowercase() }
    };

    let mut preparar = std::pin::pin!(preparar);
    let mut contexto = Context::from_waker(Waker::noop());
    if let Poll::Ready(etiqueta) = preparar.as_mut().poll(&mut contexto) {
        println!("Etiqueta: {etiqueta}");
    }
}
```

El futuro puede usar el `String` aunque el bloque donde se declaró ya terminó.

**Resultado esperado** "Etiqueta: lote-42\n"

### Poll y Waker

**Clave** `poll-y-waker`

**Definición** `Future::poll` devuelve `Poll::Ready(valor)` al terminar o `Poll::Pending` cuando la operación aún no puede entregar su resultado. El `Waker` que recibe en el `Context` permite pedir que la tarea se consulte otra vez.
**Búsqueda** Future::poll, Poll::Pending, Poll::Ready, Waker, Wake, poll_fn, Context
**Para recordar** Cuando el futuro pueda avanzar tras devolver `Pending`, avisa al ejecutor con el `Waker` de la consulta más reciente.

#### Registrar un aviso entre dos consultas

**Tipo de resultado** salida

```rust
use std::{
    future::poll_fn,
    pin::pin,
    sync::{Arc, atomic::{AtomicUsize, Ordering}},
    task::{Context, Poll, Wake, Waker},
};

#[derive(Default)]
struct Avisos(AtomicUsize);

impl Wake for Avisos {
    fn wake(self: Arc<Self>) {
        self.0.fetch_add(1, Ordering::Relaxed);
    }
}

fn main() {
    let avisos = Arc::new(Avisos::default());
    let waker = Waker::from(Arc::clone(&avisos));
    let mut contexto = Context::from_waker(&waker);
    let mut primera = true;
    let mut futuro = pin!(poll_fn(|cx| {
        if std::mem::take(&mut primera) {
            cx.waker().wake_by_ref();
            Poll::Pending
        } else {
            Poll::Ready(9)
        }
    }));

    assert!(futuro.as_mut().poll(&mut contexto).is_pending());
    println!("Avisos: {}", avisos.0.load(Ordering::Relaxed));
    if let Poll::Ready(total) = futuro.as_mut().poll(&mut contexto) {
        println!("Total: {total}");
    }
}
```

La primera consulta solicita otra y devuelve `Pending`. El ejemplo cuenta el aviso y consulta manualmente una vez más. Un ejecutor agenda esa segunda consulta y deja de consultar después de `Ready`.

**Resultado esperado** "Avisos: 1\nTotal: 9\n"

### Pin y Unpin

**Clave** `pin-y-unpin`

**Definición** `Pin<P>` protege la ubicación del dato al que apunta `P` cuando ese dato necesita permanecer fijo. `Unpin` indica que el tipo puede moverse sin depender de esa protección.
**Búsqueda** Pin, Unpin, Box::pin, pin!, dirección estable, Future::poll
**Para recordar** Fija el futuro antes de llamar a `poll`. Mover su `Pin<Box<_>>` transfiere el dueño y conserva la ubicación del dato.
**Nota** El estado de un futuro generado por `async` puede conservar referencias entre sus propias variables al suspenderse. Normalmente `.await` se encarga de fijarlo.

#### Transferir el dueño de un futuro fijado

**Tipo de resultado** salida

```rust
use std::task::{Context, Poll, Waker};

fn main() {
    let futuro = Box::pin(async { 12 });
    let direccion = std::ptr::from_ref(futuro.as_ref().get_ref());

    let mut nuevo_dueno = futuro;
    assert_eq!(direccion, std::ptr::from_ref(nuevo_dueno.as_ref().get_ref()));

    let mut contexto = Context::from_waker(Waker::noop());
    if let Poll::Ready(total) = nuevo_dueno.as_mut().poll(&mut contexto) {
        println!("Total fijado: {total}");
    }
}
```

La dirección del futuro queda igual al cambiar de dueño. La comprobación compara direcciones sin acceder a memoria mediante los punteros.

**Resultado esperado** "Total fijado: 12\n"

### Ejecutores y tareas

**Clave** `ejecutores`

**Definición** Un ejecutor consulta los futuros de sus tareas. Cuando una tarea devuelve `Pending`, un aviso permite volver a consultarla cuando la operación pueda avanzar.
**Búsqueda** runtime, ejecutor, tarea, task, block_on, Condvar, Tokio, waker
**Para recordar** La sintaxis `async` construye futuros. El ejecutor decide cuándo consultarlos.
**Nota** Este ejecutor didáctico espera a un solo futuro con una variable de condición. El ejemplo usa un hilo del sistema. Un runtime como Tokio también administra varias tareas, temporizadores y operaciones de E/S.

#### Despertar el ejecutor cuando otro hilo entrega el total

**Tipo de resultado** salida

```rust
use std::{
    future::{Future, poll_fn},
    pin::pin,
    sync::{Arc, Condvar, Mutex, mpsc},
    task::{Context, Poll, Wake, Waker},
    thread,
};

#[derive(Default)]
struct Aviso {
    pendiente: Mutex<bool>,
    cambio: Condvar,
}

impl Wake for Aviso {
    fn wake(self: Arc<Self>) {
        *self.pendiente.lock().unwrap() = true;
        self.cambio.notify_one();
    }
}

fn ejecutar<F: Future>(futuro: F) -> F::Output {
    let aviso = Arc::new(Aviso::default());
    let waker = Waker::from(Arc::clone(&aviso));
    let mut contexto = Context::from_waker(&waker);
    let mut futuro = pin!(futuro);

    loop {
        match futuro.as_mut().poll(&mut contexto) {
            Poll::Ready(valor) => return valor,
            Poll::Pending => {
                let pendiente = aviso.pendiente.lock().unwrap();
                *aviso.cambio.wait_while(pendiente, |valor| !*valor).unwrap() = false;
            }
        }
    }
}

fn main() {
    let (envio, recepcion) = mpsc::channel();
    let mut inicio = Some(envio);
    let total = ejecutar(poll_fn(|cx| {
        if let Some(envio) = inicio.take() {
            let waker = cx.waker().clone();
            thread::spawn(move || {
                envio.send(4 + 9 + 6).unwrap();
                waker.wake();
            });
        }
        match recepcion.try_recv() {
            Ok(total) => Poll::Ready(total),
            Err(mpsc::TryRecvError::Empty) => Poll::Pending,
            Err(mpsc::TryRecvError::Disconnected) => panic!("El productor se desconectó"),
        }
    }));

    println!("Total recibido: {total}");
}
```

El productor envía el dato antes de solicitar la siguiente consulta. El indicador compartido conserva el aviso si llega antes de que el ejecutor empiece a esperar. Cada consulta usa `try_recv` para ceder el control cuando aún no hay datos.

**Resultado esperado** "Total recibido: 19\n"

### Concurrencia cooperativa

**Clave** `concurrencia-cooperativa`

**Definición** Varias tareas asíncronas pueden alternar en un hilo cuando ceden el control. Un `.await` sobre un futuro pendiente permite esa alternancia. Una operación larga y bloqueante puede impedir que avance el resto de las tareas de ese hilo.
**Búsqueda** concurrencia cooperativa, alternar futuros, tareas concurrentes, bloquear el ejecutor, Pending, await
**Para recordar** Esperar un futuro que sigue pendiente deja avanzar otras tareas. Una espera bloqueante ocupa el hilo.

#### Avanzar el cálculo listo mientras el primero cede

**Tipo de resultado** salida

```rust
use std::{future::poll_fn, pin::pin, task::{Context, Poll, Waker}};

fn main() {
    let mut primera = true;
    let mut lote_a = pin!(poll_fn(|cx| {
        if std::mem::take(&mut primera) {
            println!("A cede");
            cx.waker().wake_by_ref();
            Poll::Pending
        } else {
            Poll::Ready(7)
        }
    }));
    let mut lote_b = pin!(async { 4 });
    let mut contexto = Context::from_waker(Waker::noop());

    assert!(lote_a.as_mut().poll(&mut contexto).is_pending());
    if let Poll::Ready(total) = lote_b.as_mut().poll(&mut contexto) {
        println!("B listo: {total}");
    }
    if let Poll::Ready(total) = lote_a.as_mut().poll(&mut contexto) {
        println!("A listo: {total}");
    }
}
```

El programa fija a mano el orden de las tres consultas para mostrar la alternancia en un hilo. El futuro A avisa que puede avanzar y B completa su cálculo entre ambas consultas de A.

**Resultado esperado** "A cede\nB listo: 4\nA listo: 7\n"

### Cancelación de futuros

**Clave** `cancelacion`

**Definición** Si eres dueño de un futuro que sigue pendiente, destruirlo descarta su estado y destruye los valores que conserva. Las acciones que ya ocurrieron siguen teniendo sus efectos.
**Búsqueda** cancelar futuro, drop, pending, liberar recurso, cancelación asíncrona
**Para recordar** Conserva los recursos en valores que sepan liberarse con `Drop` y revisa qué sucede si el futuro se cancela en un `.await`.
**Nota** La cancelación de una tarea que el ejecutor posee depende de la API de ese ejecutor.

#### Devolver el turno al descartar un futuro pendiente

**Tipo de resultado** salida

```rust
use std::{future::pending, task::{Context, Waker}};

struct Turno;

impl Drop for Turno {
    fn drop(&mut self) {
        println!("Turno devuelto");
    }
}

fn main() {
    let mut solicitud = Box::pin(async {
        let _turno = Turno;
        println!("Turno reservado");
        pending::<()>().await;
    });

    let mut contexto = Context::from_waker(Waker::noop());
    assert!(solicitud.as_mut().poll(&mut contexto).is_pending());
    println!("Cancelando la solicitud");
    drop(solicitud);
}
```

La primera consulta reserva el turno y el futuro queda suspendido con ese valor en su estado. Al destruir la caja del futuro se ejecuta el destructor de `Turno`.

**Resultado esperado** "Turno reservado\nCancelando la solicitud\nTurno devuelto\n"


## Macros

**Clave** `macros`

### Definición

**Clave** `definicion`

**Definición** Una macro transforma tokens de Rust durante la compilación. Su expansión puede convertirse en una expresión, una sentencia, un tipo, un patrón o una declaración.
**Búsqueda** macros, macro_rules, expansión, tokens, stringify, metaprogramación
**Para recordar** Lee la invocación de la macro y después identifica el código que genera.

#### Mostrar como texto el nombre de un dato

**Tipo de resultado** salida

```rust
fn main() {
    let lote = 12;
    println!("Nombre: {}; valor: {lote}", stringify!(lote));
}
```

`stringify!` devuelve como texto los tokens que recibe. Aquí produce el nombre `lote`. La interpolación de `println!` lee el valor de la variable por separado.

**Resultado esperado** "Nombre: lote; valor: 12\n"

### Declarar macro_rules!

**Clave** `macro-rules`

**Definición** `macro_rules!` define una macro mediante uno o más brazos. Cada brazo vincula un patrón de entrada con el código que se expande cuando coincide.
**Búsqueda** macro_rules, matcher, transcriber, metavariable, definir macro, invocar macro
**Para recordar** Captura un fragmento como `$nombre:expr` en el patrón y reutilízalo como `$nombre` en la expansión.

#### Construir un rótulo a partir de dos expresiones

**Tipo de resultado** salida

```rust
macro_rules! rotulo {
    ($codigo:expr, $cantidad:expr) => {
        format!("{} · {} cajas", $codigo, $cantidad)
    };
}

fn main() {
    let cajas = 4;
    let linea = rotulo!("Norte", cajas + 2);
    println!("{linea}");
}
```

La macro captura una expresión por lado de la coma. La expansión devuelve el `String` creado por `format!`.

**Resultado esperado** "Norte · 6 cajas\n"

### Fragmentos y brazos

**Clave** `fragmentos`

**Definición** El especificador de un fragmento indica qué sintaxis puede capturar. `ident` acepta un identificador, `ty` un tipo y `expr` una expresión. `macro_rules!` expande el primer brazo que coincide.
**Búsqueda** fragmentos, literal, expr, expr_2021, ident, tt, primer brazo, edición 2024
**Para recordar** Coloca los brazos específicos antes que un brazo que acepta una entrada más general.
**Nota** En macros definidas en edición 2024, `expr` también admite expresiones `const { ... }` y `_` al nivel superior del fragmento. `expr_2021` conserva la coincidencia de la edición anterior.

#### Distinguir un literal de una expresión compuesta

**Tipo de resultado** salida

```rust
macro_rules! clase {
    ($dato:literal) => {
        "literal"
    };
    ($dato:expr) => {
        "expresión"
    };
}

fn main() {
    println!("Primera entrada: {}", clase!(7));
    println!("Segunda entrada: {}", clase!(4 + 3));
}
```

El literal `7` coincide con el primer brazo. La secuencia completa `4 + 3` coincide con el brazo de expresiones. La clasificación depende de la sintaxis de entrada.

**Resultado esperado** "Primera entrada: literal\nSegunda entrada: expresión\n"

### Repetición y comas

**Clave** `repeticion`

**Definición** En un patrón, `$( ... )` agrupa un fragmento que puede repetirse. `*` acepta cero o más coincidencias, `+` exige al menos una y `?` permite una coincidencia opcional.
**Búsqueda** repetición, macro variádica, separador, coma final, $(, lista de expresiones
**Para recordar** Vuelve a expandir la captura dentro de una repetición. Si quieres aceptar una coma final, descríbela como un fragmento opcional.

#### Aceptar varias cantidades y una coma final

**Tipo de resultado** salida

```rust
macro_rules! cantidades {
    ($($cantidad:expr),+ $(,)?) => {
        [$($cantidad),+]
    };
}

fn main() {
    let cajas = cantidades!(4, 3, 2,);
    let total: u32 = cajas.into_iter().sum();
    println!("Total de cajas: {total}");
}
```

El patrón captura una o más expresiones separadas por comas. El último grupo permite una coma al final. La expansión reúne las expresiones en un arreglo.

**Resultado esperado** "Total de cajas: 9\n"

### Higiene de macros

**Clave** `higiene`

**Definición** `macro_rules!` usa higiene de sitio mixto. Las referencias a variables locales y etiquetas escritas en la definición se resuelven en ese contexto. Los fragmentos que captura conservan el contexto de la invocación.
**Búsqueda** higiene, alcance de macros, ámbito, macro local, metavariable, E0425, sitio de definición
**Para recordar** Devuelve valores de la expansión o captura un identificador del llamador cuando quieras que la macro pueda usarlo.

#### Separar una variable temporal de la variable del llamador

**Tipo de resultado** salida

```rust
macro_rules! calcular {
    ($cantidad:expr, $precio:expr) => {{
        let subtotal = $cantidad * $precio;
        subtotal
    }};
}

fn main() {
    let subtotal = 4;
    let calculado = calcular!(subtotal, 3);
    println!("Exterior: {subtotal}; cálculo: {calculado}");
}
```

La expresión capturada `subtotal` lee la variable exterior. El bloque de la expansión devuelve su propia variable temporal.

**Resultado esperado** "Exterior: 4; cálculo: 12\n"

#### Intentar leer una variable introducida por la macro

**Tipo de resultado** error-compilacion
**Código de error** `E0425`

```rust
macro_rules! reservar {
    () => {
        let cajas = 5;
    };
}

fn main() {
    reservar!();
    println!("{cajas}");
}
```

El identificador introducido tiene el contexto de la macro. Para obtener esas cinco cajas en `main`, haz que la expansión devuelva el valor y asígnalo a una variable en la invocación.

**Resultado esperado** El compilador emite `E0425` al buscar `cajas` en el contexto de la invocación.

### Visibilidad y $crate

**Clave** `visibilidad-y-crate`

**Definición** `#[macro_export]` hace que una macro declarativa esté disponible desde la raíz de su crate. Dentro de una expansión, `$crate` señala el crate que definió la macro.
**Búsqueda** macro_export, $crate, visibilidad de macros, exportar macro, helper, ruta de módulo
**Para recordar** Usa `$crate::ruta::funcion` para referirte a un auxiliar del crate que define la macro.
**Nota** Los auxiliares conservan sus reglas de visibilidad. Si otros crates invocan la macro, sus rutas también deben ser accesibles desde esos crates.

#### Llamar al auxiliar del crate desde otro módulo

**Tipo de resultado** salida

```rust
mod registro {
    pub fn preparar(codigo: &str) -> String {
        format!("Lote {codigo}")
    }

    #[macro_export]
    macro_rules! rotulo {
        ($codigo:expr) => {
            $crate::registro::preparar($codigo)
        };
    }
}

mod despacho {
    pub fn linea() -> String {
        crate::rotulo!("B-7")
    }
}

fn main() {
    println!("{}", despacho::linea());
}
```

`despacho` usa la macro exportada desde la raíz. La expansión resuelve `preparar` en el módulo `registro` del crate que la definió.

**Resultado esperado** "Lote B-7\n"

### Macros procedimentales

**Clave** `procedimentales`

**Definición** Una macro procedimental ejecuta una función durante la compilación. Recibe tokens de Rust y devuelve tokens. Puede invocarse como `nombre!()`, mediante `#[derive(...)]` o con un atributo aplicado a un elemento.
**Búsqueda** proc_macro, proc_macro_derive, proc_macro_attribute, TokenStream, macros procedimentales, derive, Cargo
**Para recordar** Define las macros procedimentales en un crate de tipo `proc-macro` e impórtalas en el crate que las usa.
**Nota** Este proyecto usa dos crates locales. El ejemplo de `derive` acepta estructuras unitarias como `struct Lote;`. El proyecto se compila con Cargo en el entorno propio.

#### Generar un código, un método y una constante

**Tipo de resultado** salida

**Archivo** `Cargo.toml`

```toml
[package]
name = "demostracion-macros"
version = "0.1.0"
edition = "2024"

[dependencies]
etiquetas-macro = { path = "etiquetas" }
```

**Archivo** `etiquetas/Cargo.toml`

```toml
[package]
name = "etiquetas-macro"
version = "0.1.0"
edition = "2024"

[lib]
proc-macro = true
```

**Archivo** `etiquetas/src/lib.rs`

```rust
use proc_macro::{TokenStream, TokenTree};

fn error(mensaje: &str) -> TokenStream {
    format!("compile_error! {{ {mensaje:?} }}").parse().unwrap()
}

#[proc_macro]
pub fn codigo(entrada: TokenStream) -> TokenStream {
    if !entrada.is_empty() {
        return error("codigo! espera una entrada vacía");
    }
    "23_u8".parse().unwrap()
}

#[proc_macro_derive(Registro)]
pub fn registro(entrada: TokenStream) -> TokenStream {
    let partes: Vec<_> = entrada.into_iter().collect();
    let [TokenTree::Ident(palabra), TokenTree::Ident(nombre), TokenTree::Punct(fin)] = partes.as_slice() else {
        return error("Registro se usa con una estructura unitaria");
    };
    if palabra.to_string() != "struct" || fin.as_char() != ';' {
        return error("Registro se usa con una estructura unitaria");
    }

    format!(
        "impl {nombre} {{ fn nombre() -> &'static str {{ stringify!({nombre}) }} }}"
    ).parse().unwrap()
}

#[proc_macro_attribute]
pub fn etiquetar(argumentos: TokenStream, mut elemento: TokenStream) -> TokenStream {
    if !argumentos.is_empty() {
        return error("etiquetar se usa sin argumentos");
    }

    let constante: TokenStream = "const ETIQUETA_ACTIVA: bool = true;".parse().unwrap();
    elemento.extend(constante);
    elemento
}
```

**Archivo** `src/main.rs`

```rust
use etiquetas_macro::{Registro, codigo, etiquetar};

#[derive(Registro)]
struct Lote;

#[etiquetar]
fn etiquetado() -> bool {
    ETIQUETA_ACTIVA
}

fn main() {
    println!(
        "{} | Código: {} | Etiquetado: {}",
        Lote::nombre(),
        codigo!(),
        etiquetado(),
    );
}
```

```bash
cargo run --quiet --offline
```

`codigo!()` genera un literal. `#[derive(Registro)]` añade un método a `Lote`. `#[etiquetar]` conserva la función y añade la constante que esta devuelve.

**Resultado esperado** "Lote | Código: 23 | Etiquetado: true\n"

### Expansión y diagnósticos

**Clave** `expansion-y-diagnosticos`

**Definición** El código expandido pasa por las comprobaciones de Rust. Si una invocación coincide con el patrón y su expansión tiene un tipo incompatible, el diagnóstico señala el problema de tipos.
**Búsqueda** expansión de macros, diagnóstico, E0308, mismatched types, tipo esperado, rustc
**Para recordar** Revisa qué código produce el brazo que coincidió y qué tipo espera el sitio donde se invoca la macro.

#### Detectar el tipo que deja la expansión

**Tipo de resultado** error-compilacion
**Código de error** `E0308`

```rust
macro_rules! codigo_lote {
    () => {
        "A-42"
    };
}

fn main() {
    let codigo: u32 = codigo_lote!();
    println!("{codigo}");
}
```

La expansión produce un `&str`. Para conservar el identificador de lote completo, cambia la anotación a `&str`. Para obtener un número, la macro tendría que producir un valor numérico.

**Resultado esperado** El compilador emite `E0308` porque el lugar de la invocación espera `u32` y la expansión produce `&str`.


## Unsafe y FFI

**Clave** `unsafe-y-ffi`

### Definición

**Clave** `definicion`

**Definición** Un bloque `unsafe` permite realizar operaciones cuyo contrato debe comprobar quien escribe el código. Antes de acceder a una dirección de memoria, verifica que el dato exista, esté inicializado y tenga la alineación requerida.
**Búsqueda** unsafe, puntero crudo, bloque unsafe, invariantes de seguridad, memoria, FFI
**Para recordar** Escribe junto al bloque qué garantiza que esa operación concreta es válida.

#### Leer un dato que sigue vivo y alineado

**Tipo de resultado** salida

```rust
fn main() {
    let unidades = 12_u32;
    let direccion = std::ptr::from_ref(&unidades);

    // SAFETY: el puntero proviene de la referencia al u32 inicializado,
    // que sigue vivo y alineado en el momento de leerlo.
    let total = unsafe { *direccion };
    println!("Unidades leídas: {total}");
}
```

La lectura copia el `u32`. El compilador sigue comprobando los préstamos y los tipos dentro del bloque.

**Resultado esperado** "Unidades leídas: 12\n"

### Punteros crudos

**Clave** `punteros-crudos`

**Definición** `*const T` y `*mut T` son tipos de puntero crudo. Crear un puntero a partir de una referencia es seguro. Para escribir a través de él, necesitas una dirección válida y alineada donde se permita la escritura.
**Búsqueda** raw pointer, *const, *mut, from_mut, desreferenciar, escritura, aliasing
**Para recordar** Conserva vivo el valor y controla los demás accesos durante la operación con el puntero.

#### Actualizar un valor a través de un puntero mutable

**Tipo de resultado** salida

```rust
fn main() {
    let mut unidades = 8_u32;
    let direccion = std::ptr::from_mut(&mut unidades);

    // SAFETY: el puntero se obtuvo del acceso exclusivo a unidades.
    // El valor sigue vivo y se accede a él solo por este puntero durante la escritura.
    unsafe { *direccion = 11 };
    println!("Unidades ajustadas: {unidades}");
}
```

Después de la escritura, el programa deja de usar el puntero y vuelve a leer la variable directamente.

**Resultado esperado** "Unidades ajustadas: 11\n"

### Funciones unsafe

**Clave** `funciones-unsafe`

**Definición** Una `unsafe fn` comunica precondiciones a quien la llama. En edición 2024, escribe un bloque `unsafe` explícito alrededor de cada operación del cuerpo que lo requiera.
**Búsqueda** unsafe fn, E0133, unsafe_op_in_unsafe_fn, contrato, Safety, caller
**Para recordar** Usa `# Safety` para documentar el contrato de la función y `// SAFETY:` para explicar por qué una llamada concreta lo cumple.
**Nota** En Rust 2024, el lint `unsafe_op_in_unsafe_fn` avisa de una operación insegura sin un bloque explícito en el cuerpo.

#### Documentar y cumplir el contrato del puntero

**Tipo de resultado** salida

```rust
/// # Safety
/// El puntero debe permitir leer un u32 inicializado y correctamente alineado.
unsafe fn leer_unidades(puntero: *const u32) -> u32 {
    // SAFETY: el llamador se compromete a cumplir el contrato de lectura.
    unsafe { *puntero }
}

fn main() {
    let unidades = 18_u32;
    let puntero = std::ptr::from_ref(&unidades);
    // SAFETY: unidades sigue vivo, inicializado y accesible mediante el puntero.
    let total = unsafe { leer_unidades(puntero) };
    println!("Unidades: {total}");
}
```

El contrato se documenta en la función y se justifica en el punto donde se invoca.

**Resultado esperado** "Unidades: 18\n"

#### Llamar a una función unsafe desde código seguro

**Tipo de resultado** error-compilacion
**Código de error** `E0133`

```rust
/// # Safety
/// El puntero debe ser válido para leer un u32 inicializado y alineado.
unsafe fn leer_unidades(puntero: *const u32) -> u32 {
    // SAFETY: la función exige el contrato de lectura al llamador.
    unsafe { *puntero }
}

fn main() {
    let unidades = 18_u32;
    let puntero = std::ptr::from_ref(&unidades);
    println!("{}", leer_unidades(puntero));
}
```

La llamada requiere un bloque `unsafe`, aunque este puntero provenga de un valor local válido. La variante anterior muestra dónde justificar y reconocer el contrato.

**Resultado esperado** El compilador emite `E0133` por llamar a una función `unsafe` fuera de un contexto `unsafe`.

### Envolturas seguras

**Clave** `envolturas-seguras`

**Definición** Una función segura puede encapsular una operación `unsafe` si comprueba su contrato con cualquier entrada admitida por la firma y maneja los casos que quedan fuera.
**Búsqueda** envoltura segura, safe wrapper, get_unchecked, precondición, comprobar índice, Option
**Para recordar** Comprueba las precondiciones antes del bloque y devuelve un resultado que represente tanto el éxito como los datos inválidos.

#### Comprobar un índice antes de usar get_unchecked

**Tipo de resultado** salida

```rust
fn cantidad_por_posicion(cantidades: &[u32], posicion: usize) -> Option<u32> {
    if posicion >= cantidades.len() {
        return None;
    }

    // SAFETY: la rama anterior deja únicamente posiciones menores que len.
    Some(unsafe { *cantidades.get_unchecked(posicion) })
}

fn main() {
    let cantidades = [6, 12, 18];
    println!("Primera: {:?}", cantidad_por_posicion(&cantidades, 0));
    println!("Fuera del lote: {:?}", cantidad_por_posicion(&cantidades, 3));
}
```

La posición que coincide con la longitud sale por `None` antes de que se intente acceder al dato.

**Resultado esperado** "Primera: Some(6)\nFuera del lote: None\n"

### ABI y extern C

**Clave** `abi-y-extern`

**Definición** La ABI especifica cómo intercambian valores dos componentes compilados. `extern "C"` indica una convención de llamada compatible con C para el destino de compilación. En Rust 2024, las declaraciones de símbolos externos se agrupan en `unsafe extern "C" { ... }`.
**Búsqueda** ABI, extern C, unsafe extern, convención de llamada, símbolo externo, función FFI
**Para recordar** Haz coincidir la convención de llamada, los tipos de los argumentos y el tipo de retorno de ambos lados.

#### Usar un puntero de función con ABI C

**Tipo de resultado** salida

```rust
extern "C" fn contar(cajas: u32, unidades_por_caja: u32) -> u64 {
    u64::from(cajas) * u64::from(unidades_por_caja)
}

fn main() {
    let contar_lote: extern "C" fn(u32, u32) -> u64 = contar;
    let total = contar_lote(3, 7);
    println!("Total del lote: {total}");
}
```

El puntero de función expresa la ABI como parte de su tipo. En este caso el cuerpo de la función está escrito en Rust. El proyecto de FFI del grupo declara y enlaza una función implementada en C.

**Resultado esperado** "Total del lote: 21\n"

### Disposición de datos con repr(C)

**Clave** `repr-c`

**Definición** `#[repr(C)]` aplica las reglas de C para el orden, la alineación y el relleno de una estructura en el destino de compilación. Los tipos de sus campos también deben tener una representación que coincida con la declaración de C.
**Búsqueda** repr(C), layout, offset_of, alineación, padding, estructura C, FFI
**Para recordar** Describe la misma estructura en ambos lenguajes. Consulta los desplazamientos si la alineación afecta a cómo interpretas los datos.

#### Comprobar el orden de dos campos con offset_of

**Tipo de resultado** salida

```rust
#[repr(C)]
struct Lectura {
    codigo: u8,
    unidades: u32,
}

fn main() {
    let codigo = std::mem::offset_of!(Lectura, codigo);
    let unidades = std::mem::offset_of!(Lectura, unidades);
    println!("Código al inicio: {}", codigo == 0);
    println!("Unidades después del código: {}", unidades > codigo);
}
```

`repr(C)` conserva el orden declarado. La alineación del destino determina cuánto espacio puede haber entre los dos campos.

**Resultado esperado** "Código al inicio: true\nUnidades después del código: true\n"

### CStr y CString

**Clave** `cstr-y-cstring`

**Definición** `CString` posee una cadena terminada en cero, sin ceros interiores. `&CStr` permite prestarla. Un puntero obtenido mediante `as_ptr` se mantiene válido mientras el dueño viva y el código respete el plazo de uso.
**Búsqueda** CStr, CString, nul, as_ptr, c_char, cadena C, lifetime, FFI
**Para recordar** Conserva el dueño de la cadena durante la llamada y comprueba si el código C guarda el puntero para usarlo después.

#### Preparar una etiqueta terminada en cero

**Tipo de resultado** salida

```rust
use std::ffi::CString;

fn main() {
    let codigo = CString::new("CAJA-04").unwrap();
    let prestado = codigo.as_c_str();
    println!("Bytes del código: {}", prestado.to_bytes().len());
    println!("Con terminador: {}", prestado.to_bytes_with_nul().len());

    let error = CString::new(b"A\0B".to_vec()).unwrap_err();
    println!("Cero interior en: {}", error.nul_position());
}
```

La etiqueta admite un byte cero al final. Si la entrada trae un cero interior, el constructor devuelve su posición en el error.

**Resultado esperado** "Bytes del código: 7\nCon terminador: 8\nCero interior en: 1\n"

### Proyecto FFI con C

**Clave** `proyecto-con-c`

**Definición** Para llamar a código C, Rust declara el símbolo con su ABI y enlaza una biblioteca que lo implementa. Una función segura puede limitar las condiciones que cruza la llamada mediante sus tipos y comprobaciones.
**Búsqueda** FFI con C, enlazar C, build.rs, Cargo, cc, ar, biblioteca estática, unsafe extern
**Para recordar** Verifica los tipos, el layout y el tiempo de vida de los datos que compartes con la biblioteca externa.
**Nota** Este proyecto requiere Cargo y los comandos `cc` y `ar`, disponibles en entornos como macOS y Linux con sus herramientas de compilación. Cargo ejecuta `build.rs` para compilar y archivar el archivo C en el directorio de salida.

#### Contar las unidades de un lote desde C

**Tipo de resultado** salida

**Archivo** `Cargo.toml`

```toml
[package]
name = "inventario-ffi"
version = "0.1.0"
edition = "2024"
```

**Archivo** `build.rs`

```rust
use std::{env, path::PathBuf, process::Command};

fn main() {
    let salida = PathBuf::from(env::var_os("OUT_DIR").expect("Falta OUT_DIR"));
    let objeto = salida.join("inventario.o");
    let biblioteca = salida.join("libinventario.a");

    let compilado = Command::new("cc")
        .args(["-std=c11", "-c", "c/inventario.c", "-o"])
        .arg(&objeto)
        .status()
        .expect("Se requiere cc");
    assert!(compilado.success(), "Falló la compilación de C");

    let archivado = Command::new("ar")
        .arg("crs")
        .arg(&biblioteca)
        .arg(&objeto)
        .status()
        .expect("Se requiere ar");
    assert!(archivado.success(), "Falló el archivo de la biblioteca");

    println!("cargo::rerun-if-changed=c/inventario.c");
    println!("cargo::rustc-link-search=native={}", salida.display());
    println!("cargo::rustc-link-lib=static=inventario");
}
```

**Archivo** `c/inventario.c`

```c
#include <stdint.h>

typedef struct {
    uint32_t cajas;
    uint32_t unidades_por_caja;
} Lote;

uint64_t contar_lote(const char *codigo, Lote lote) {
    if (codigo[0] == '\0') {
        return 0;
    }
    return (uint64_t) lote.cajas * lote.unidades_por_caja;
}
```

**Archivo** `src/main.rs`

```rust
use std::ffi::{CStr, CString, c_char};

#[repr(C)]
struct Lote {
    cajas: u32,
    unidades_por_caja: u32,
}

unsafe extern "C" {
    fn contar_lote(codigo: *const c_char, lote: Lote) -> u64;
}

fn contar_unidades(codigo: &CStr, cajas: u32, unidades_por_caja: u32) -> u64 {
    let lote = Lote { cajas, unidades_por_caja };
    // SAFETY: Lote y los tipos enteros coinciden con la firma C.
    // codigo vive toda la llamada y C solo lee su primer byte sin guardar el puntero.
    unsafe { contar_lote(codigo.as_ptr(), lote) }
}

fn main() {
    let codigo = CString::new("CAJA-04").unwrap();
    let unidades = contar_unidades(codigo.as_c_str(), 4, 6);
    println!("Unidades de {}: {unidades}", codigo.to_str().unwrap());
}
```

```bash
cargo run --quiet --offline
```

La función C recibe el código del lote y su estructura. La envoltura garantiza que el código siga disponible para la lectura y devuelve el total de unidades.

**Resultado esperado** "Unidades de CAJA-04: 24\n"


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
- [Paquetes y crates](https://doc.rust-lang.org/book/ch07-01-packages-and-crates.html)
- [Módulos e importaciones](https://doc.rust-lang.org/book/ch07-02-defining-modules-to-control-scope-and-privacy.html)
- [Cargo.toml y Cargo.lock](https://doc.rust-lang.org/cargo/guide/cargo-toml-vs-cargo-lock.html)
- [Tipos genéricos](https://doc.rust-lang.org/book/ch10-01-syntax.html)
- [Traits](https://doc.rust-lang.org/book/ch10-02-traits.html)
- [Lifetimes](https://doc.rust-lang.org/book/ch10-03-lifetime-syntax.html)
- [Closures](https://doc.rust-lang.org/book/ch13-01-closures.html)
- [Iteradores](https://doc.rust-lang.org/book/ch13-02-iterators.html)
- [Organización de pruebas](https://doc.rust-lang.org/book/ch11-03-test-organization.html)
- [cargo test](https://doc.rust-lang.org/cargo/commands/cargo-test.html)
- [Pruebas de documentación](https://doc.rust-lang.org/rustdoc/write-documentation/documentation-tests.html)
- [Hilos y join](https://doc.rust-lang.org/book/ch16-01-threads.html)
- [Hilos con alcance](https://doc.rust-lang.org/std/thread/fn.scope.html)
- [Canales mpsc](https://doc.rust-lang.org/std/sync/mpsc/)
- [Estado compartido](https://doc.rust-lang.org/book/ch16-03-shared-state.html)
- [Send y Sync](https://doc.rust-lang.org/book/ch16-04-extensible-concurrency-sync-and-send.html)
- [Órdenes de memoria atómicas](https://doc.rust-lang.org/std/sync/atomic/enum.Ordering.html)
- [Disponibilidad de la biblioteca estándar en WASIp1](https://doc.rust-lang.org/rustc/platform-support/wasm32-wasip1.html)
- [Futuros y sintaxis async](https://doc.rust-lang.org/book/ch17-01-futures-and-syntax.html)
- [Protocolo de Future y poll](https://doc.rust-lang.org/std/future/trait.Future.html)
- [Task Wake y Waker](https://doc.rust-lang.org/std/task/trait.Wake.html)
- [Pin y direcciones estables](https://doc.rust-lang.org/std/pin/)
- [Diagnóstico E0728](https://doc.rust-lang.org/error_codes/E0728.html)
- [Tutorial async de Tokio](https://tokio.rs/tokio/tutorial/async)
- [Macros declarativas y reglas de higiene](https://doc.rust-lang.org/reference/macros-by-example.html)
- [Macros procedimentales](https://doc.rust-lang.org/reference/procedural-macros.html)
- [Fragmentos de macros en edición 2024](https://doc.rust-lang.org/edition-guide/rust-2024/macro-fragment-specifiers.html)
- [Diagnóstico E0308](https://doc.rust-lang.org/error_codes/E0308.html)
- [Unsafe Rust](https://doc.rust-lang.org/book/ch20-01-unsafe-rust.html)
- [Operaciones unsafe en Rust 2024](https://doc.rust-lang.org/edition-guide/rust-2024/unsafe-op-in-unsafe-fn.html)
- [Bloques extern y ABI](https://doc.rust-lang.org/reference/items/external-blocks.html)
- [Disposición de tipos y repr(C)](https://doc.rust-lang.org/reference/type-layout.html#the-c-representation)
- [CString](https://doc.rust-lang.org/std/ffi/struct.CString.html)
- [Scripts de compilación de Cargo](https://doc.rust-lang.org/cargo/reference/build-scripts.html)

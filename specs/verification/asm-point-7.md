# ASM x86/x64 · Punto 7. Entrada/salida Linux

Se añadieron 11 fichas con 12 ejemplos. ASM suma 134 fichas. Cada ejemplo identifica el perfil ELF64 o ELF32 y muestra sus comandos de ensamblado, enlace y ejecución local. [SDD](../asm-sdd.md#7-secuencia-de-entregas-y-tdd) · [Fuente editorial](../asm.md)

| Caso | Resultado esperado |
| --- | --- |
| Saludo en dos perfiles | ELF64 usa `SYSCALL` con la ABI Linux x86-64. ELF32 usa `INT 0x80` con la ABI Linux i386. Los dos escriben `Hola, ASM\n` y terminan con estado 0. |
| Longitud, EOF y estado | `write` transfiere cuatro bytes de un bloque de siete. `read` procesa solo los tres bytes recibidos o detecta EOF al leer de `/dev/null`. El ejemplo de `exit` devuelve 42. |
| Errores y archivos | Un descriptor inválido devuelve `-EBADF`. La escritura completa conserva el avance y reintenta `EINTR`. Un archivo local se abre, lee y cierra. Un archivo ausente retorna estado 1. |
| Conversión decimal | El mínimo de 64 bits se convierte a texto. La lectura acepta ambos extremos de 64 bits, distingue formato inválido y detecta los valores fuera de rango. |
| Consola | La secuencia emitida selecciona verde, escribe `OK` y restaura los atributos. La receta permite inspeccionar los bytes redirigidos. |

La clase ELF por sí sola no acredita la ejecución i386. Esa prueba requiere un kernel Linux compatible con IA-32. El caso de prueba primero valida la cabecera y distingue un rechazo de formato al iniciar. [ABI de llamadas al sistema en Linux](https://man7.org/linux/man-pages/man2/syscall.2.html) · [Parámetro del kernel para IA-32](https://www.kernel.org/doc/html/v6.17/admin-guide/kernel-parameters.html)

## Evidencia TDD

- Rojo. Las dos pruebas nuevas fallaron por ausencia del grupo y del ejemplo ELF64.
- Verde. Pasaron las 14 pruebas de contenido. Comprueban las rutas y alias, perfiles, registros, límites y comandos de ejemplo. El generador cotejó las 134 fichas y pasaron los chequeos de tipos.
- Las 543 pruebas de código quedaron verificadas. Pasaron 540 en la primera ejecución. Las tres que se detuvieron con `ENOSPC` pasaron en un reintento secuencial al terminar el build.
- `bash -n` verificó la sintaxis de las 12 recetas.
- Apple Clang 21.0.0 ensambló equivalentes de los 12 ejemplos a 11 objetos ELF64 y uno ELF32. `llvm-objdump` confirmó los opcodes `0f 05` y `cd 80`, los bytes del saludo en ambos perfiles y los bytes de las secuencias de consola.
- `npm run test:asm` se omitió por plataforma en macOS arm64. La ejecución real de ambos perfiles con NASM, GNU ld y GDB queda pendiente en el flujo [Verificar ASM nativo](../../.github/workflows/asm-native.yml).
- `npm run build:ui` compiló cliente y servidor. La generación estática se completó al repetirla con `DOCUSAURUS_SKIP_BUNDLING=true` después de `ENOSPC`. Se comprobaron las 134 fichas de ASM renderizadas entre las 5378 rutas del sitemap.
- Chromium aprobó los 56 casos de ASM y del catálogo de Lenguajes en los siete tamaños en 121 s. El servidor estático reutilizó el build desde la terminal del usuario porque la sandbox devolvió `EPERM` al abrir el puerto. Las comparaciones visuales coincidieron con las referencias existentes.

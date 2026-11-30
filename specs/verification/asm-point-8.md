# ASM x86/x64 · Punto 8. ABI e interoperabilidad con C

Se añadieron diez fichas y diez ejemplos. ASM suma 144 fichas. Los ejemplos con dos archivos muestran el código C y NASM y sus nombres exactos en una sola ficha. Los perfiles ELF64 y ELF32 declaran las herramientas adicionales de C cuando hacen falta. [SDD](../asm-sdd.md#7-secuencia-de-entregas-y-tdd) · [Fuente editorial](../asm.md)

| Caso | Resultado esperado |
| --- | --- |
| Argumentos y pila | Los seis primeros enteros pasan por registros. El séptimo y el octavo llegan a `[RSP + 8]` y `[RSP + 16]`. El ejemplo de ocho enteros suma 36 y recupera la pila original. La hoja lee 42 de la red zone. |
| Registros preservados | Un arnés C verifica `RBX`, `RBP`, `R12`–`R15` y `RSP`. La prueba de `sum_i32` compara cada registro preservado y la posición de la pila al retornar a C. |
| Llamadas en ambos sentidos | C obtiene de `sum_i32` los resultados 19, 0, 2147483646 y 2147483648. NASM llama a C con 6, recibe 42 y retorna estado 0. |
| Variádicas | Las llamadas a `printf` usan `AL = 0` para los argumentos enteros y `AL = 1` para el `double` en `XMM0`. `RSP módulo 16` es 0 antes de cada llamada. |
| cdecl y GCC | ELF32 lee sus argumentos de la pila y devuelve 7 y −7 por `EAX`. En x86-64, `gcc -S -masm=intel` permite localizar la llamada al símbolo NASM. |

Las recetas usan la ABI System V para cada arquitectura. La variante C de i386 requiere GCC con soporte multilib, bibliotecas de desarrollo de 32 bits y un kernel Linux compatible con IA-32. [System V AMD64](https://gitlab.com/x86-psABIs/x86-64-ABI) · [System V i386](https://gitlab.com/x86-psABIs/i386-ABI) · [Opciones x86 de GCC](https://gcc.gnu.org/onlinedocs/gcc/x86-Options.html)

## Evidencia TDD

- Rojo. Las dos pruebas nuevas fallaron por ausencia del grupo y del ejemplo de suma desde C.
- Verde. Pasaron las 16 pruebas de contenido. Se comprueban las rutas, los perfiles, los argumentos, los límites, las salidas y la validación del nombre y bloque del archivo C.
- Pasaron los chequeos de tipos y `npm run prepare:asm -- --check`. El build generó las 144 fichas de ASM entre las 5388 rutas del sitemap. También se confirmó que la ficha de `sum_i32` sirve los bloques NASM y C con sus nombres y comandos.
- Pasaron las 545 pruebas de código con `node --experimental-strip-types --test --test-concurrency=2 tests/*.test.ts tests/*.test.mjs`.
- `bash -n` verificó las diez recetas. Apple Clang 21.0.0 ensambló equivalentes de los diez ejemplos a objetos ELF y verificó la sintaxis de los seis archivos C en macOS arm64. En los objetos se observaron las dos relocaciones a `printf`, los accesos cdecl y la extensión con signo de `sum_i32`.
- `npm run test:asm` se omitió en macOS arm64. El flujo [Verificar ASM nativo](../../.github/workflows/asm-native.yml) se inicia en Ubuntu x86-64 con los pushes a `main` que afectan las fuentes o dependencias de la prueba. Instala GCC con multilib para comprobar también cdecl en ELF32. La primera corrida del punto 8 queda pendiente del push.
- Chromium aprobó los 63 casos de ASM y del catálogo de Lenguajes en los siete tamaños en 161 s. La corrida reutilizó el build con el servidor estático desde la terminal del usuario. Se verificaron ambos archivos, la receta de GCC y el resultado de `sum_i32` en el lector. Las capturas coincidieron con las referencias existentes.

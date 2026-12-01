# ASM x86/x64 · Punto 12. Punto flotante y SIMD

El catálogo suma 174 fichas. Este punto añade 12 fichas de punto flotante y 9 de SIMD, con una receta local por ficha. [SDD](../asm-sdd.md#7-secuencia-de-entregas-y-tdd) · [Fuente editorial](../asm.md#punto-flotante)

| Caso | Resultado que comprueba la receta |
| --- | --- |
| Binary64 | La suma de 1.5 y 2.25 da 3.75. Los ceros con signo comparan iguales y difieren en un bit. |
| NaN y redondeo | Un NaN silencioso produce `PF=ZF=CF=1`. El redondeo al par convierte 2.5 y 3.5 a 2 y 4. |
| Pila x87 | Las dieciséis llamadas almacenan 3.75. Tras cada llamada, TOP vuelve a 0 y los indicadores de fallo de pila y operación inválida quedan apagados. |
| Tolerancia | El error absoluto de la suma de 0.1 y 0.2 frente a 0.3 cabe en `1e-12`. Un margen de `1e-20` y una comparación desordenada dan estado 1. |
| Carriles y cola | PADDD conserva cada resultado módulo 2³². El recorrido de seis elementos comprueba los dos de la cola, los marcadores de frontera y la longitud cero con punteros nulos. |
| AVX y AVX2 | La guarda comprueba AVX, OSXSAVE, XCR0 y, para AVX2, la hoja 7 y su bit de capacidad. Estado 0 indica que pasó la ruta AVX o AVX2. Estado 77 indica que faltan capacidades. En la receta de AVX2, el estado 77 también certifica la suma por SSE2. |

## TDD y verificación

- Rojo. Fallaron el inventario de las 21 rutas y el contrato de las fichas de NaN, ceros, TOP y YMM porque faltaba el bloque. Verde. Pasaron las mismas comprobaciones con los dos grupos, las rutas y la búsqueda de XGETBV.
- En macOS arm64 se ensamblaron y enlazaron las 21 recetas. Se usó NASM 3.00 del [toolchain fijado](asm-point-9.md) para 19 y el ensamblador integrado de Apple Clang 21.0.0 para dos, con LLD 23.1.1. El NASM fijado rechaza las instrucciones AVX y AVX2. Para comprobar esos dos archivos con Clang se adaptaron las directivas y la sintaxis RIP a GAS Intel, conservando las instrucciones y operandos.
- Blink ejecutó 17 de las 21 recetas, incluidas las rutas de estado 77 de AVX y AVX2. Pasaron seis variantes de capacidades ausentes y cuatro controles de resultados incorrectos. En las cuatro recetas x87 y la variante que provoca una fuga de pila, Blink devolvió SIGILL en `FNINIT`. La rama con instrucciones YMM espera una prueba en un entorno x86-64 que anuncie soporte completo. [Intel SDM, volumen 1, detección de AVX](https://cdrdv2-public.intel.com/843827/253665-sdm-vol-1-dec-24.pdf#page=359)
- `npm run test:asm` omite la suite nativa en macOS arm64. En el próximo push a `main`, el [workflow de ASM](../../.github/workflows/asm-native.yml) ejecutará las recetas en Ubuntu x86-64 y cotejará la rama elegida con las capacidades que reporta GCC. En las variantes de prueba, `UD2` detecta un acceso prematuro a instrucciones condicionadas por la guarda.
- Pasaron las 567 pruebas de código, ambos chequeos de tipos y `npm run prepare:asm -- --check`. `npm run build:ui -- --no-minify` generó las 174 rutas de ASM. Se cotejaron las 21 recetas del bloque en los archivos HTML.
- `npm run test:ui:asm -- --list` encontró 105 casos en siete tamaños. El puerto local devolvió `EPERM`. Al intentar servir los archivos mediante interceptación de Playwright, Chromium se cerró con `MachPortRendezvous: Permission denied (1100)`. Sigue pendiente la comparación visual.

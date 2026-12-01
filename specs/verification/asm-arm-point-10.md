# ASM ARM · Punto 10. AArch64 y proyectos locales

B5 añade 29 fichas y 29 recetas locales en tres grupos. El catálogo de ASM ARM suma 186 fichas. Las recetas identifican el perfil ARMv8‑A A64, el entorno Linux AArch64 y el resultado observable de cada ejecución. [Temario](../asm-arm.md) · [Secuencia del SDD](../asm-arm-sdd.md#7-secuencia-de-entregas-y-tdd)

| Grupo | Fichas | Ejercicios |
| --- | ---: | --- |
| AArch64: registros e instrucciones | 11 | Vistas X/W, NZCV, inmediatos, aritmética, máscaras, selecciones y saltos |
| AArch64: memoria y ABI | 10 | Cargas por ancho, extensión, ADRP, pila, llamadas, argumentos y C |
| Linux AArch64 | 8 | ELF64, syscalls, QEMU y biblioteca de estadísticas ASM+C |

La ficha de C devuelve e imprime **9007199254741005** desde un valor `uint64_t`. Esa salida permite detectar una conversión con pérdida a `Number`. El ZIP de estadísticas comparte byte por byte el `main.c` del proyecto ARM32. La versión A64 comprueba el vector normal, el vacío y el unitario, la alineación de SP y la preservación de X19–X29. El arnés compara también la mitad alta de X19. [Convenio AAPCS64](https://github.com/ARM-software/abi-aa/blob/main/aapcs64/aapcs64.rst) · [Proyecto ARM64](../../docs/lenguajes/asm-arm/linux-aarch64/proyecto-a64.mdx)

Las recetas Linux usan X8 para el número de syscall y X0 para el primer argumento y el retorno. `read`, `write` y `exit` usan 63, 64 y 93. El código de salida se usa para valores pequeños y comprobaciones. Las recetas que deben mostrar un entero completo escriben sus dígitos en stdout. [Tabla de syscalls de Linux](https://github.com/torvalds/linux/blob/master/include/uapi/asm-generic/unistd.h)

## Evidencia

- Las pruebas rojas detectaron la ausencia de los grupos G20–G22, la aceptación de fuente A32 rotulada A64 y la falta de la receta de entero exacto y su proyecto. El parser exige `.arch armv8-a` para este perfil. El generador cotejó las 186 fichas y empacó los archivos del ZIP con el mismo contenido de la receta.
- En macOS arm64, `npm run test:asm-arm:assemble` pasó 250 comprobaciones con Apple Clang 21.0.0, LLD 23.1.1 y QtARMSim 2.0.4. Clang y LLD generaron las 29 recetas B5 como ELF64 AArch64 y detectaron el error de enlace por símbolo ausente.
- Una prueba local con Unicorn AArch64 compilado a Wasm ejecutó los 29 ELF64 con un modelo acotado de `read`, `write` y `exit`. Observó el entero exacto, el resultado 12 del proyecto y los fallos esperados al cambiar el ancho, el signo, `b.eq`, la alineación o la restauración de X19 y SP. Para `read` comprobó también EOF, el límite de ocho bytes y la conservación de un byte cero.
- El build público generó las 186 rutas de ASM ARM. La auditoría de los 29 HTML A64 comprobó las recetas locales y el ZIP servido coincidió con el del generador. Pasaron los 35 casos de Playwright en siete tamaños de Chromium, con las referencias visuales existentes.
- Pasaron las 590 pruebas de código y los chequeos de tipos de la aplicación y de las pruebas.
- El workflow nativo instala GNU para ARM32 y AArch64 y ejecuta las mismas recetas con QEMU en Ubuntu. Verifica el estado, stdout, ELF64, las reubicaciones ADRP/ADD, la traza de `exit` y `make test`. Esa corrida queda pendiente en Linux. [Workflow nativo](../../.github/workflows/asm-arm-native.yml) · [QEMU en modo usuario](https://www.qemu.org/docs/master/user/main.html)

Las fichas B5 se ejecutan en el entorno del lector. El perfil A64 de navegador corresponde al punto 11.

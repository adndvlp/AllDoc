# ASM x86/x64 · Punto 15. Práctica por familias

Cuatro fichas se suman a Hello64 en el panel ASM. Cada receta abre su propio `main.asm` y conserva un borrador independiente. Hello64 conserva la clave de los borradores existentes. Los comandos locales y los ZIP siguen disponibles en las fichas. [SDD](../asm-sdd.md#7-secuencia-de-entregas-y-tdd) · [Recetas del editor](../../src/practice/adapters/asm/examples.ts)

| Receta ELF64 | Resultado inicial | Resultado tras editar |
| --- | --- | --- |
| `write` con longitud explícita | `ABCD`, estado 0 | `ABCDxyz`, estado 0 |
| Macro NASM de dos argumentos | Estado 12 | Estado 16 |
| Suma y comparación de cuatro carriles SSE2 | Estado 0 | Estado 1 al cambiar el último carril |
| Informe de un vector | `n=6 sum=19 min=-7 max=12` | `n=0 sum=0 min=NA max=NA` |

El generador exige NASM para ELF64, un solo archivo `main.asm` y un resultado de salida o estado para las recetas del panel. La selección cubre las instrucciones de los ejercicios de la tabla. Los ejemplos que dependen de stdin, archivos, C, GDB, x87 o AVX conservan su receta local. [Validador de recetas](../../scripts/lib/asm-notes.mjs) · [Oráculos y ediciones](../../scripts/lib/asm-family-cases.ts)

## ELF32 e i386

El ensayo ensambló el saludo y una edición del texto con NASM 3.00. Los dos objetos y los dos ejecutables fueron ELF32 little-endian para Intel 80386. Los hashes del código, del objeto y del ejecutable cambiaron. Blink rechazó el original y la edición durante la carga con estado 127. i386 queda disponible mediante los comandos de Linux de las fichas. La prueba se ejecutó en macOS arm64 con LLD 23.1.1, los bytes fijados de Blink y NASM y la red deshabilitada para el motor. [Ensayo ELF64 e i386](../../scripts/probe-asm-abi.mjs)

## Verificación

- Rojo. La prueba de semillas y borradores falló al resolver `entrada-salida/write`, que devolvía un contexto vacío. Verde. La misma prueba encuentra las cuatro fichas y comprueba sus semillas e identidades de almacenamiento. [Prueba de práctica](../../tests/asm-practice.test.ts)
- Blink ejecutó las ocho revisiones ELF64 en Node con NASM 3.00 y LLD 23.1.1. Se compararon stdout, stderr y estado de salida y se comprobó el cambio de los tres hashes. El mismo ensayo coteja los resultados con ejecución nativa en Linux x86-64 cuando el kernel admite el formato. El informe local se guarda en `tmp/asm-browser-probe/abi-report.json`.
- El workflow mide las cuatro familias con el GNU ld fijado en Chromium, Firefox y WebKit. Ejecuta las semillas y las ediciones offline y comprueba el cambio del ELF. `ASM-02` también comprueba los resultados en el panel real. El CI de despliegue exige que pase en Firefox y WebKit antes de publicar. [Prueba del motor](../../scripts/probe-asm-browser.mjs) · [Prueba del panel](../../tests/cross-browser/practice-smoke.spec.ts) · [Workflow de despliegue](../../.github/workflows/deploy.yml)
- Pasaron las 572 pruebas de código, los tipos de aplicación y pruebas y el cotejo de las 196 fichas. El build estático generó las 196 rutas de ASM tras aumentar el límite de memoria de Node a 4 GiB. El descubrimiento de Playwright encontró 119 casos de ASM y navegación en Chromium. El filtro del workflow encontró 16 casos en los cuatro proyectos de Firefox y WebKit.
- En esta sesión el puerto local devolvió `EPERM` y Chromium se cerró al arrancar con `MachPortRendezvous: Permission denied (1100)`. El resultado web con GNU ld queda pendiente de la ejecución en CI.

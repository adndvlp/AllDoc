# ASM x86/x64 · Punto 5. Control de flujo y pila

Se añadieron 15 fichas de Comparaciones y control de flujo y nueve de Pila y subrutinas, en el orden del [SDD](../asm-sdd.md#2-temario-y-dependencias). ASM suma 104 fichas. El nuevo bloque contiene 27 ejemplos. [Fuente editorial](../asm.md)

| Caso | Resultado esperado |
| --- | --- |
| Igualdad y extremos | JE y JNE distinguen igualdad y desigualdad. Con el mismo CMP, JL interpreta `0x80000000` como menor que `0x7fffffff` y JA como mayor. |
| Ramas y bucles | Se comprueban las dos ramas de if/else, cero y tres como límites de while/do-while y la suma 6 del intervalo `[0, 4)`. LOOP comienza con un contador positivo y se verifica la diferencia de RCX y ECX. |
| Tabla de saltos | El índice 1 elige el resultado 20. El índice -1 elige el resultado 99 antes de acceder a la tabla. |
| CALL, RET y marcos | Las llamadas anidadas devuelven 42, el residuo de RSP módulo 16 es 8 al entrar a la subrutina interior y el llamador recupera su RSP. RET vuelve a la dirección guardada y los marcos restauran RBP. |
| Preservación y recursión | El caso base devuelve 1 para 0 y la recursión devuelve 120 para 5. RBX y la cima de la pila se recuperan después de las llamadas. |

Las fichas siguen el Intel SDM revisión 093 y usan la ABI System V AMD64 para la alineación de la pila y la preservación de registros. [Intel SDM](https://www.intel.com/content/www/us/en/developer/articles/technical/intel-sdm.html) · [ABI System V AMD64](https://gitlab.com/x86-psABIs/x86-64-ABI) · [Registros en GDB](https://sourceware.org/gdb/current/onlinedocs/gdb.html/Registers.html)

## Evidencia TDD

- Rojo. `node --test tests/asm-foundation.test.mjs` falló en las dos pruebas nuevas por ausencia de ambos grupos y el ejemplo de igualdad.
- Verde. Las mismas aserciones pasaron con las 24 fichas generadas. Comprueban el orden, las rutas, la búsqueda, los saltos, los límites y el contrato de los ejemplos de subrutinas.
- `npm run prepare:asm -- --check` cotejó las 104 fichas. Pasaron los chequeos de tipos de aplicación y pruebas.
- Pasaron las 539 pruebas de código con `node --experimental-strip-types --test --test-concurrency=2 tests/*.test.ts tests/*.test.mjs`. La concurrencia se redujo por el espacio disponible.
- Apple Clang 21.0.0 ensambló equivalentes de los 27 ejemplos a objetos ELF x86-64. `llvm-objdump` confirmó las instrucciones de control y pila en diez ejemplos. En ambas tablas de saltos se leyeron los tres desplazamientos de 32 bits y cada uno apuntó a su etiqueta.
- `npm run test:asm` usa los ejemplos publicados para comprobar los resultados, los flags, el retorno, la alineación y los registros preservados. Se omitió por plataforma en macOS arm64. La ejecución nativa sigue pendiente en Ubuntu x86-64 mediante [Verificar ASM nativo](../../.github/workflows/asm-native.yml).
- `npm run build:ui` compiló cliente y servidor con Node 26.0.0 y Docusaurus 3.10.2. El primer intento se interrumpió durante la generación estática con poco espacio disponible. El reintento con `DOCUSAURUS_SKIP_BUNDLING=true` y `DOCUSAURUS_SSR_CONCURRENCY=4` reutilizó la compilación y terminó. Las 104 fichas de ASM se renderizaron y figuran entre las 5348 rutas canónicas del sitemap.
- `PLAYWRIGHT_SKIP_BUILD=1 npm run test:ui:asm -- -g 'asm:|entrada de Lenguajes:' --update-snapshots=changed` pasó los 42 casos en 97,5 s. El recorrido de saltos con y sin signo y factorial pasó en los siete tamaños. La captura actualizada de Lenguajes en celular pequeño se revisó con las 104 fichas de ASM.

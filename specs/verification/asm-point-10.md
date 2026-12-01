# ASM x86/x64 · Punto 10. Primer programa en el panel

La ficha **Herramientas → Primer programa** abre el ejemplo Hello64 editable con NASM 3.00, GNU ld 2.43.1 y Blink. **Probar este ejemplo** recupera el borrador de `main.asm` y enfoca el editor. **Ejecutar** y su atajo procesan el archivo completo. La ficha conserva los comandos de ejecución local. [SDD](../asm-sdd.md#6-integración-con-el-editor-de-alldoc) · [Fuente](../asm.md#primer-programa)

## Motor y publicación

El frame de ASM usa el origen aislado de práctica y una CSP específica. Lee el inventario del toolchain y verifica los SHA-256 de los recursos antes de crear un Worker. El Worker envía fases de ensamblado, enlace y ejecución, con stdout, stderr, estado de salida y diagnóstico con línea cuando existe. Cada resultado conserva la identidad de la revisión del editor.

El motor usa una instancia nueva de Blink para cada ejecución y limita la fuente y la salida a 64 KiB cada una, la memoria lineal a 128 MiB y los archivos temporales a 8 MiB. Cancelar termina el Worker y conserva los recursos verificados en su frame. Se puede volver a ejecutar sin red dentro de esa misma sesión.

El build de publicación exige GNU ld 2.43.1 compilado desde el archivo fuente verificado. El manifiesto entrega el hash y la URL del archivo fuente, y las versiones de compilador y musl empleadas. [Receta fijada de GNU ld](../../scripts/lib/asm-browser-build-linker.sh) · [Procedencia del toolchain](asm-point-9.md#artefactos-y-procedencia) · [Cabeceras de Workers Static Assets](https://developers.cloudflare.com/workers/static-assets/headers/)

## Verificación

- Rojo. Las pruebas de Hello64 y del puente fallaron al resolver un perfil ausente y al rechazar `main.asm`.
- Verde. Las mismas comprobaciones pasan e incluyen ubicación del diagnóstico, revisión de salida, ámbito de etiquetas, sugerencias y rechazo de archivos extra, selecciones y exceso de tamaño.
- Pasaron las 555 pruebas de código, los dos chequeos de tipos y la compilación del sitio y del runtime local. El runtime verificó la CSP del frame de ASM. La preparación para publicar exige el binario acreditado de GNU ld.
- `npm run probe:asm:browser -- --node` ejecutó NASM y Blink con los binarios fijados en macOS arm64. Ese recorrido usa un ELF directo de NASM.
- `ASM-01` comprueba carga diferida, edición, salida real, diagnóstico, ejecución del archivo completo, cancelación y recuperación offline, persistencia y fallback de MOV. El workflow lo ejecuta con las regresiones de SQL y Rust en Firefox y WebKit, en proyectos estrechos y de escritorio. El intento local se detuvo en preflight porque faltan los binarios de ambos navegadores. [Prueba de navegador](../../tests/cross-browser/practice-smoke.spec.ts) · [Workflow](../../.github/workflows/asm-browser-probe.yml)

# ASM ARM · Punto 7. Vista previa local del panel A32

La ficha de ADD abre el panel de práctica de AllDoc con el ejemplo **Sumar en ARM1176**. Usa un solo archivo `main.s` y un borrador propio. El botón y el atajo ensamblan el archivo completo. El resultado muestra r0, PC y NZCV en decimal y hexadecimal. Los diagnósticos de GNU as incluyen el archivo y la línea cuando el ensamblador los indica. [Ficha de ADD](../../docs/lenguajes/asm-arm/aritmetica/add.mdx) · [SDD](../asm-arm-sdd.md#7-secuencia-de-entregas-y-tdd)

La vista previa usa dos orígenes locales. El sitio habilita el ejercicio por configuración de build. El entorno aislado exige el informe aprobado del ensayo A32 y verifica los hashes de los archivos y del puente C antes de preparar el manifiesto. El iframe autentica el origen de la app y carga los recursos en su propio origen. El Worker vuelve a crearse desde los bytes cargados si se cancela o reinicia el motor. [Validación de recursos](../../scripts/lib/asm-arm-preview-assets.mjs)

## Verificación

- La prueba roja en Chromium se detuvo al buscar la acción **Probar este ejemplo: Sumar en ARM1176** en el sitio anterior.
- La corrida corregida del prototipo en Ubuntu pasó en Chromium, Firefox y WebKit. La prueba local del prototipo también pasó en nueve series. [GitHub Actions](https://github.com/adndvlp/AllDoc/actions/runs/46608711250) · [Evidencia del prototipo](asm-arm-point-5.md)
- `npm run test:ui:asm-arm:preview` usa los binarios y el informe preparados por el prototipo. Construye la app y el entorno aislado en `tmp/asm-arm-preview` y sirve esos archivos localmente para Playwright. Se puede reutilizar el build de la app con `PLAYWRIGHT_SKIP_BUILD=1`.
- Pasaron ocho casos en macOS arm64 con Chromium 159.0.8154.6, Firefox 159.0 y WebKit 27.2. Chromium se probó también a 320 px. Se verificaron la carga bajo demanda, `r0=12`, el atajo con texto seleccionado, `r0=16` después de editar sin red, el diagnóstico de `main.s:4`, la cancelación, el reinicio y la persistencia del borrador al volver a la ficha.
- Playwright comprobó el origen separado, la CSP del iframe, el MIME del Wasm y la caché por hash. El manifiesto se sirve con `no-store` y los recursos se solicitan dentro del origen aislado.
- Pasaron 583 pruebas de código y los tipos de la app y las pruebas. El entorno de vista previa pasó las pruebas funcionales de selección en SQL y de edición offline en Rust. La captura `sqlite-result.png` mostró la misma diferencia del sidebar con la vista previa y con el build anterior. Las comparaciones funcionales de filas y valores pasaron en ambos.
- El build público compiló y pasó los 28 casos de `npm run test:ui:asm-arm`. Su HTML ofrece las recetas locales y la prueba del manifiesto de producción comprobó la ausencia de archivos de la vista previa.

## Activación pública

El build habitual conserva las recetas locales. El único ejemplo habilitado en la vista previa es ADD en A32. La publicación queda pendiente de pruebas en iOS y Android, de la licencia del puente C enlazado con Unicorn y de preparar las fuentes y los avisos correspondientes a los binarios publicados. [Revisión de procedencia y distribución](asm-arm-point-5.md#publicación)

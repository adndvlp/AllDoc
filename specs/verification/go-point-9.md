# Go · Punto 9. Editor integrado

12 de diciembre de 2026. Base `142d732`. [SDD de Go](../go-sdd.md#6-integración-con-el-editor-de-alldoc) · [Medición del motor](go-point-8.md)

La vista previa local añade dos recetas B1 verificadas a la práctica contextual. Fundamentos abre «Mostrar un mensaje de inventario» y Salida con fmt abre «Mostrar producto, cantidad y precio». Cada una conserva su borrador de `main.go` en IndexedDB. El código inicial se puede restaurar desde el menú y los pasos de terminal siguen accesibles desde la ficha. [Recetas](../../src/practice/adapters/go/environment.ts) · [Almacén de borradores](../../src/practice/drafts.ts)

Al pulsar «Probar» se abre el panel, se prepara el motor y el editor recibe el foco. Ejecutar y Ctrl/⌘+Enter compilan el archivo entero, incluso con texto seleccionado. El panel muestra las etapas del motor, stdout, stderr y el código de salida del invitado cuando existe. Un diagnóstico con ubicación lleva al editor y usa una columna UTF-16 calculada a partir de los bytes de Go. Al editar, el último resultado queda identificado como anterior a la revisión. [Eventos](../../src/practice/adapters/go/events.ts) · [Editor](../../src/components/PracticePanel/index.tsx)

Las sugerencias cubren palabras reservadas, predeclarados, plantillas de `func main` e `if` y operaciones seleccionadas de `fmt` cuando se importa el paquete. La ayuda del panel muestra Go 1.27.4, el destino WASI y permite consultar la lista de paquetes. Los demás ejercicios conservan las instrucciones de terminal. [Sugerencias](../../src/practice/adapters/go/completion.ts)

Las herramientas se descargan al abrir la práctica. El origen aislado conserva los módulos verificados para las siguientes ejecuciones. Cada etapa tiene su propio Worker, la cancelación lo termina y la próxima revisión usa memoria nueva. El puente valida canal, sesión, orden de la petición y clave del ejemplo. Los recursos se publican bajo un digest en la vista previa y el Worker usa una política sin conexiones de red. [Publicación de recursos](../../scripts/lib/go-runtime-assets.mjs) · [Puente](../../src/practice/adapters/go/bridge.ts)

## Evidencia

Las primeras pruebas fallaron porque faltaba el contexto de Go y el puente rechazaba un `main.go` válido. La primera corrida del panel detectó además que IndexedDB rechazaba la nueva clave. Las aserciones de código pasan con la clave por receta, el archivo único, los límites en bytes, el diagnóstico Unicode, la cancelación y los mensajes fuera de sesión. [Pruebas de código](../../tests/go-practice.test.ts)

Pasaron 86 pruebas de código, los tipos de aplicación y pruebas, la compilación acotada de Docusaurus y el build del runtime. Se cotejaron el SHA-256 y el tamaño de los 20 recursos de Go, la política del Worker y la exclusión del perfil al omitir la vista previa.

Playwright aprobó 26 casos iniciales en macOS 27.0.1 ARM64. Fueron 18 de Go en seis perfiles y ocho regresiones de SQLite y Rust en Chromium. La matriz incluyó Chromium a 320, 390, 768 y 1280 px, Firefox y WebKit en escritorio. La prueba de 320 px también verificó el texto al 200 %, la rotación y la salida del editor con Tab. [Recorridos de navegador](../../tests/ui/go-practice.spec.ts)

La comprobación final repitió el recorrido de Go con las plantillas en Chromium, Firefox y WebKit. También pasaron los dos casos de favoritos y recientes en laptop con la portada de Análisis de datos incluida en el build acotado.

## Vista previa

Con los recursos habituales de práctica preparados, se puede abrir la vista previa local.
```sh
npm run prepare:go:browser
PRACTICE_GO_PREVIEW=1 npm start
```

El servidor exige dos hostnames locales diferentes, igual que el origen aislado de AllDoc. La publicación normal conserva las recetas de Go para terminal. El flujo de CI prepara la vista previa, compila el sitio acotado y comprueba Go, SQLite y Rust. [Workflow de verificación](../../.github/workflows/go-editor.yml)

# C# P6 · Vista previa del editor contextual

La vista previa `PRACTICE_CSHARP_PREVIEW=1` conecta el panel de AllDoc con el Worker de Roslyn aprobado en P5. El build exige dos hostnames locales distintos. La publicación general queda pendiente de verificar el sitio, las cabeceras y los dispositivos previstos. [P5](csharp-point-5.md) · [SDD](../csharp-sdd.md#6-integración-con-el-editor-de-alldoc)

| Ficha | Caso que verifica la vista previa |
| --- | --- |
| Fundamentos · Definición | Saludo, edición de la expresión, ejecución offline y resultado anterior tras un error. |
| Fundamentos · Entrada de consola | Lectura de stdin y argumentos editables, persistencia y cancelación. |
| Fundamentos · Errores | Diagnóstico Roslyn `CS0029` y navegación a `Program.cs`. |
| Operadores · División y resto | Los cinco resultados del ejemplo, incluida la división real. |

El panel compila `Program.cs` completo y guarda el borrador por ejemplo. Muestra stdout, stderr, código de salida y diagnósticos con posiciones físicas en UTF‑16. Los resultados anteriores quedan identificados tras una corrida fallida y los ejemplos con varias fuentes o dependencias conservan su receta local. Las sugerencias iniciales son léxicas.

El build de práctica verifica los hashes de P5 antes de copiar sus binarios. `release.json` apunta a un directorio identificado por el contenido del paquete. El frame valida el origen y usa el `MessagePort` del panel. La política del Worker admite los módulos inventariados y bloquea las conexiones. El cargador prepara los binarios antes de ejecutar código.

En la fase roja fallaron la resolución de los perfiles concretos, la validación de `Program.cs` y la inicialización del contexto. Esas mismas pruebas pasan tras conectar el panel. También se verificaron mensajes de otra sesión, borradores ajenos, coordenadas con CRLF y Unicode, integridad de binarios y regresiones de la sesión compartida.

El workflow **Verificar editor de C#** prepara .NET y los motores de regresión. En P6 ejecutó 15 casos del panel en cinco proyectos de Chromium, Firefox y WebKit, junto con recorridos de SQLite y Rust. El entorno local devolvió `EPERM` al abrir el puerto. [Workflow](../../.github/workflows/csharp-editor.yml)

El commit `c8c6f88` aprobó los 21 casos del editor y sus regresiones en CI. La verificación de apuntes y la prueba aislada de Roslyn también quedaron aprobadas. La verificación física y la publicación general siguen pendientes. [Editor](https://github.com/adndvlp/AllDoc/actions/runs/48764530393) · [Apuntes](https://github.com/adndvlp/AllDoc/actions/runs/48764530479) · [Prototipo](https://github.com/adndvlp/AllDoc/actions/runs/48764530087)

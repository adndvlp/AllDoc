# E2a · Resolución e inicio

Implementado · Node 26.13.1 · Base `327e95d`

- Alcance en src/practice/context.ts, editor-bootstrap.ts y src/components/PracticeProvider.
- La prueba desacopla el identificador del perfil de la tecnología y compara el estado inicial.
- `node --experimental-strip-types --test tests/content-practice.test.mjs`. El proveedor resuelve disponibilidad, archivo inicial y perfil sin perder la clave histórica.
- Restaurar resolución e inicio conjuntamente con el proveedor anterior.
- Siguiente punto E2b. Consulta [comprobaciones y límites comunes](README.md).

# E2c · Ejecución y ejemplos

Implementado · Node 26.13.1 · Base `327e95d`

- Alcance en src/practice/session-manager.ts y src/practice/providers/.
- Una prueba de proveedor arbitrario detecta el uso implícito del caso SQL.
- `node --experimental-strip-types --test tests/content-practice.test.mjs`. Cada proveedor decide límites, entrada, ejemplo y archivo. La hoja conserva ediciones anteriores.
- Restituir los adaptadores y gestor de sesiones juntos. No borrar borradores.
- Siguiente punto E3. Consulta [comprobaciones y límites comunes](README.md).

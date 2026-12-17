# E4 · SQLite y SQL

[Proveedores](E4.md) · Motor `sqlite-wasm` · Node 26.13.1 · Base `327e95d`

Un ejemplo de SQL tiene dos ubicaciones. El perfil y los datos deben seguir siendo únicos. `sql.ts` conserva la identidad histórica y crea una identidad distinta para cada tecnología con `sqlite-negocio`. La ejecución local usa SQLite. Los dialectos de lectura mantienen su configuración.

Los identificadores de perfil comprobados son `sql-sqlite`.

## Pruebas

Apertura, resultados, errores, regiones del panel, cambios de ejemplo, catálogo, datos de negocio y borradores. La muestra de autoría cubre una tercera tecnología que elige SQLite.

```sh
node --experimental-strip-types --test tests/practice-sqlite.test.ts tests/practice-sql-completion.test.ts tests/sql-navigation.test.ts
npx playwright test tests/ui/sql-business.spec.ts tests/ui/sqlite.spec.ts tests/ui/practice.spec.ts tests/ui/practice-actions.spec.ts tests/ui/practice-storage.spec.ts tests/ui/sql-navigation.spec.ts tests/ui/sql-dialects.spec.ts --project=celular --project=laptop
```

La regresión conjunta de SQL y el editor pasó 125 casos en Chromium. La prueba del separador corresponde a laptop y se omitió en celular. La muestra adicional confirmó la persistencia del favorito y del borrador al cambiar de ubicación.

Los requisitos y los resultados por entorno están en el [registro de verificación](README.md).

## Reversión

Volver a enlazar el adaptador de SQL con su semilla y su clave original en ambas rutas.

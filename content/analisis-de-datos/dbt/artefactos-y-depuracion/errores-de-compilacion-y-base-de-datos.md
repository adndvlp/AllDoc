---
titulo: Errores de compilación y base de datos
orden: 60
busqueda:
  - Errores de compilación y base de datos
  - Provocar un error de referencia (modelo temporal)
plantilla: curso
---

## Explicación

Un error de compilación suele impedir generar SQL; un error de base de datos surge al ejecutar SQL inválido o sin permisos.

## Ejemplo [1] · Provocar un error de referencia (modelo temporal)

```sql
select * from {{ ref('no_existe') }}
```

Inspeccionar el primer error y el nodo que lo produce.

### Resultado

Error de dependencia al analizar/compilar. Retirar el modelo antes de continuar.

## Para recordar

Inspeccionar el primer error y el nodo que lo produce.

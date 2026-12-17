---
titulo: dbt clone
orden: 40
busqueda:
  - dbt clone
  - Clonar un mart a un entorno aislado
plantilla: curso
---

## Explicación

Crea clones de relaciones elegibles del estado; según adaptador puede usar una vista en vez de clonación física.

## Ejemplo [1] · Clonar un mart a un entorno aislado

```bash
dbt clone --select customer_revenue --state state --target ci
```

No asumir zero-copy en PostgreSQL ni clonar sobre producción.

### Resultado

Si existe target ci distinto y el adaptador admite la operación, aparece una relación en el esquema CI basada en la del estado.

## Para recordar

No asumir zero-copy en PostgreSQL ni clonar sobre producción.

## Nota

Definir ci como copia del perfil dev con schema dbt_ci; usar manifest de una relación existente.

---
titulo: User, Table y Named Stage
orden: 20
busqueda:
  - User, Table y Named Stage
  - listar archivos de stages
plantilla: curso
---

## Explicación

@~ identifica el stage del usuario, @%tabla el de una tabla y @nombre un stage con objeto propio.

## Ejemplo [1] · Listar archivos de stages

```sql
LIST @~;
LIST @%ORDERS;
LIST @DEMO_STAGE;
```

### Resultado

Listado de archivos existentes en cada ubicación; vacío si no hay archivos.

## Para recordar

Cada tipo tiene permisos y usos distintos; el named stage puede reutilizarse entre tablas.

## Nota

Crea DEMO_STAGE con la ficha Definición.

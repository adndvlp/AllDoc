---
titulo: Object-Level Security
orden: 40
busqueda:
  - OLS
  - object level security
plantilla: curso
---

## Explicación

OLS restringe acceso a tablas o columnas y sus metadatos para determinados roles de modelo.

## Ejemplo [1] · Proteger coste

1. En modelo de prueba compatible usa una herramienta de modelado que configure OLS; niega acceso a Productos[Costo] para un rol de lector.
2. Prueba consulta de esa columna como lector.

### Resultado

El lector restringido no puede consultar el coste; medidas dependientes pueden fallar si requieren el objeto.

## Para recordar

Ocultar campos en modelo no proporciona seguridad.

## Nota

Requiere entorno compatible y permisos; no es una opción equivalente a RLS en Desktop.

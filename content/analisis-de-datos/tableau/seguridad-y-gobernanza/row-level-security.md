---
titulo: Row-level security
orden: 30
busqueda:
  - RLS
  - user filter
  - username
plantilla: curso
---

## Explicación

Restringe qué filas puede consultar cada usuario mediante una política aplicada a los datos.

## Ejemplo [1] · Restringir región

1. En entorno autorizado añade tabla de asignación Usuario-Region (ejemplo analista_norte → Norte) y configura una política o filtro de usuario basado en USERNAME() según el método del sitio
2. prueba con esa cuenta.

### Resultado

La cuenta autorizada para Norte ve 700, no Sur.

## Para recordar

No basta con ocultar un selector o un dashboard.

## Nota

Asegura también acceso a fuentes, descargas y edición; no trates un filtro de hoja aislado como protección suficiente.

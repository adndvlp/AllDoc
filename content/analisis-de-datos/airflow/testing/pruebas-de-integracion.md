---
titulo: Pruebas de integración
orden: 70
busqueda:
  - Pruebas de integración
  - Testing y debugging
  - Probar una conexión PostgreSQL
plantilla: curso
---

## Explicación

Verifican conexiones y contratos con servicios reales de prueba, además de la lógica local.

## Ejemplo [1] · Probar una conexión PostgreSQL

1. Crea una base de datos de laboratorio y registra ventas_pg.
2. Ejecuta la ficha PostgresHook con SELECT 42.
3. Comprueba el retorno y el estado.

Si falla, revisa red, autenticación, provider y permisos.

### Resultado

El retorno debe ser 42 y la instancia success.

## Para recordar

Utiliza recursos aislados de producción.

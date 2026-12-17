---
titulo: Semantic Views
orden: 20
busqueda:
  - Semantic Views
  - definir una métrica de ventas consistente
plantilla: curso
---

## Explicación

Una semantic view describe entidades lógicas, relaciones, dimensiones, hechos y métricas de negocio sobre tablas de Snowflake.

## Ejemplo [1] · Definir una métrica de ventas consistente

1. En el editor de semantic views disponible, selecciona ORDERS y CUSTOMERS.
2. Define relación por CUSTOMER_ID y dimensión COUNTRY.
3. Define ventas completadas como suma de AMOUNT para status completed, y valida contra SQL de la ficha de hechos y dimensiones.
4. Guarda la definición y prueba el consumo autorizado.

### Resultado

La métrica por país coincide con Mexico=600, Spain=300, USA=400 si se excluyen países sin ventas; revisa semántica de joins y filtros.

## Para recordar

Una dimensión agrupa; un hecho mide; una métrica define la agregación. La capa no corrige claves duplicadas por sí sola.

## Nota

Usa el editor o sintaxis CREATE SEMANTIC VIEW vigente; requiere permisos y disponibilidad.

---
titulo: Catálogos, esquemas y metadatos
orden: 20
busqueda:
  - catalog
  - schema
  - DESCRIBE
  - Catalog Explorer
plantilla: curso
---

## Explicación

Un catálogo agrupa esquemas; un esquema contiene tablas, vistas y otros objetos. Los comandos SHOW y DESCRIBE consultan su estructura.

## Ejemplo [1] · Encontrar las tablas de práctica

```sql
SHOW TABLES IN alldoc_lab;
```

### Resultado

Aparecen customers, orders, products y order_items, además de los objetos de práctica que hayas creado.

## Para recordar

Usa nombres de tres partes cuando cambies de contexto.

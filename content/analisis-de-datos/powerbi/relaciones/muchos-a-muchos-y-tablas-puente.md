---
titulo: Muchos a muchos y tablas puente
orden: 60
busqueda:
  - many to many
  - bridge table
plantilla: curso
---

## Explicación

Una tabla puente representa asociaciones entre entidades cuando una clave puede tener varios vínculos; controla filtros y duplicaciones.

## Ejemplo [1] · Representar clientes y etiquetas

1. En modelo de prueba crea Etiquetas con A,B y puente con pares (1,A),(1,B),(2,A).
2. Relaciona dimensiones con puente; define propagación controlada hacia hechos para el análisis de etiquetas.

### Resultado

Ana pertenece a dos etiquetas; sumar ventas por etiqueta puede contar su importe dos veces.

## Para recordar

No conectes hechos entre sí sin estudiar el grano.

## Nota

No se modifica el modelo compartido; para diseño completo revisa guía many-to-many.

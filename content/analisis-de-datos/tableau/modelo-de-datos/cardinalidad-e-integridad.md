---
titulo: Cardinalidad e integridad
orden: 40
busqueda:
  - uno a muchos
  - muchos a muchos
  - referential integrity
plantilla: curso
---

## Explicación

Cardinalidad describe cuántas filas pueden corresponder a una clave; integridad referencial indica si hay coincidencias garantizadas.

## Ejemplo [1] · Configurar relación

1. En Edit Relationship > Performance Options, ventas Many, clientes One
2. conserva Some records match si no has validado ambos lados.

### Resultado

La configuración expresa 1:N; C05 no tiene venta.

## Para recordar

No declares All records match sin comprobarlo.

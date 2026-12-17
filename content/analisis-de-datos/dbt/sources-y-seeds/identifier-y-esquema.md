---
titulo: Identifier y esquema
orden: 30
busqueda:
  - Identifier y esquema
  - Declarar un nombre lógico alternativo
plantilla: curso
---

## Explicación

identifier permite usar un nombre lógico diferente al nombre físico de la tabla.

## Ejemplo [1] · Declarar un nombre lógico alternativo

```yaml
sources:
  - name: shop_alt
    schema: raw
    tables:
      - name: purchases
        identifier: orders
```

Cambiar el nombre lógico requiere actualizar source().

### Resultado

source('shop_alt','purchases') apunta a raw.orders.

## Para recordar

Cambiar el nombre lógico requiere actualizar source().

---
titulo: Clientes únicos
orden: 60
busqueda:
  - distinct count
  - unique customers
plantilla: curso
---

## Explicación

Cuenta entidades distintas, no filas repetidas.

## Ejemplo [1] · Clientes con pedidos completados

```excel probar
=ROWS(UNIQUE(FILTER(tSales[customer_id],tSales[status]="completed")))
```

Excluye identificadores vacíos cuando sea necesario.

### Resultado

3\.

## Para recordar

Excluye identificadores vacíos cuando sea necesario.

## Nota

Requiere funciones dinámicas; si no hay coincidencias esta fórmula necesita tratamiento explícito del caso vacío.

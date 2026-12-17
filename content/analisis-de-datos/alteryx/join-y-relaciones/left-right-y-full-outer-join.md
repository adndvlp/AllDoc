---
titulo: LEFT, RIGHT y FULL OUTER JOIN
orden: 30
busqueda:
  - Join y relaciones
  - LEFT, RIGHT y FULL OUTER JOIN
  - Conservar todos los clientes
plantilla: curso
---

## Explicación

Se reconstruyen con Union de los anchors correspondientes, alineando campos por nombre.

## Ejemplo [1] · Conservar todos los clientes

1. Join clientes/pedidos por customer_id; prepara nombres comunes de salida con Select y conecta L y J a Union por nombre.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

### Resultado

9 filas: 8 pedidos y Diego con order_id nulo.

## Para recordar

LEFT usa J+L; RIGHT usa J+R; FULL usa J+L+R.

## Nota

Alinea los campos de L/J y evita columnas duplicadas antes de Union.

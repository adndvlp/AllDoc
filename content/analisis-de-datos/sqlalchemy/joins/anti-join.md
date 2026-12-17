---
titulo: Anti join
orden: 50
busqueda:
  - Anti join
  - Encontrar clientes sin pedidos
plantilla: curso
---

## Explicación

Busca filas de la izquierda sin coincidencia, mediante LEFT JOIN y una clave derecha IS NULL o NOT EXISTS.

## Ejemplo [1] · Encontrar clientes sin pedidos

```python probar
ver(select(clientes.c.nombre).select_from(clientes.outerjoin(pedidos)).where(pedidos.c.id.is_(None)))
```

Comprueba una clave no nula para distinguir falta de coincidencia.

### Resultado · Ver resultado

```text
('nombre',)
[('Eva',)]
```

## Para recordar

Comprueba una clave no nula para distinguir falta de coincidencia.

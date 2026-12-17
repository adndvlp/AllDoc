---
titulo: drop
orden: 40
busqueda:
  - drop
  - quitar columna canal
  - pandas modificar y transformar columnas
plantilla: curso
---

## Explicación

Elimina filas por etiquetas o columnas mediante columns.

## Ejemplo [1] · Quitar columna canal

```python probar
pedidos.drop(columns='canal').head(2)
```

Sin reasignación, el original permanece intacto.

### Resultado · Ver resultado en pandas 2.2.3

```text
   pedido_id  cliente_id      fecha  monto      estado
0        101           1 2026-02-01    100  completado
1        102           2 2026-02-01    200  completado
```

## Para recordar

Sin reasignación, el original permanece intacto.

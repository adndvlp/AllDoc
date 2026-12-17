---
titulo: insert
orden: 50
busqueda:
  - insert
  - insertar moneda en la posición 1
  - pandas modificar y transformar columnas
plantilla: curso
---

## Explicación

Inserta una columna en una posición concreta y modifica el objeto.

## Ejemplo [1] · Insertar moneda en la posición 1

```python probar
tabla = pedidos[['pedido_id','monto']].copy()
tabla.insert(1,'moneda','MXN')
tabla.head(2)
```

Copia antes si quieres preservar el original.

### Resultado · Ver resultado en pandas 2.2.3

```text
   pedido_id moneda  monto
0        101    MXN    100
1        102    MXN    200
```

## Para recordar

Copia antes si quieres preservar el original.

---
titulo: Asignar con loc
orden: 60
busqueda:
  - asignar con loc
  - marcar pedidos grandes
  - pandas modificar y transformar columnas
plantilla: curso
---

## Explicación

loc permite actualizar filas que cumplen una máscara.

## Ejemplo [1] · Marcar pedidos grandes

```python probar
tabla = pedidos.copy()
tabla.loc[tabla['monto'] >= 200,'segmento'] = 'alto'
tabla[['pedido_id','segmento']]
```

Usa una sola operación loc, no selección encadenada.

### Resultado · Ver resultado en pandas 2.2.3

```text
   pedido_id segmento
0        101      NaN
1        102     alto
2        103      NaN
3        104     alto
4        105      NaN
5        106     alto
6        107      NaN
```

## Para recordar

Usa una sola operación loc, no selección encadenada.

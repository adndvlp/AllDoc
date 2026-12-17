---
titulo: assert_frame_equal
orden: 60
busqueda:
  - assert_frame_equal
  - validar una selección esperada
  - pandas validación de datos
plantilla: curso
---

## Explicación

Comprueba que dos DataFrames coinciden y lanza AssertionError si difieren.

## Ejemplo [1] · Validar una selección esperada

```python probar
a = pedidos[['pedido_id','monto']].head(2)
b = pd.DataFrame({'pedido_id':[101,102],'monto':[100,200]})
pd.testing.assert_frame_equal(a,b)
'Validación superada'
```

Útil para pruebas automáticas de transformaciones.

### Resultado · Ver resultado en pandas 2.2.3

```text
Validación superada
```

## Para recordar

Útil para pruebas automáticas de transformaciones.

---
titulo: read_sql
orden: 60
busqueda:
  - read_sql
  - consultar una base sqlite local
  - pandas importar datos
plantilla: curso
---

## Explicación

Ejecuta una consulta SQL y devuelve sus filas como DataFrame.

## Ejemplo [1] · Consultar una base SQLite local

```python probar
with sqlite3.connect(':memory:') as con:
    pedidos[['pedido_id','monto']].to_sql('ventas', con, index=False)
    resultado = pd.read_sql('SELECT * FROM ventas WHERE monto > ? ORDER BY pedido_id', con, params=[200])
resultado
```

Usa parámetros para valores externos, no concatenación de texto.

### Resultado · Ver resultado en pandas 2.2.3

```text
   pedido_id  monto
0        106    300
```

## Para recordar

Usa parámetros para valores externos, no concatenación de texto.

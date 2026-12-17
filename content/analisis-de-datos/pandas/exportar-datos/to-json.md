---
titulo: to_json
orden: 40
busqueda:
  - to_json
  - exportar dos pedidos a json
  - pandas exportar datos
plantilla: curso
---

## Explicación

Serializa datos a JSON con orientaciones distintas; records genera una lista de filas.

## Ejemplo [1] · Exportar dos pedidos a JSON

```python probar
pedidos[['pedido_id','monto']].head(2).to_json(orient='records')
```

Define date_format cuando exportes fechas.

### Resultado · Ver resultado en pandas 2.2.3

```text
[{"pedido_id":101,"monto":100},{"pedido_id":102,"monto":200}]
```

## Para recordar

Define date_format cuando exportes fechas.

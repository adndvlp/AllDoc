---
titulo: join y concat
orden: 10
busqueda:
  - join y concat
  - qué es join y concat
  - cómo usar join y concat en pandas
plantilla: curso
---

## Explicación

join combina principalmente por índice; concat apila objetos por filas o columnas.

## Ejemplo [1] · Añadir país por identificador

```python probar
pedidos[['pedido_id','cliente_id']].join(clientes.set_index('cliente_id')['pais'],on='cliente_id').head(3)
```

Asegura que los índices representen las mismas entidades.

### Resultado · Ver resultado en pandas 2.2.3

```text
   pedido_id  cliente_id pais
0        101           1   MX
1        102           2   MX
2        103           1   MX
```

## Para recordar

merge relaciona claves; concat agrega bloques.

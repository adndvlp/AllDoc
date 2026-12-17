---
titulo: join
orden: 20
busqueda:
  - join
  - añadir país por identificador
  - pandas join y concat
plantilla: curso
---

## Explicación

Combina una tabla con otra usando índices por defecto.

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

Asegura que los índices representen las mismas entidades.

---
titulo: to_csv
orden: 20
busqueda:
  - to_csv
  - generar csv de dos pedidos
  - pandas exportar datos
plantilla: curso
---

## Explicación

Exporta texto delimitado; index=False evita una columna adicional de índice.

## Ejemplo [1] · Generar CSV de dos pedidos

```python probar
pedidos[['pedido_id','monto']].head(2).to_csv(index=False).strip()
```

Especifica separador y codificación si el consumidor los necesita.

### Resultado · Ver resultado en pandas 2.2.3

```text
pedido_id,monto
101,100
102,200
```

## Para recordar

Especifica separador y codificación si el consumidor los necesita.

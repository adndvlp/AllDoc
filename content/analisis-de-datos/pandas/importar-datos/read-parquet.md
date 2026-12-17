---
titulo: read_parquet
orden: 70
busqueda:
  - read_parquet
  - leer dos columnas de parquet
  - pandas importar datos
plantilla: curso
---

## Explicación

Lee un archivo columnar Parquet que conserva tipos con un motor compatible.

## Ejemplo [1] · Leer dos columnas de Parquet

```python
with TemporaryDirectory() as d:
    p = Path(d) / 'ventas.parquet'
    pedidos.to_parquet(p, index=False)
    resultado = pd.read_parquet(p, columns=['pedido_id','monto']).head(2)
resultado
```

Puedes solicitar solo las columnas necesarias.

### Resultado

```text
   pedido_id  monto
0        101    100
1        102    200
```

## Para recordar

Puedes solicitar solo las columnas necesarias.

## Nota

Requiere pyarrow o fastparquet.

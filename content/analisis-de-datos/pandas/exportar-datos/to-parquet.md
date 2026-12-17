---
titulo: to_parquet
orden: 60
busqueda:
  - to_parquet
  - exportar y recuperar montos
  - pandas exportar datos
plantilla: curso
---

## Explicación

Guarda datos en formato columnar, habitualmente comprimido.

## Ejemplo [1] · Exportar y recuperar montos

```python
with TemporaryDirectory() as d:
    p = Path(d)/'montos.parquet'
    pedidos[['pedido_id','monto']].to_parquet(p,index=False)
    resultado = pd.read_parquet(p).shape
resultado
```

Requiere motor Parquet instalado.

### Resultado

```text
(7, 2)
```

## Para recordar

Requiere motor Parquet instalado.

## Nota

Requiere pyarrow o fastparquet.

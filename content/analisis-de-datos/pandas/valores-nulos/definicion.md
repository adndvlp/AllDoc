---
titulo: Valores nulos
orden: 10
busqueda:
  - valores nulos
  - qué es valores nulos
  - cómo usar valores nulos en pandas
plantilla: curso
---

## Explicación

Los datos faltantes pueden representarse mediante None, np.nan, pd.NA o NaT según el tipo.

## Ejemplo [1] · Detectar clientes sin país

```python probar
clientes.loc[clientes['pais'].isna(), ['cliente_id','nombre']]
```

No cuentan ceros ni cadenas vacías como nulos por defecto.

### Resultado · Ver resultado en pandas 2.2.3

```text
   cliente_id nombre
3           4  Pedro
```

## Para recordar

Usa isna(), no igualdad con NaN.

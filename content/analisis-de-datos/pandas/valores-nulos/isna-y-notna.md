---
titulo: isna y notna
orden: 20
busqueda:
  - isna y notna
  - detectar clientes sin país
  - pandas valores nulos
plantilla: curso
---

## Explicación

Identifican valores ausentes o presentes respectivamente.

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

No cuentan ceros ni cadenas vacías como nulos por defecto.

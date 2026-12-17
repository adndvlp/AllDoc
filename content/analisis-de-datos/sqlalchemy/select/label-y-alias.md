---
titulo: label() y alias()
orden: 40
busqueda:
  - label() y alias()
  - Nombrar un importe
plantilla: curso
---

## Explicación

label() nombra una columna calculada; alias() da otro nombre a una tabla o subconsulta.

## Ejemplo [1] · Nombrar un importe

```python probar
p=pedidos.alias("p")
ver(select(p.c.id,p.c.monto.label("importe")).where(p.c.id==101))
```

label modifica la columna del resultado; alias identifica el origen.

### Resultado · Ver resultado

```text
('id', 'importe')
[(101, 100)]
```

## Para recordar

label modifica la columna del resultado; alias identifica el origen.

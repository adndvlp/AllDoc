---
titulo: distinct()
orden: 50
busqueda:
  - distinct()
  - Listar países conocidos
plantilla: curso
---

## Explicación

Select.distinct() elimina duplicados de todas las columnas seleccionadas; distinct(columna) puede usarse dentro de agregados.

## Ejemplo [1] · Listar países conocidos

```python probar
ver(select(clientes.c.pais).where(clientes.c.pais.is_not(None)).distinct().order_by(clientes.c.pais))
```

SELECT DISTINCT de dos columnas deduplica la combinación.

### Resultado · Ver resultado

```text
('pais',)
[('ES',), ('MX',)]
```

## Para recordar

SELECT DISTINCT de dos columnas deduplica la combinación.

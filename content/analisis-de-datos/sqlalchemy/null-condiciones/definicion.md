---
titulo: NULL y condicionales
orden: 10
busqueda:
  - Definición
  - Encontrar clientes sin país
plantilla: curso
---

## Explicación

NULL representa ausencia de valor. Usa is_(None), is_not(None), coalesce(), nullif() y case() para consultas que lo contemplen.

## Ejemplo [1] · Encontrar clientes sin país

```python probar
ver(select(clientes.c.nombre).where(clientes.c.pais.is_(None)))
```

NULL no es cero ni cadena vacía.

### Resultado · Ver resultado

```text
('nombre',)
[('Noa',)]
```

## Para recordar

NULL no es cero ni cadena vacía.

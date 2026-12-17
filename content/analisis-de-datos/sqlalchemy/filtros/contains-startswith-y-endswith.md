---
titulo: contains(), startswith() y endswith()
orden: 80
busqueda:
  - contains(), startswith() y endswith()
  - Buscar productos con prefijo M
plantilla: curso
---

## Explicación

Construyen patrones LIKE para contenido, prefijo y sufijo. autoescape=True trata % y _ de la entrada como caracteres literales.

## Ejemplo [1] · Buscar productos con prefijo M

```python probar
ver(select(productos.c.nombre).where(productos.c.nombre.startswith("M",autoescape=True)))
```

Son expresiones SQL, no métodos str de Python.

### Resultado · Ver resultado

```text
('nombre',)
[('Mouse',)]
```

## Para recordar

Son expresiones SQL, no métodos str de Python.

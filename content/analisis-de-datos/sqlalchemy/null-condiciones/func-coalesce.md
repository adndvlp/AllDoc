---
titulo: func.coalesce()
orden: 30
busqueda:
  - func.coalesce()
  - Mostrar país desconocido
plantilla: curso
---

## Explicación

Devuelve el primer argumento no NULL.

## Ejemplo [1] · Mostrar país desconocido

```python probar
ver(select(clientes.c.nombre,func.coalesce(clientes.c.pais,"Sin país").label("pais")).order_by(clientes.c.id))
```

El reemplazo afecta el resultado, no los datos almacenados.

### Resultado · Ver resultado

```text
('nombre', 'pais')
[('Ana', 'MX'), ('Luis', 'MX'), ('Marta', 'ES'), ('Noa', 'Sin país'), ('Eva', 'ES')]
```

## Para recordar

El reemplazo afecta el resultado, no los datos almacenados.

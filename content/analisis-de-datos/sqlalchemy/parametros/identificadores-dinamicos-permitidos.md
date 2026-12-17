---
titulo: Identificadores dinámicos permitidos
orden: 60
busqueda:
  - Identificadores dinámicos permitidos
  - Ordenar por una columna permitida
plantilla: curso
---

## Explicación

Un mapa de columnas válidas permite construir consultas dinámicas sin interpolar SQL.

## Ejemplo [1] · Ordenar por una columna permitida

```python probar
permitidas = {"nombre":clientes.c.nombre, "id":clientes.c.id}
campo = "nombre"
ver(select(clientes.c.nombre).order_by(permitidas[campo]))
```

Rechaza cualquier nombre que no esté permitido.

### Resultado · Ver resultado

```text
('nombre',)
[('Ana',), ('Eva',), ('Luis',), ('Marta',), ('Noa',)]
```

## Para recordar

Rechaza cualquier nombre que no esté permitido.

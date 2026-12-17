---
titulo: Cliente, servidor y endpoint
orden: 30
busqueda:
  - REST
  - endpoint
  - URL
  - recurso
plantilla: curso
---

## Explicación

Un endpoint es una ruta que ofrece una operación de una API; la URL incluye el esquema, host y ruta.

## Ejemplo [1] · Identificar un recurso

```python probar
u = httpx.URL(BASE + "/pedidos/3")
print(u.scheme, u.host, u.path)
```

La documentación de la API define qué rutas y métodos existen.

### Resultado

`https ventas.example /pedidos/3`.

## Para recordar

La documentación de la API define qué rutas y métodos existen.

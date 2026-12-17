---
titulo: lambda_stmt() y caché de compilación
orden: 40
busqueda:
  - lambda_stmt() y caché de compilación
  - Ejecutar una sentencia reutilizable
plantilla: curso
---

## Explicación

lambda_stmt() ayuda a reutilizar construcciones SQL cuando el perfilado lo justifica. La caché de compilación no almacena resultados de consultas.

## Ejemplo [1] · Ejecutar una sentencia reutilizable

```python probar
s=sa.lambda_stmt(lambda:select(clientes.c.nombre).where(clientes.c.id==bindparam("id")))
valor(s,{"id":2})
```

SQL cacheado no equivale a datos cacheados.

### Resultado · Ver resultado

Luis

## Para recordar

SQL cacheado no equivale a datos cacheados.

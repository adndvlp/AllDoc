---
titulo: Reflection e Inspector
orden: 10
busqueda:
  - Definición
  - Descubrir tablas
plantilla: curso
---

## Explicación

Reflection reconstruye definiciones de tablas existentes desde la base. inspect() permite consultar metadatos sin definir modelos.

## Ejemplo [1] · Descubrir tablas

```python probar
print(sorted(inspect(engine).get_table_names()))
```

Usa reflection cuando la base ya existe.

### Resultado · Ver resultado

['clientes', 'detalles', 'pedidos', 'productos']

## Para recordar

Usa reflection cuando la base ya existe.

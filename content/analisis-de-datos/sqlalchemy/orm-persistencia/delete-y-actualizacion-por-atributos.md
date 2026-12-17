---
titulo: delete() y actualización por atributos
orden: 30
busqueda:
  - delete() y actualización por atributos
  - Eliminar un cliente sin compras
plantilla: curso
---

## Explicación

delete() marca una entidad para eliminación; modificar atributos marca cambios.

## Ejemplo [1] · Eliminar un cliente sin compras

```python probar
with Sesion.begin() as s:
    s.delete(s.get(Cliente,5))
valor(select(func.count()).select_from(clientes))
```

Las relaciones y cascadas pueden alterar qué DML se emite.

### Resultado · Ver resultado

4

## Para recordar

Las relaciones y cascadas pueden alterar qué DML se emite.

## Nota

Requiere la preparación ORM de Datos compartidos.

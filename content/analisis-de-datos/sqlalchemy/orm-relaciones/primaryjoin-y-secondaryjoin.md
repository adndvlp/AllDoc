---
titulo: primaryjoin y secondaryjoin
orden: 80
busqueda:
  - primaryjoin y secondaryjoin
  - Inspeccionar el JOIN inferido
plantilla: curso
---

## Explicación

Permiten especificar condiciones de enlace cuando la inferencia por claves no basta.

## Ejemplo [1] · Inspeccionar el JOIN inferido

```python probar
print(inspect(Cliente).relationships.pedidos.primaryjoin)
```

Las condiciones de carga no son restricciones de integridad.

### Resultado · Ver resultado

clientes.id = pedidos.cliente_id

## Para recordar

Las condiciones de carga no son restricciones de integridad.

## Nota

Requiere la preparación ORM de Datos compartidos.

---
titulo: Funciones de relaciones DAX
orden: 10
busqueda:
  - related
  - relatedtable
  - userelationship
plantilla: curso
---

## Explicación

DAX puede recuperar atributos de dimensiones o modificar relaciones para un cálculo sin cambiar permanentemente el modelo.

## Ejemplo [1] · Traer categoría a una columna

```dax
Categoría del pedido = RELATED(Productos[Categoria])
```

### Resultado

Pedido 1: Tecnologia; pedido 6: Muebles.

## Para recordar

Usa relaciones existentes cuando están correctamente definidas.

## Nota

Nueva columna en Pedidos; normalmente es preferible usar el atributo desde la dimensión.

---
titulo: case()
orden: 50
busqueda:
  - case()
  - Clasificar montos
plantilla: curso
---

## Explicación

Construye CASE WHEN con pares condición y resultado, más else_.

## Ejemplo [1] · Clasificar montos

```python probar
segmento=case((pedidos.c.monto>=200,"Alto"),else_="Bajo")
ver(select(pedidos.c.id,segmento.label("segmento")).order_by(pedidos.c.id))
```

La primera condición verdadera gana.

### Resultado · Ver resultado

```text
('id', 'segmento')
[(101, 'Bajo'), (102, 'Alto'), (103, 'Alto'), (104, 'Bajo'), (105, 'Alto'), (106, 'Bajo'), (107, 'Bajo')]
```

## Para recordar

La primera condición verdadera gana.

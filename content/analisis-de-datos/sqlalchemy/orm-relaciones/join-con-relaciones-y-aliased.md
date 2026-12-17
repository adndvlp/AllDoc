---
titulo: join() con relaciones y aliased()
orden: 50
busqueda:
  - join() con relaciones y aliased()
  - Consultar cliente y pedido por relación
plantilla: curso
---

## Explicación

ORM puede construir joins con atributos relationship. aliased() crea otro rol para una entidad.

## Ejemplo [1] · Consultar cliente y pedido por relación

```python probar
with Session(engine) as s:
    stmt=select(Cliente.nombre,Pedido.id).join(Cliente.pedidos).order_by(Pedido.id)
    print(s.execute(stmt).all())
```

Usa alias cuando una entidad participa varias veces.

### Resultado · Ver resultado

[('Ana', 101), ('Ana', 102), ('Luis', 103), ('Luis', 104), ('Marta', 105), ('Marta', 106), ('Noa', 107)]

## Para recordar

Usa alias cuando una entidad participa varias veces.

## Nota

Requiere la preparación ORM de Datos compartidos.

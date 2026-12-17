---
titulo: "ORM: relaciones"
orden: 10
busqueda:
  - Definición
  - Navegar pedidos de un cliente
plantilla: curso
---

## Explicación

relationship() permite navegar entre entidades relacionadas. back_populates conecta los dos lados de la relación en memoria.

## Ejemplo [1] · Navegar pedidos de un cliente

```python probar
with Session(engine) as s:
    c=s.get(Cliente,1)
    print(sorted(p.id for p in c.pedidos))
```

ForeignKey define integridad; relationship define navegación ORM.

### Resultado · Ver resultado

[101, 102]

## Para recordar

ForeignKey define integridad; relationship define navegación ORM.

## Nota

Requiere la preparación ORM de Datos compartidos.

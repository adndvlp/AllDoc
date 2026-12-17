---
titulo: select() y filtros ORM
orden: 40
busqueda:
  - select() y filtros ORM
  - Consultar clientes de México
plantilla: curso
---

## Explicación

Usa atributos de clases mapeadas como expresiones SQL.

## Ejemplo [1] · Consultar clientes de México

```python probar
with Session(engine) as s:
    print(s.scalars(select(Cliente.nombre).where(Cliente.pais=="MX").order_by(Cliente.id)).all())
```

select(Cliente) devuelve entidades; select(Cliente.nombre) devuelve columnas.

### Resultado · Ver resultado

['Ana', 'Luis']

## Para recordar

select(Cliente) devuelve entidades; select(Cliente.nombre) devuelve columnas.

## Nota

Requiere la preparación ORM de Datos compartidos.

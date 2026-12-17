---
titulo: __tablename__, __table__ y __table_args__
orden: 30
busqueda:
  - __tablename__, __table__ y __table_args__
  - Comprobar el mapeo sobre una tabla existente
plantilla: curso
---

## Explicación

__tablename__ declara una tabla; __table__ reutiliza una Table existente; __table_args__ añade restricciones y opciones.

## Ejemplo [1] · Comprobar el mapeo sobre una tabla existente

```python probar
print(Cliente.__table__ is clientes,Pedido.__table__.name)
```

No declares __tablename__ y __table__ para crear dos tablas del mismo modelo.

### Resultado · Ver resultado

True pedidos

## Para recordar

No declares __tablename__ y __table__ para crear dos tablas del mismo modelo.

## Nota

Requiere la preparación ORM de Datos compartidos.

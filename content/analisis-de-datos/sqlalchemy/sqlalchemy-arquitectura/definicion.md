---
titulo: SQLAlchemy y su arquitectura
orden: 10
busqueda:
  - Definición
  - Contar pedidos con SQL directo
plantilla: curso
---

## Explicación

SQLAlchemy conecta Python con bases relacionales mediante un motor y un dialecto. Core construye o ejecuta SQL; ORM representa filas como objetos.

## Ejemplo [1] · Contar pedidos con SQL directo

```python probar
valor(text("SELECT COUNT(*) FROM pedidos"))
```

Engine conecta; Core trabaja con sentencias; ORM con entidades.

### Resultado · Ver resultado

7

## Para recordar

Engine conecta; Core trabaja con sentencias; ORM con entidades.

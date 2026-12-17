---
titulo: Table y Column
orden: 20
busqueda:
  - Table y Column
  - Definir una tabla de referencia
plantilla: curso
---

## Explicación

Table recibe nombre, metadatos y columnas. Los tipos describen cómo representar datos.

## Ejemplo [1] · Definir una tabla de referencia

```python probar
m = MetaData()
t = Table("regiones", m, Column("id", Integer, primary_key=True), Column("nombre", String(50)))
print(t.name, list(t.c.keys()))
```

Accede a columnas mediante tabla.c.nombre.

### Resultado · Ver resultado

regiones ['id', 'nombre']

## Para recordar

Accede a columnas mediante tabla.c.nombre.

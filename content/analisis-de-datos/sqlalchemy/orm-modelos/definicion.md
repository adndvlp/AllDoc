---
titulo: "ORM: modelos y mapeo"
orden: 10
busqueda:
  - Definición
  - Consultar una entidad
plantilla: curso
---

## Explicación

ORM mapea clases Python a tablas y atributos a columnas. Puedes declarar tablas nuevas o mapear las ya definidas en Core.

## Ejemplo [1] · Consultar una entidad

```python probar
with Session(engine) as s:
    c=s.get(Cliente,1)
    print(c.id,c.nombre,c.pais)
```

Una instancia representa una entidad, normalmente una fila identificada por su clave.

### Resultado · Ver resultado

1 Ana MX

## Para recordar

Una instancia representa una entidad, normalmente una fila identificada por su clave.

## Nota

Requiere la preparación ORM de Datos compartidos.

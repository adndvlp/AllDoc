---
titulo: Boolean, Enum, LargeBinary y Uuid
orden: 50
busqueda:
  - Boolean, Enum, LargeBinary y Uuid
  - Crear tipos de una tabla auxiliar
plantilla: curso
---

## Explicación

Boolean expresa verdadero/falso; Enum restringe opciones según configuración; LargeBinary representa bytes; Uuid permite UUID portables.

## Ejemplo [1] · Crear tipos de una tabla auxiliar

```python probar
print([str(t) for t in [sa.Boolean(),sa.Enum("nuevo","activo"),sa.LargeBinary(),sa.Uuid()]])
```

El tipo UUID de SQLAlchemy requiere considerar el soporte nativo del motor.

### Resultado · Ver resultado

['BOOLEAN', 'VARCHAR(6)', 'BLOB', 'CHAR(32)']

## Para recordar

El tipo UUID de SQLAlchemy requiere considerar el soporte nativo del motor.

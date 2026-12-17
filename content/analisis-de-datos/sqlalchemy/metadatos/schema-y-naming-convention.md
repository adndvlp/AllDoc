---
titulo: schema y naming_convention
orden: 40
busqueda:
  - schema y naming_convention
  - Nombrar una restricción automáticamente
plantilla: curso
---

## Explicación

schema indica el espacio de nombres de la tabla; naming_convention genera nombres estables para restricciones.

## Ejemplo [1] · Nombrar una restricción automáticamente

```python probar
m = MetaData(naming_convention={"pk":"pk_%(table_name)s"})
t = Table("regiones", m, Column("id", Integer, primary_key=True))
print(t.primary_key.name)
```

La disponibilidad de schemas depende del motor.

### Resultado · Ver resultado

pk_regiones

## Para recordar

La disponibilidad de schemas depende del motor.

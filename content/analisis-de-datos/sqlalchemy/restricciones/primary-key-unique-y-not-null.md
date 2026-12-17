---
titulo: PRIMARY KEY, UNIQUE y NOT NULL
orden: 20
busqueda:
  - PRIMARY KEY, UNIQUE y NOT NULL
  - Declarar restricciones de una tabla
plantilla: curso
---

## Explicación

primary_key identifica filas; unique evita duplicados; nullable=False impide NULL.

## Ejemplo [1] · Declarar restricciones de una tabla

```python probar
m=MetaData()
t=Table("usuarios",m,Column("id",Integer,primary_key=True),Column("email",String,unique=True,nullable=False))
print(t.c.id.primary_key,t.c.email.unique,t.c.email.nullable)
```

La clave primaria puede ser compuesta.

### Resultado · Ver resultado

True True False

## Para recordar

La clave primaria puede ser compuesta.

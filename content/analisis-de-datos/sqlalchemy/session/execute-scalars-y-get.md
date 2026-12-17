---
titulo: execute(), scalars() y get()
orden: 30
busqueda:
  - execute(), scalars() y get()
  - Comparar lectura escalar y por PK
plantilla: curso
---

## Explicación

execute() devuelve Result; scalars() devuelve valores o entidades; get() busca por clave primaria.

## Ejemplo [1] · Comparar lectura escalar y por PK

```python probar
with Session(engine) as s:
    print(s.scalars(select(Cliente.nombre).where(Cliente.id==3)).one())
    print(s.get(Cliente,3).nombre)
```

get() puede aprovechar la identity map sin emitir SQL.

### Resultado · Ver resultado

```text
Marta
Marta
```

## Para recordar

get() puede aprovechar la identity map sin emitir SQL.

## Nota

Requiere la preparación ORM de Datos compartidos.

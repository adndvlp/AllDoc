---
titulo: Múltiples engines y sharding
orden: 80
busqueda:
  - Múltiples engines y sharding
  - Consultar dos bases independientes
plantilla: curso
---

## Explicación

Se pueden dirigir operaciones a distintas bases con engines separados o binds de Session. Horizontal sharding distribuye filas de una entidad entre bases.

## Ejemplo [1] · Consultar dos bases independientes

```python probar
e1=create_engine("sqlite://")
e2=create_engine("sqlite://")
with e1.connect() as a,e2.connect() as b:
    print(a.execute(text("SELECT 1")).scalar(),b.execute(text("SELECT 2")).scalar())
e1.dispose();e2.dispose()
```

No asumas atomicidad distribuida entre engines.

### Resultado · Ver resultado

1 2

## Para recordar

No asumas atomicidad distribuida entre engines.

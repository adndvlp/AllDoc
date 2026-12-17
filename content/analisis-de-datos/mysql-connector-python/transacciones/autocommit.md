---
titulo: autocommit
orden: 40
busqueda:
  - autocommit
  - commit automático
plantilla: curso
---

## Explicación

Con autocommit=True cada instrucción independiente se confirma automáticamente, salvo una transacción explícita.

## Ejemplo [1] · Consultar autocommit

```python
with abrir(autocommit=True) as cnx:
    print(cnx.autocommit)
```

### Resultado

True.

## Para recordar

El conector usa False por defecto.

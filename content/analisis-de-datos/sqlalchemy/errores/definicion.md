---
titulo: Errores y recuperación
orden: 10
busqueda:
  - Definición
  - Detectar una clave primaria repetida
plantilla: curso
---

## Explicación

SQLAlchemy agrupa excepciones propias y del driver en sqlalchemy.exc. Captura la clase que corresponda y revierte antes de continuar una transacción fallida.

## Ejemplo [1] · Detectar una clave primaria repetida

```python probar
try:
    with engine.begin() as conn:
        conn.execute(insert(clientes).values(id=1,nombre="Duplicado",alta=date(2026,1,1)))
except sa.exc.IntegrityError:
    print("clave repetida")
```

Distingue errores de datos, SQL y conexión.

### Resultado · Ver resultado

clave repetida

## Para recordar

Distingue errores de datos, SQL y conexión.

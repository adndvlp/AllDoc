---
titulo: refresh(), expire() y expire_all()
orden: 70
busqueda:
  - refresh(), expire() y expire_all()
  - Recuperar un valor original
plantilla: curso
---

## Explicación

refresh() recarga inmediatamente; expire() invalida atributos para recargarlos al acceder.

## Ejemplo [1] · Recuperar un valor original

```python probar
with Session(engine) as s:
    c=s.get(Cliente,1)
    c.nombre="Cambio local"
    s.refresh(c)
    print(c.nombre)
```

Pueden descartar cambios locales no enviados.

### Resultado · Ver resultado

Ana

## Para recordar

Pueden descartar cambios locales no enviados.

## Nota

Requiere la preparación ORM de Datos compartidos.

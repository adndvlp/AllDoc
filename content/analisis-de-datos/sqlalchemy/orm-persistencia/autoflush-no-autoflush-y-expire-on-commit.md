---
titulo: autoflush, no_autoflush y expire_on_commit
orden: 90
busqueda:
  - autoflush, no_autoflush y expire_on_commit
  - Consultar antes y después del flush
plantilla: curso
---

## Explicación

autoflush envía cambios antes de ciertas consultas; no_autoflush lo suspende temporalmente. expire_on_commit controla expiración al confirmar.

## Ejemplo [1] · Consultar antes y después del flush

```python probar
with Session(engine) as s:
    s.add(Cliente(nombre="Sol",alta=date(2026,1,8)))
    with s.no_autoflush:
        print(s.scalar(select(func.count()).select_from(Cliente)))
    print(s.scalar(select(func.count()).select_from(Cliente)))
```

commit hace flush aunque autoflush esté desactivado.

### Resultado · Ver resultado

```text
5
6
```

## Para recordar

commit hace flush aunque autoflush esté desactivado.

## Nota

Requiere la preparación ORM de Datos compartidos.

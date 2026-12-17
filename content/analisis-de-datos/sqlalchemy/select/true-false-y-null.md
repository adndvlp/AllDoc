---
titulo: true(), false() y null()
orden: 60
busqueda:
  - true(), false() y null()
  - Construir constantes SQL
plantilla: curso
---

## Explicación

Estas funciones crean constantes SQL booleanas y NULL.

## Ejemplo [1] · Construir constantes SQL

```python probar
ver(select(sa.true().label("si"),sa.false().label("no"),sa.null().label("ausente")))
```

None puede convertirse a NULL mediante expresiones tipadas.

### Resultado · Ver resultado

```text
('si', 'no', 'ausente')
[(True, False, None)]
```

## Para recordar

None puede convertirse a NULL mediante expresiones tipadas.

---
titulo: Copy-on-Write
orden: 40
busqueda:
  - copy-on-write
  - comprobar aislamiento al modificar una serie derivada
  - pandas copias y asignación
plantilla: curso
---

## Explicación

Con CoW, un objeto derivado no modifica otro por efectos secundarios cuando se escribe en él.

## Ejemplo [1] · Comprobar aislamiento al modificar una Serie derivada

```python probar
with pd.option_context('mode.copy_on_write',True):
    t = pedidos.copy()
    s = t['monto']
    s.iloc[0] = 999
    resultado = (s.iloc[0],t.loc[0,'monto'])
resultado
```

En pandas 2.2 es configurable; en pandas 3.0 es el comportamiento predeterminado.

### Resultado · Ver resultado en pandas 2.2.3

```text
(999, 100)
```

## Para recordar

En pandas 2.2 es configurable; en pandas 3.0 es el comportamiento predeterminado.

## Nota

En pandas 3.0 no es necesario activar mode.copy_on_write; la asignación encadenada no funciona para modificar el original.

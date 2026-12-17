---
titulo: select_from()
orden: 30
busqueda:
  - select_from()
  - Contar clientes
plantilla: curso
---

## Explicación

Determina el origen FROM explícitamente. Es útil si solo seleccionas una expresión o si necesitas controlar el join.

## Ejemplo [1] · Contar clientes

```python probar
valor(select(func.count()).select_from(clientes))
```

select(func.count()) necesita un FROM para contar una tabla.

### Resultado · Ver resultado

5

## Para recordar

select(func.count()) necesita un FROM para contar una tabla.

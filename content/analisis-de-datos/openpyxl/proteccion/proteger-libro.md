---
titulo: Proteger estructura del libro
orden: 40
busqueda:
  - lockStructure
  - workbookPassword
plantilla: curso
---

## Explicación

wb.security.lockStructure limita cambios en la estructura de hojas.

## Ejemplo [1] · Bloquear la estructura del libro

```python probar
wb.security.lockStructure = True
wb.security.set_workbook_password('practica')
print(wb.security.lockStructure)
```

### Resultado

True; Excel restringiría cambios de estructura.

## Para recordar

No impide leer los valores del libro.

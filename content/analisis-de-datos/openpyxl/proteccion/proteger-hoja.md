---
titulo: Proteger una hoja
orden: 30
busqueda:
  - set_password
  - sheet protection
plantilla: curso
---

## Explicación

sheet protection permite establecer contraseña y restricciones de edición.

## Ejemplo [1] · Proteger la edición de la hoja

```python probar
ws.protection.set_password('practica')
ws.protection.sheet = True
print(ws.protection.sheet)
```

### Resultado

True; protección configurada.

## Para recordar

La contraseña de protección no es cifrado ni una garantía de confidencialidad.

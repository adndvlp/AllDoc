---
titulo: Protección y seguridad
orden: 10
busqueda:
  - proteger excel
  - contraseña
  - protección
plantilla: curso
---

## Explicación

La protección de Excel limita ciertas modificaciones accidentales en hojas y libros.

## Ejemplo [1] · Activar la protección de Ventas

```python probar
ws.protection.sheet = True
print(ws.protection.sheet)
```

### Resultado

True; Excel activaría la protección de hoja.

## Para recordar

No cifra los datos ni sustituye un control de acceso.

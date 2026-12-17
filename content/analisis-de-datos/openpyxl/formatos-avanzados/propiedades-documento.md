---
titulo: Propiedades del documento
orden: 20
busqueda:
  - creator
  - title
  - description
  - metadata
plantilla: curso
---

## Explicación

wb.properties contiene metadatos estándar como título, autor y descripción.

## Ejemplo [1] · Registrar autor y título

```python probar
wb.properties.creator = 'Equipo de analisis'
wb.properties.title = 'Ventas agosto'
print(wb.properties.title)
```

### Resultado

Ventas agosto.

## Para recordar

No representan los datos de las hojas.

---
titulo: Formatos avanzados y metadatos
orden: 10
busqueda:
  - OOXML
  - macros
  - plantillas
  - propiedades
plantilla: curso
---

## Explicación

openpyxl permite trabajar con metadatos y ciertos componentes avanzados del formato OOXML, con límites de conservación.

## Ejemplo [1] · Consultar los metadatos iniciales

```python probar
print(wb.properties.creator,wb.template)
```

### Resultado

openpyxl False; libro normal, no plantilla.

## Para recordar

Haz una copia de libros complejos y verifica su contenido después de guardarlos.

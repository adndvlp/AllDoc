---
titulo: Limpiar texto y reemplazar
orden: 50
busqueda:
  - strip
  - lower
  - upper
  - replace
  - buscar
plantilla: curso
---

## Explicación

Usa métodos de str para quitar espacios, normalizar mayúsculas o reemplazar fragmentos.

## Ejemplo [1] · Normalizar un producto

```python probar
ws['B2'] = '  LAPTOP  '
ws['B2'] = ws['B2'].value.strip().lower()
print(ws['B2'].value)
```

### Resultado

laptop.

## Para recordar

Comprueba el tipo antes de ejecutar métodos de texto.

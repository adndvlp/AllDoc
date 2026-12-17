---
titulo: Limpieza de tipos
orden: 80
busqueda:
  - limpieza
  - convertir string a número
  - registros incompletos
plantilla: curso
---

## Explicación

Los datos externos pueden representar un número como texto. Convierte de forma explícita y separa registros no convertibles.

## Ejemplo [1] · Limpiar montos

```python probar
datos = [{"monto": "80.5"}, {"monto": "N/A"}, {"monto": None}]
for p in datos:
    try:
        print(float(p["monto"]))
    except (TypeError, ValueError):
        print("Revisar")
```

Solo el primer monto se convierte.

### Resultado

`80.5`, `Revisar`, `Revisar`.

## Para recordar

No reemplaces datos inválidos por cero sin una regla de negocio.

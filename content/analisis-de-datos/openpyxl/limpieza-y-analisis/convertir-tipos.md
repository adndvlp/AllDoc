---
titulo: Convertir tipos
orden: 60
busqueda:
  - convertir texto a número
  - int
  - float
plantilla: curso
---

## Explicación

int, float y str convierten valores si su contenido es compatible.

## Ejemplo [1] · Convertir unidades de texto a entero

```python probar
ws['D2'] = '2'
ws['D2'] = int(ws['D2'].value)
print(ws['D2'].value, ws['D2'].data_type)
```

### Resultado

2 n.

## Para recordar

Valida entradas; una conversión inválida puede producir ValueError.

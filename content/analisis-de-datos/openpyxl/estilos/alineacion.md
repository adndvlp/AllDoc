---
titulo: Alignment()
orden: 50
busqueda:
  - centrar
  - wrap_text
  - rotar texto
plantilla: curso
---

## Explicación

Controla alineación horizontal y vertical, sangría, rotación y ajuste de texto.

## Ejemplo [1] · Centrar y ajustar una cabecera

```python probar
from openpyxl.styles import Alignment
ws['A1'].alignment = Alignment(horizontal='center',vertical='center',wrap_text=True)
print(ws['A1'].alignment.horizontal, ws['A1'].alignment.wrap_text)
```

### Resultado

center True.

## Para recordar

wrap_text permite varias líneas; puede requerir ajustar la altura.

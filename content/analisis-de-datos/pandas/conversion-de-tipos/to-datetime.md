---
titulo: to_datetime
orden: 40
busqueda:
  - to_datetime
  - convertir fechas de entrada
  - pandas conversión de tipos
plantilla: curso
---

## Explicación

Interpreta valores como fechas; format fija el patrón y errors='coerce' marca errores como NaT.

## Ejemplo [1] · Convertir fechas de entrada

```python probar
pd.to_datetime(pd.Series(['01/02/2026','error']), format='%d/%m/%Y', errors='coerce')
```

Un texto con aspecto de fecha no es necesariamente datetime.

### Resultado · Ver resultado en pandas 2.2.3

```text
0   2026-02-01
1          NaT
```

## Para recordar

Un texto con aspecto de fecha no es necesariamente datetime.

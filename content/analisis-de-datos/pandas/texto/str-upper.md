---
titulo: str.upper
orden: 100
busqueda:
  - str.upper
  - normalizar códigos de país
  - pandas texto
plantilla: curso
---

## Explicación

Convierte cada texto a mayúsculas.

## Ejemplo [1] · Normalizar códigos de país

```python probar
clientes['pais'].str.upper()
```

La conversión no modifica la serie de origen.

### Resultado · Ver resultado en pandas 2.2.3

```text
0      MX
1      MX
2      ES
3    None
4      ES
```

## Para recordar

La conversión no modifica la serie de origen.

---
titulo: Expresiones regulares
orden: 80
busqueda:
  - expresiones regulares
  - extraer usuario antes de arroba
  - pandas texto
plantilla: curso
---

## Explicación

Los patrones regex permiten capturar partes variables de cadenas.

## Ejemplo [1] · Extraer usuario antes de arroba

```python probar
leads['email'].str.extract(r'^([^@]+)@', expand=False)
```

Los paréntesis de captura determinan las columnas de extract.

### Resultado · Ver resultado en pandas 2.2.3

```text
0     ana
1    luis
2     ana
3    None
4     eva
```

## Para recordar

Los paréntesis de captura determinan las columnas de extract.

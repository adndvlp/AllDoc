---
titulo: String, Text, CHAR y Unicode
orden: 30
busqueda:
  - String, Text, CHAR y Unicode
  - Ver tipos declarados
plantilla: curso
---

## Explicación

String puede limitar longitud; Text permite texto largo; CHAR expresa longitud fija; Unicode y UnicodeText documentan texto Unicode.

## Ejemplo [1] · Ver tipos declarados

```python probar
print([str(t) for t in [String(30),sa.Text(),sa.CHAR(2),sa.Unicode(50),sa.UnicodeText()]])
```

Las restricciones de longitud dependen del motor.

### Resultado · Ver resultado

['VARCHAR(30)', 'TEXT', 'CHAR(2)', 'VARCHAR(50)', 'TEXT']

## Para recordar

Las restricciones de longitud dependen del motor.

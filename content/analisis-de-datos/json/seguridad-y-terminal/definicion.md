---
titulo: Seguridad y validación en terminal
orden: 10
busqueda:
  - seguridad
  - JSON externo
  - límites
plantilla: curso
---

## Explicación

El módulo analiza datos, no código, pero documentos no confiables pueden consumir memoria y CPU en exceso. Limita recursos y valida el contenido.

## Ejemplo [1] · Interpretar datos sin evaluar código

```python probar
try:
    json.loads('1 + 2')
except json.JSONDecodeError:
    print("No es JSON")
```

Una expresión Python no se ejecuta como JSON.

### Resultado

`No es JSON`.

## Para recordar

No uses `eval` para interpretar JSON.

---
titulo: astype
orden: 20
busqueda:
  - astype
  - conservar el identificador como texto
  - pandas conversión de tipos
plantilla: curso
---

## Explicación

Convierte a un tipo explícito; puede fallar ante valores incompatibles.

## Ejemplo [1] · Conservar el identificador como texto

```python probar
clientes['cliente_id'].astype('string').head(2)
```

No confundir convertir a texto con formatear una fecha.

### Resultado · Ver resultado en pandas 2.2.3

```text
0    1
1    2
```

## Para recordar

No confundir convertir a texto con formatear una fecha.

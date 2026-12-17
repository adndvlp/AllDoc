---
titulo: Duplicados de clave compuesta
orden: 60
busqueda:
  - duplicados de clave compuesta
  - comprobar líneas duplicadas
  - pandas duplicados y valores únicos
plantilla: curso
---

## Explicación

Una combinación de campos puede definir la identidad aunque cada campo se repita por separado.

## Ejemplo [1] · Comprobar líneas duplicadas

```python probar
detalle.duplicated(['pedido_id','producto_id']).sum()
```

Comprueba la clave al nivel de detalle correcto.

### Resultado · Ver resultado en pandas 2.2.3

```text
0
```

## Para recordar

Comprueba la clave al nivel de detalle correcto.

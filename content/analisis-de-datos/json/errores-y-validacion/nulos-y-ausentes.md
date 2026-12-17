---
titulo: null frente a clave inexistente
orden: 60
busqueda:
  - missing
  - "null"
  - None
  - in
plantilla: curso
---

## Explicación

Un campo con `null` existe y se convierte en `None`; un campo ausente no está en el diccionario.

## Ejemplo [1] · Distinguir ciudades

```python probar
for p in pedidos:
    c = p["cliente"]
    if "ciudad" not in c:
        estado = "ausente"
    elif c["ciudad"] is None:
        estado = "nula"
    else:
        estado = "presente"
    print(p["id"], estado)
```

Se distinguen los tres casos.

### Resultado

`101 presente`, `102 nula`, `103 ausente`, en tres líneas.

## Para recordar

Usa `in` para existencia y `is None` para nulos.

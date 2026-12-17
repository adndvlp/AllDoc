---
titulo: create_function()
orden: 20
busqueda:
  - create_function
  - narg
  - deterministic
plantilla: curso
---

## Explicación

Registra una función escalar SQL con nombre, número de argumentos y callable Python.

## Ejemplo [1] · Normalizar texto

```python probar
con.create_function("normalizar", 1, lambda s: s.strip().lower() if s is not None else None, deterministic=True)
print(con.execute("SELECT normalizar(?)", (" ANA ",)).fetchone())
```

deterministic indica que entradas iguales producen el mismo resultado.

### Resultado

`('ana',)`.

## Para recordar

Una función escalar devuelve un valor por llamada.

## Nota

No marques como determinista una función que dependa de tiempo, aleatoriedad o estado externo; requiere soporte del motor. Usa None como función para desregistrar.

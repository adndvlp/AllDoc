---
titulo: Validar conteos y duplicados
orden: 110
busqueda:
  - validación
  - duplicados
  - calidad de datos
plantilla: curso
---

## Explicación

La validación compara resultados con reglas de negocio, no solo con la ausencia de errores.

## Ejemplo [1] · Detectar correos repetidos

```python probar
print(con.execute("SELECT email, COUNT(*) FROM contactos WHERE email IS NOT NULL GROUP BY email HAVING COUNT(*) > 1").fetchall())
```

Se excluyen ausentes antes de buscar repeticiones.

### Resultado

`[('ana@example.com', 2)]`.

## Para recordar

Comprueba conteos, claves y valores ausentes.

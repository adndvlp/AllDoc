---
titulo: Importar JSON
orden: 100
busqueda:
  - json.loads
  - insertar diccionarios
plantilla: curso
---

## Explicación

json.loads interpreta texto JSON como objetos Python; los valores se insertan con parámetros.

## Ejemplo [1] · Importar un cliente

```python probar
import json
datos = json.loads('[{"id": 5, "nombre": "Elena", "pais": null}]')
con.executemany("INSERT INTO clientes VALUES (:id, :nombre, :pais)", datos)
print(con.execute("SELECT nombre, pais FROM clientes WHERE id = 5").fetchone())
```

null se convierte a None y después a NULL.

### Resultado

`('Elena', None)`.

## Para recordar

Valida campos y tipos antes de cargar.

---
titulo: explode, explode_outer y posexplode
orden: 30
busqueda:
  - explode
  - explode_outer y posexplode
  - expandir etiquetas incluyendo listas vacías
  - datos anidados
plantilla: curso
---

## Explicación

explode genera una fila por elemento; explode_outer conserva una fila nula cuando la colección está vacía o es NULL; posexplode añade posición.

## Ejemplo [1] · Expandir etiquetas incluyendo listas vacías

```python
nested.select("id",F.explode_outer("tags").alias("tag")).orderBy("id","tag").show()
```

### Resultado

(1,new),(1,vip),(1,vip),(2,NULL).

## Para recordar

Expandir arrays modifica la granularidad.

---
titulo: Extensiones cargables
orden: 40
busqueda:
  - enable_load_extension
  - load_extension
  - entrypoint
plantilla: curso
---

## Explicación

enable_load_extension habilita o deshabilita la carga; load_extension carga una biblioteca SQLite nativa.

## Ejemplo [1] · Comprobar la capacidad sin cargar bibliotecas

```python probar
try:
    con.enable_load_extension(False)
    print("Carga deshabilitada")
except (AttributeError, sqlite3.NotSupportedError, sqlite3.OperationalError):
    print("Función no disponible")
```

Para cargar una biblioteca verificada se habilita temporalmente, se usa con.load_extension(ruta) y se deshabilita en finally.

### Resultado

`Carga deshabilitada` si se soporta; de lo contrario `Función no disponible`.

## Para recordar

Mantén la carga deshabilitada salvo para una biblioteca confiable.

## Nota

No todas las compilaciones incluyen esta capacidad. Desde Python 3.12, load_extension admite entrypoint para especificar el símbolo de inicialización.

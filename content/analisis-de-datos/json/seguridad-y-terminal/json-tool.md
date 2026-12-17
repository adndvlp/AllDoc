---
titulo: python -m json.tool
orden: 30
busqueda:
  - CLI
  - validar
  - pretty print
plantilla: curso
---

## Explicación

`python -m json.tool` permite revisar sintaxis y formatear un documento desde terminal sin escribir un script.

## Ejemplo [1] · Formatear un archivo

```bash
python -m json.tool json_practica/pedidos.json
```

Usa la ruta creada en Datos compartidos desde el mismo directorio. Ejecuta este comando en una terminal con Python.

### Resultado

El arreglo de tres pedidos aparece formateado en la terminal.

## Para recordar

La validación del parser no comprueba reglas del negocio ni todos los requisitos de JSON estricto.

## Nota

En Python 3.14+ también se admite `python -m json`. Usa `python3` si ese es el nombre de tu intérprete.

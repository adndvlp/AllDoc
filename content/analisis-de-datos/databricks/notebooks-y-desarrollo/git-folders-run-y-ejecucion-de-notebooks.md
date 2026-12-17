---
titulo: Git folders, %run y ejecución de notebooks
orden: 80
busqueda:
  - Git folders
  - "%run"
  - dbutils.notebook.run
  - commits
  - branches
plantilla: curso
---

## Explicación

Git folders versiona código. %run incorpora otro notebook en la sesión; dbutils.notebook.run ejecuta un notebook como tarea separada y devuelve un string.

## Ejemplo [1] · Llamar a un notebook auxiliar

```python
resultado = dbutils.notebook.run('./resumen', 120, {})
print(resultado)
```

### Resultado

Imprime `ok` si el notebook vecino `resumen` termina con `dbutils.notebook.exit('ok')`.

## Para recordar

Usa módulos Python para código reutilizable y Jobs para orquestación.

## Nota

Crea antes el notebook auxiliar; los cambios de sesión no se comparten como con %run.

---
titulo: Archivos de opciones
orden: 80
busqueda:
  - my.cnf
  - option_files
  - option_groups
plantilla: curso
---

## Explicación

option_files y option_groups leen configuración desde archivos de opciones MySQL.

## Ejemplo [1] · Abrir con un archivo de opciones

```python
with mysql.connector.connect(option_files="lab.cnf", option_groups=["connector_python"], database="alldoc_connector_lab") as cnx:
    print(cnx.database)
```

### Resultado

alldoc_connector_lab si el archivo contiene credenciales y host válidos.

## Para recordar

Protege permisos del archivo y evita subirlo a Git.

## Nota

Crea previamente lab.cnf con [connector_python], host, user y password de laboratorio.

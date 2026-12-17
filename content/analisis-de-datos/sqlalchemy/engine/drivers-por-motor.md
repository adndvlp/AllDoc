---
titulo: Drivers por motor
orden: 40
busqueda:
  - Drivers por motor
  - Comparar prefijos sin conectarse
plantilla: curso
---

## Explicación

El dialecto y el driver se seleccionan con el prefijo de la URL. SQL Server puede requerir un controlador ODBC instalado en el sistema.

## Ejemplo [1] · Comparar prefijos sin conectarse

```python probar
for url in ["postgresql+psycopg://host/db", "mysql+pymysql://host/db", "mssql+pyodbc://host/db", "sqlite+pysqlite:///:memory:"]:
    print(sa.engine.make_url(url).drivername)
```

Instalar SQLAlchemy no instala todos los drivers.

### Resultado · Ver resultado

```text
postgresql+psycopg
mysql+pymysql
mssql+pyodbc
sqlite+pysqlite
```

## Para recordar

Instalar SQLAlchemy no instala todos los drivers.

## Nota

Instala psycopg, pymysql o pyodbc según destino; SQL Server requiere además configuración ODBC.

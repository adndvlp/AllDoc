---
titulo: Instalación
orden: 20
busqueda:
  - Instalación
  - Instalar en el entorno activo
plantilla: curso
---

## Explicación

Instala SQLAlchemy 2.0 y las dependencias adicionales solo cuando las necesites.

## Ejemplo [1] · Instalar en el entorno activo

```bash
python -m pip install "sqlalchemy>=2.0,<2.1"
python -m pip install pandas
```

Usa el mismo entorno Python donde ejecutarás el código. Ejecuta este comando en tu terminal.

### Resultado

SQLAlchemy 2.0.x y Pandas quedan disponibles si la instalación finaliza correctamente.

## Para recordar

Usa el mismo entorno Python donde ejecutarás el código.

## Nota

SQLite utiliza sqlite3 de la biblioteca estándar; no requiere servidor.

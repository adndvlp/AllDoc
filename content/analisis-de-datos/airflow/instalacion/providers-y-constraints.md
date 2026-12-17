---
titulo: Providers y constraints
orden: 40
busqueda:
  - Providers y constraints
  - Instalación y entorno
  - Añadir soporte PostgreSQL
plantilla: curso
---

## Explicación

Los providers aportan operadores, hooks y sensores para servicios específicos; constraints ayuda a fijar dependencias compatibles.

## Ejemplo [1] · Añadir soporte PostgreSQL

```bash
pip install "apache-airflow==3.1.7" apache-airflow-providers-postgres --constraint "$C"
airflow providers list
```

Usa la variable C de Datos compartidos.

### Resultado

Postgres aparece en la lista si la instalación finaliza.

## Para recordar

Instala el provider sin actualizar Airflow accidentalmente.

## Nota

Requiere acceso a repositorios de paquetes.

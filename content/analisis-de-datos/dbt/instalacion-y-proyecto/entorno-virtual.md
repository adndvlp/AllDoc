---
titulo: Entorno virtual
orden: 20
busqueda:
  - Entorno virtual
  - Instalar el adaptador
plantilla: curso
---

## Explicación

Aísla dependencias Python para que dos proyectos no tengan que compartir versiones.

## Ejemplo [1] · Instalar el adaptador

```bash
python -m venv .venv
source .venv/bin/activate
python -m pip install 'dbt-core>=1.10.6,<1.11' 'dbt-postgres>=1.10,<1.11'
```

Activar el entorno antes de usar dbt.

### Resultado

Core y su adaptador quedan instalados en el entorno.

## Para recordar

Activar el entorno antes de usar dbt.

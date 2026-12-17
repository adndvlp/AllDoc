---
titulo: Docker y ejecución reproducible
orden: 80
busqueda:
  - Docker y ejecución reproducible
  - Preparar imagen (Dockerfile en raíz del proyecto)
plantilla: curso
---

## Explicación

Una imagen fija el entorno de ejecución y permite ejecutar dbt en workers consistentes.

## Ejemplo [1] · Preparar imagen (Dockerfile en raíz del proyecto)

```dockerfile
FROM python:3.11-slim
WORKDIR /app
RUN pip install 'dbt-core>=1.10.6,<1.11' 'dbt-postgres>=1.10,<1.11'
COPY . /app
ENTRYPOINT ["dbt"]
```

Montar perfiles/secretos al ejecutar, no incluirlos en la imagen.

### Resultado

docker build -t tienda-dbt . crea una imagen; requiere .dockerignore para excluir perfiles, .venv, target, logs y secretos. Montar perfil y proporcionar conexión al ejecutar.

## Para recordar

Montar perfiles/secretos al ejecutar, no incluirlos en la imagen.

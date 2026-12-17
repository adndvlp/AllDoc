---
titulo: Core, plataforma y Fusion
orden: 30
busqueda:
  - Core, plataforma y Fusion
  - Identificar el entorno instalado
plantilla: curso
---

## Explicación

Core ofrece CLI autogestionada; la plataforma dbt ofrece servicios administrados y colaboración; Fusion es otro motor de ejecución/compilación de dbt.

## Ejemplo [1] · Identificar el entorno instalado

```bash
dbt --version
```

El lenguaje del proyecto es compartido, pero no todas las capacidades lo son.

### Resultado

Se muestran versiones de Core y plugins en el laboratorio; no identifica por sí solo un plan de plataforma.

## Para recordar

El lenguaje del proyecto es compartido, pero no todas las capacidades lo son.

## Nota

Fusion tiene su propia instalación y matriz de adaptadores/funciones; no asumir paridad.

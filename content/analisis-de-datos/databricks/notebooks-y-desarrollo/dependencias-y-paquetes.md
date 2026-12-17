---
titulo: Dependencias y paquetes
orden: 60
busqueda:
  - "%pip"
  - requirements
  - libraries
  - dependencias
plantilla: curso
---

## Explicación

Las bibliotecas agregan funciones al entorno. Declara sus versiones en el proyecto para reproducir ejecuciones.

## Ejemplo [1] · Instalar una biblioteca en un notebook

```python
%pip install requests==2.32.5
```

### Resultado

La instalación informa éxito si hay acceso al repositorio y la versión está disponible.

## Para recordar

Instalar un paquete no lo convierte automáticamente en dependencia de todos los jobs.

## Nota

Ejecuta en una celda aparte; si el Runtime lo requiere, reinicia Python antes de importar.

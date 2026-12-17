---
titulo: Instalación binaria
orden: 20
busqueda:
  - Instalación binaria
  - Instalar el controlador
  - Instalación y compatibilidad
plantilla: curso
---

## Explicación

El extra `binary` incluye una implementación compilada y las bibliotecas necesarias para plataformas compatibles.

## Ejemplo [1] · Instalar el controlador

```bash
python -m pip install "psycopg[binary]>=3.3,<3.4"
```

Es la opción más sencilla para comenzar.

### Resultado

El import `psycopg` queda disponible en el entorno elegido.

## Para recordar

Es la opción más sencilla para comenzar.

## Nota

Usar un entorno virtual.

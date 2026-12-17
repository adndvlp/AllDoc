---
titulo: Instalación local y Python puro
orden: 30
busqueda:
  - Instalación local y Python puro
  - Instalar la variante local
  - Instalación y compatibilidad
plantilla: curso
---

## Explicación

El extra `c` compila una extensión ligada a libpq del sistema; `psycopg` sin extras usa la implementación Python y necesita libpq disponible.

## Ejemplo [1] · Instalar la variante local

```bash
python -m pip install "psycopg[c]>=3.3,<3.4"
```

El mismo import tiene distintas implementaciones.

### Resultado

Se compila la extensión C si hay compilador, cabeceras Python y desarrollo de libpq.

## Para recordar

El mismo import tiene distintas implementaciones.

## Nota

Para Python puro usar `python -m pip install psycopg`. No es necesario instalar todas las variantes.

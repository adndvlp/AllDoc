---
titulo: SUBSTITUTE y REPLACE
orden: 60
busqueda:
  - SUSTITUIR
  - REEMPLAZAR
plantilla: curso
---

## Explicación

SUBSTITUTE reemplaza coincidencias de texto; REPLACE modifica una posición y longitud.

## Ejemplo [1] · Normalizar separador

```excel probar
=SUBSTITUTE("C-001","-","")
```

Texto buscado frente a posición fija.

### Resultado

C001.

## Ejemplo [2] · Cambiar prefijo

```excel probar
=REPLACE("OLD001",1,3,"NEW")
```

Texto buscado frente a posición fija.

### Resultado

NEW001.

## Para recordar

Texto buscado frente a posición fija.

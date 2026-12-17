---
titulo: DATEPARSE y MAKEDATE
orden: 70
busqueda:
  - parsear fecha
  - fecha texto
plantilla: curso
---

## Explicación

DATEPARSE interpreta texto con un patrón; MAKEDATE construye una fecha a partir de año, mes y día.

## Ejemplo [1] · Convertir una fecha literal

Crea DATEPARSE('dd/MM/yyyy','05/01/2025') y pon el campo como fecha exacta en Text.

### Resultado

2025-01-05.

## Para recordar

El patrón debe coincidir exactamente con el texto.

## Nota

DATEPARSE tiene restricciones por conector; un extract compatible permite el ejemplo.

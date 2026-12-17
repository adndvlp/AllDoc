---
titulo: R Tool
orden: 40
busqueda:
  - Integraciones y desarrollo
  - R Tool
  - Contar pedidos
plantilla: curso
---

## Explicación

Ejecuta R sobre datos entrantes y devuelve resultados al flujo.

## Ejemplo [1] · Contar pedidos

1. Conecta pedidos al R Tool y ejecuta `d <- read.Alteryx("#1"); write.Alteryx(data.frame(n=nrow(d)), 1)`.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

### Resultado

Una fila n=8.

## Para recordar

Usa los puentes de entrada y salida de Alteryx, no archivos intermedios innecesarios.

## Nota

Requiere R Tool y entorno R compatible.

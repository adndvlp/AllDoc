---
titulo: Python Tool
orden: 30
busqueda:
  - Integraciones y desarrollo
  - Python Tool
  - Filtrar con pandas
plantilla: curso
---

## Explicación

Ejecuta Python en el entorno de Designer y permite leer y escribir anchors con Alteryx.read y Alteryx.write.

## Ejemplo [1] · Filtrar con pandas

1. Conecta pedidos al primer anchor de Python y ejecuta `from ayx import Alteryx; df = Alteryx.read("#1"); Alteryx.write(df[df["status"] == "completed"], 1)`.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

### Resultado

6 filas en salida 1.

## Para recordar

El número de salida de Alteryx.write identifica el anchor.

## Nota

Usa el entorno Python de Designer y las dependencias instaladas.

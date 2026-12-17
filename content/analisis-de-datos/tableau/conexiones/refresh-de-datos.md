---
titulo: Refresh de datos
orden: 60
busqueda:
  - refresh
  - full refresh
  - incremental
plantilla: curso
---

## Explicación

Actualiza la conexión o vuelve a construir una extracción con datos de origen.

## Ejemplo [1] · Actualizar extract

Crea una copia de ventas.csv, extrae sus datos, añade una línea válida de ventas 50 y ejecuta un full refresh.

### Resultado

Ventas pasan de 1750 a 1800.

## Para recordar

Full reemplaza los datos; incremental incorpora datos según su configuración y no equivale a detectar toda modificación.

## Nota

Usa una copia; el incremental depende de conector, versión y clave o rango configurado.

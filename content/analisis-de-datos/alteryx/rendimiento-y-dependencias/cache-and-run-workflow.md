---
titulo: Cache and Run Workflow
orden: 40
busqueda:
  - Rendimiento y dependencias
  - Cache and Run Workflow
  - Reutilizar entrada
plantilla: curso
---

## Explicación

Guarda resultados intermedios compatibles para acelerar iteraciones de desarrollo.

## Ejemplo [1] · Reutilizar entrada

1. En un flujo clientes → Select → Filter, usa Cache and Run Workflow en Select cuando esté habilitado; cambia Filter.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

### Resultado

Puedes probar el filtro sin releer la etapa cacheada mientras siga válida.

## Para recordar

Invalida caché si cambia origen o lógica previa.

---
titulo: Extracción de APIs y bases de datos
orden: 20
busqueda:
  - API
  - HTTP
  - pagination
  - JDBC
  - extract
plantilla: curso
---

## Explicación

La extracción recoge datos externos mediante APIs, archivos o conectores. Pagina las respuestas, maneja límites y conserva marcas de origen.

## Ejemplo [1] · Extraer pedidos paginados

1. Solicita la primera página de una API de prueba de pedidos.
2. Sigue el cursor hasta que no exista página siguiente.
3. Persiste los registros y el cursor de avance en Bronze.

### Resultado

El destino contiene todas las páginas recibidas sin exponer el token.

## Para recordar

Una extracción parcial no equivale a un dataset completo.

---
titulo: Consulta nativa
orden: 50
busqueda:
  - native query
  - SQL nativo
  - Value.NativeQuery
plantilla: curso
---

## Explicación

Algunos conectores permiten enviar SQL escrito manualmente mediante opciones de origen o Value.NativeQuery.

## Ejemplo [1] · Leer una consulta SQL de prueba

1. En un SQL Server autorizado crea dbo.Ventas con las filas (1,100),(2,200)
2. En Obtener datos > SQL Server > Opciones avanzadas indica SELECT id, importe FROM dbo.Ventas WHERE importe >= 200
3. Confirma la consulta y revisa la salida

La condición se ejecuta en el servidor.

### Resultado

Una fila (2,200), si los datos del servidor son los de prueba.

## Para recordar

Usa permisos de lectura y evita concatenar entradas no confiables; el plegado posterior depende del conector.

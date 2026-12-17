---
titulo: Utilidades dbutils y displayHTML
orden: 40
busqueda:
  - dbutils.fs
  - dbutils.secrets
  - display
  - displayHTML
plantilla: curso
---

## Explicación

dbutils permite acceder a utilidades del entorno como archivos y secretos. display y displayHTML muestran resultados en el notebook.

## Ejemplo [1] · Mostrar un indicador sencillo

```python
displayHTML('<p>Pedidos: 8</p>')
```

### Resultado

El notebook muestra el texto formateado `Pedidos: 8`.

## Para recordar

No imprimas secretos ni uses HTML de origen no confiable.

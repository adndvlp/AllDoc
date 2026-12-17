---
titulo: Primera o última coincidencia
orden: 40
busqueda:
  - search_mode
  - último pedido
plantilla: curso
---

## Explicación

El modo de búsqueda controla el sentido del recorrido.

## Ejemplo [1] · Última fila de C1

```excel probar
=XLOOKUP("C1",tSales[customer_id],tSales[order_id],"",0,-1)
```

El modo -1 busca desde el final; no equivale a más reciente si los datos no están ordenados.

### Resultado

106\.

## Para recordar

El modo -1 busca desde el final; no equivale a más reciente si los datos no están ordenados.

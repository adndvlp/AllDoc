---
titulo: Cortex AI Functions
orden: 30
busqueda:
  - Cortex AI Functions
  - clasificar un comentario sintético
plantilla: curso
---

## Explicación

Las funciones AI procesan contenido con modelos administrados, por ejemplo generación o clasificación de texto.

## Ejemplo [1] · Clasificar un comentario sintético

```sql
SELECT AI_CLASSIFY('El pedido llegó tarde', ARRAY_CONSTRUCT('Entrega','Pago','Producto')) AS LABEL;
```

### Resultado

Objeto de clasificación que se espera asigne Entrega; la respuesta exacta depende del modelo.

## Para recordar

Las salidas generativas no son deterministas y pueden ser incorrectas; mide calidad y consumo.

## Nota

Requiere función disponible, acceso a Cortex y consumo autorizado; no envíes datos sensibles sin aprobación.

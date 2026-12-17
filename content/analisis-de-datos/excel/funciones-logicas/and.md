---
titulo: AND
orden: 30
busqueda:
  - Y
  - todas condiciones
plantilla: curso
---

## Explicación

Es verdadero solo cuando todas las condiciones son verdaderas.

## Ejemplo [1] · Pedido válido

```excel probar
=AND(Sales!G2="completed",Sales!I2>=200)
```

Basta una condición falsa para obtener FALSE.

### Resultado

TRUE.

## Para recordar

Basta una condición falsa para obtener FALSE.

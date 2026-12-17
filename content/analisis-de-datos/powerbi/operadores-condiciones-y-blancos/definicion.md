---
titulo: Operadores, condiciones y blancos
orden: 10
busqueda:
  - IF
  - SWITCH
  - BLANK
  - operadores
plantilla: curso
---

## Explicación

DAX incluye comparaciones, lógica y funciones condicionales para calcular o clasificar resultados.

## Ejemplo [1] · Clasificar estado

```dax
Estado legible = IF(Pedidos[Estado] = "completed", "Completado", "Otro")
```

### Resultado

Pedido 5: Otro; los demás Completado.

## Para recordar

Define qué significa ausencia antes de sustituirla.

## Nota

Nueva columna en Pedidos.

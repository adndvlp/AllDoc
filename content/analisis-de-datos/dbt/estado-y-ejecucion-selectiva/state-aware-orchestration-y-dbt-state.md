---
titulo: State-aware orchestration y dbt State
orden: 60
busqueda:
  - State-aware orchestration y dbt State
  - Evaluar una ejecución
plantilla: curso
---

## Explicación

En entornos compatibles, el motor puede evaluar cambios de lógica y frescura a nivel de nodo para decidir reutilizar, clonar o reconstruir.

## Ejemplo [1] · Evaluar una ejecución

```text
Habilitar State en entorno compatible → declarar frescura/inputs → ejecutar job → inspeccionar decisiones por nodo
```

En entornos compatibles, el motor puede evaluar cambios de lógica y frescura a nivel de nodo para decidir reutilizar, clonar o reconstruir.

### Resultado

Un nodo sin cambios puede reutilizarse; un nodo con entrada o lógica modificada puede reconstruirse. No se garantiza un ahorro concreto.

## Para recordar

No es lo mismo que state:modified con un manifest local; disponibilidad y comportamiento dependen de producto y versión.

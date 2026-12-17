---
titulo: Operadores
orden: 30
busqueda:
  - operadores
  - booleano
  - precedencia
plantilla: curso
---

## Explicación

Permiten aritmética, comparación y lógica con AND, OR y NOT.

## Ejemplo [1] · Identificar compras grandes

Crea un campo calculado con esta expresión y muéstralo por `Linea`:

```text
[Ventas]>=200 AND [Estado]='Completado'
```

### Resultado

Linea 2: True; linea 5: False.

## Para recordar

Usa paréntesis para fijar la precedencia.

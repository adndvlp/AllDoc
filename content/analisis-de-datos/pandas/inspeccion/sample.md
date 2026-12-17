---
titulo: sample
orden: 30
busqueda:
  - sample
  - tomar dos pedidos reproducibles
  - pandas inspección
plantilla: curso
---

## Explicación

Selecciona una muestra de filas; random_state permite repetirla.

## Ejemplo [1] · Tomar dos pedidos reproducibles

```python probar
pedidos.sample(n=2, random_state=42)
```

Una muestra no garantiza representar todos los grupos.

### Resultado · Ver resultado en pandas 2.2.3

```text
   pedido_id  cliente_id      fecha  monto      estado   canal
0        101           1 2026-02-01    100  completado     web
1        102           2 2026-02-01    200  completado  tienda
```

## Para recordar

Una muestra no garantiza representar todos los grupos.

---
titulo: Conversión entre formatos
orden: 10
busqueda:
  - JSON a CSV
  - Excel
  - exportar
  - convertir
plantilla: curso
---

## Explicación

JSON puede intercambiarse con CSV, Excel y formatos tabulares. Al convertir, selecciona el nivel de filas y las columnas necesarias.

## Ejemplo [1] · Preparar filas planas

```python probar
filas = [{"id": p["id"], "nombre": p["cliente"]["nombre"]} for p in pedidos]
print(filas[0])
```

Se extraen únicamente dos campos por pedido.

### Resultado

`{'id': 101, 'nombre': 'Ana'}`.

## Para recordar

Una tabla plana no conserva automáticamente toda la jerarquía JSON.

---
titulo: Prueba unitaria y pytest
orden: 20
busqueda:
  - Prueba unitaria y pytest
  - Testing y debugging
  - Verificar ventas completadas
plantilla: curso
---

## Explicación

Una función de negocio independiente puede probarse sin scheduler ni base de metadatos.

## Ejemplo [1] · Verificar ventas completadas

```python
# test_ventas.py, archivo independiente
def sumar(filas):
    return sum(r["amount"] for r in filas if r["status"] == "completed")
def test_sumar():
    assert sumar([{"amount":100,"status":"completed"},{"amount":50,"status":"cancelled"}]) == 100
```

Instala pytest en un entorno de pruebas y ejecuta el comando desde ese directorio.

### Resultado

pytest test_ventas.py pasa una prueba.

## Para recordar

No conviertas cada prueba de lógica en un DAG Run.

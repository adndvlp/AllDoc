---
titulo: PythonOperator
orden: 30
busqueda:
  - PythonOperator
  - Operators
  - Calcular ingresos
plantilla: curso
---

## Explicación

Ejecuta una función Python tradicional con argumentos opcionales.

## Ejemplo [1] · Calcular ingresos

```python
def calcular(precio, cantidad):
    return precio * cantidad
PythonOperator(task_id="calcular", python_callable=calcular, op_kwargs={"precio": 25, "cantidad": 4})
```

op_kwargs se convierte en argumentos nombrados.

### Resultado

El retorno esperado es 100.

## Para recordar

Entrega la función sin llamarla en python_callable.

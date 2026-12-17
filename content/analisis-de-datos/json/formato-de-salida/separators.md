---
titulo: separators
orden: 50
busqueda:
  - JSON compacto
  - separadores
plantilla: curso
---

## Explicación

`separators=(separador_de_elementos, separador_clave_valor)` controla el espacio alrededor de comas y dos puntos.

## Ejemplo [1] · Compactar un registro

```python probar
print(json.dumps({"id": 101, "monto": 120.5}, separators=(",", ":")))
```

El contenido sigue siendo JSON válido.

### Resultado

`{"id":101,"monto":120.5}`.

## Para recordar

Usa `(",", ":")` para quitar espacios innecesarios.

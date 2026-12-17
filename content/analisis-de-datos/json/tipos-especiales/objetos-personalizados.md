---
titulo: Objetos personalizados
orden: 70
busqueda:
  - class
  - dataclass
  - asdict
plantilla: curso
---

## Explicación

Para serializar instancias de clases propias, define una representación compatible, por ejemplo mediante `dataclasses.asdict`.

## Ejemplo [1] · Convertir un pedido de una clase

```python probar
from dataclasses import dataclass, asdict
@dataclass
class Pedido:
    id: int
    monto: int
print(json.dumps(asdict(Pedido(101, 120))))
```

`asdict` prepara un diccionario antes de serializar.

### Resultado

`{"id": 101, "monto": 120}`.

## Para recordar

JSON no reconstruye instancias automáticamente.

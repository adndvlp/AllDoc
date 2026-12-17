---
titulo: __conform__() y PrepareProtocol
orden: 30
busqueda:
  - __conform__
  - PrepareProtocol
plantilla: curso
---

## Explicación

Un objeto puede adaptarse mediante __conform__ cuando se solicita PrepareProtocol.

## Ejemplo [1] · Adaptar un código personalizado

```python probar
class Codigo:
    def __init__(self, valor):
        self.valor = valor
    def __conform__(self, protocolo):
        if protocolo is sqlite3.PrepareProtocol:
            return self.valor
print(con.execute("SELECT ?", (Codigo("MX-01"),)).fetchone())
```

El objeto devuelve su representación de almacenamiento.

### Resultado

`('MX-01',)`.

## Para recordar

Un adaptador registrado tiene prioridad.

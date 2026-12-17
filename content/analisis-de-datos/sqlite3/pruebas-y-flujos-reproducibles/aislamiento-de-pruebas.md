---
titulo: Aislamiento de pruebas
orden: 20
busqueda:
  - testing
  - fixture
  - aislamiento
plantilla: curso
---

## Explicación

Cada prueba abre su propia base para que las modificaciones no contaminen otras pruebas.

## Ejemplo [1] · Comprobar independencia

```python probar
with closing(abrir_demo()) as a, closing(abrir_demo()) as b:
    a.execute("DELETE FROM contactos")
    print(a.execute("SELECT COUNT(*) FROM contactos").fetchone())
    print(b.execute("SELECT COUNT(*) FROM contactos").fetchone())
```

La segunda conexión conserva sus filas originales.

### Resultado

`(0,)`, `(4,)`.

## Para recordar

Una conexión nueva equivale a un estado inicial nuevo en la demo.

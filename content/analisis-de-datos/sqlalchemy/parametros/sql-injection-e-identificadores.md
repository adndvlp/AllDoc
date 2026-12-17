---
titulo: SQL injection e identificadores
orden: 50
busqueda:
  - SQL injection e identificadores
  - Tratar una entrada maliciosa como valor literal
plantilla: curso
---

## Explicación

Los parámetros protegen valores, no nombres de tablas ni columnas. Elige identificadores desde una lista permitida.

## Ejemplo [1] · Tratar una entrada maliciosa como valor literal

```python probar
entrada = "MX' OR 1=1 --"
ver(text("SELECT nombre FROM clientes WHERE pais = :p"), {"p":entrada})
```

No interpoles identificadores externos sin validarlos.

### Resultado · Ver resultado

```text
('nombre',)
[]
```

## Para recordar

No interpoles identificadores externos sin validarlos.

---
titulo: Conciliar información
orden: 50
busqueda:
  - conciliación
  - comparar importes
  - diferencias
plantilla: curso
---

## Explicación

Compara registros por identificador y detecta diferencias entre fuentes.

## Ejemplo [1] · Encontrar un importe discrepante

```python probar
esperados = {101:1600,102:100,103:800,104:155,105:40}
for r in ws.iter_rows(min_row=2,values_only=True):
    importe = r[3]*r[4]
    if esperados.get(r[0]) != importe:
        print(r[0],importe,esperados.get(r[0]))
```

### Resultado

104 150 155; diferencia de 5 en el registro 104.

## Para recordar

Aclara si faltantes son discrepancias o registros válidos; verifica unicidad de claves.

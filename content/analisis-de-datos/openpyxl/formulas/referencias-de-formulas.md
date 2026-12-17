---
titulo: Referencias relativas, absolutas y mixtas
orden: 30
busqueda:
  - A1
  - $A$1
  - $A1
  - A$1
plantilla: curso
---

## Explicación

Las referencias relativas cambian al copiar fórmulas; el signo $ fija fila, columna o ambas.

## Ejemplo [1] · Fijar la referencia a la meta

```python probar
ws['H2'] = '=D2*E2'
ws['I2'] = '=H2/Resumen!$B$2'
print(ws['I2'].value)
```

### Resultado

=H2/Resumen!$B$2; valor calculado esperado 0.8. H2 cambia al copiar la fórmula por filas, pero la referencia $B$2 permanece fija.

## Para recordar

$ fija la parte que sigue; una fórmula asignada manualmente no se traduce sola.

## Nota

El efecto visual o de cálculo se observa en Excel; el código configura o almacena sus propiedades.

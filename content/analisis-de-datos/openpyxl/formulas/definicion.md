---
titulo: Fórmulas de Excel
orden: 10
busqueda:
  - fórmula
  - SUM
  - calcular excel
  - signo igual
plantilla: curso
---

## Explicación

openpyxl almacena y recupera fórmulas de Excel; no implementa su motor de cálculo.

## Ejemplo [1] · Guardar el cálculo del importe

```python probar
ws['H2'] = '=D2*E2'
print(ws['H2'].value)
```

### Resultado

=D2*E2; al recalcular en Excel el valor esperado es 1600.

## Para recordar

Usa nombres de funciones en inglés y coma como separador de argumentos en el archivo.

## Nota

El efecto visual o de cálculo se observa en Excel; el código configura o almacena sus propiedades.

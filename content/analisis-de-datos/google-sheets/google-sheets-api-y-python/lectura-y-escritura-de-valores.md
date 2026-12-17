---
titulo: Lectura y escritura de valores
orden: 30
busqueda:
  - Lectura y escritura de valores
  - leer dos columnas
plantilla: curso
---

## Explicación

values.get lee rangos; values.update y append escriben con modo RAW o USER_ENTERED.

## Ejemplo [1] · Leer dos columnas

```python
resultado = service.spreadsheets().values().get(spreadsheetId=sheet_id, range='Productos!A2:B3').execute()
print(resultado['values'])
```

Practica este ejemplo en Google Sheets con el entorno indicado en la ficha.

### Resultado

Con service autenticado y sheet_id del archivo de esta guía: [['P1','Mouse'],['P2','Monitor']].

## Para recordar

RAW no interpreta fórmulas; USER_ENTERED aplica interpretación de entrada.

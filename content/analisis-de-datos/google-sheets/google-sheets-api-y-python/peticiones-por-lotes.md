---
titulo: Peticiones por lotes
orden: 40
busqueda:
  - Peticiones por lotes
  - escribir un valor sin fórmula
plantilla: curso
---

## Explicación

values.batchUpdate escribe múltiples rangos; spreadsheets.batchUpdate cambia estructura, formatos y otros objetos.

## Ejemplo [1] · Escribir un valor sin fórmula

```python
service.spreadsheets().values().batchUpdate(spreadsheetId=sheet_id, body={'valueInputOption':'RAW','data':[{'range':'Practica!F1','values':[[2000]]}]}).execute()
```

Practica este ejemplo en Google Sheets con el entorno indicado en la ficha.

### Resultado

F1 contiene 2000. Requiere scope de escritura y permiso de edición.

## Para recordar

Agrupa solicitudes y revisa alcance para evitar modificaciones parciales no deseadas.

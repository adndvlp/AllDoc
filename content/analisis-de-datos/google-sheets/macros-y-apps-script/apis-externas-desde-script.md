---
titulo: APIs externas desde script
orden: 80
busqueda:
  - APIs externas desde script
  - comprobar respuesta http
plantilla: curso
---

## Explicación

UrlFetchApp realiza solicitudes HTTP desde Apps Script con autorización según contexto.

## Ejemplo [1] · Comprobar respuesta HTTP

```javascript
function consultar() { const r=UrlFetchApp.fetch('https://example.com/'); console.log(r.getResponseCode()); }
```

Practica este ejemplo en Google Sheets con el entorno indicado en la ficha.

### Resultado

Con acceso externo y servicio disponible, el registro muestra 200; puede variar por red o permisos.

## Para recordar

No incrustes credenciales en hojas o scripts compartidos.

---
titulo: SPLIT y REPLACE
orden: 50
busqueda:
  - split
  - replace
  - delimitador
plantilla: curso
---

## Explicación

SPLIT separa un token por delimitador; REPLACE sustituye coincidencias de texto.

## Ejemplo [1] · Extraer dominio

En leads.csv crea SPLIT([Email],'@',2) y muestra por LeadID.

### Resultado

L01: example.com; L04: NULL.

## Para recordar

SPLIT depende del conector y posición.

## Nota

Si SPLIT no está disponible usa un extract compatible.

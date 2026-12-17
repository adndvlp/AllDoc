---
titulo: Columna a partir de ejemplos
orden: 50
busqueda:
  - columna de ejemplos
  - AI
  - extracción
plantilla: curso
---

## Explicación

Column From Examples intenta deducir una transformación a partir de salidas que introduces.

## Ejemplo [1] · Extraer dominios desde ejemplos

1. Crea una copia de Leads
2. Filtra correo no nulo y no vacío y limpia espacios
3. Agregar columna > Columna a partir de ejemplos > Desde selección, elige correo y escribe ejemplo.com para una fila
4. Revisa la inferencia y confirma solo si extrae el texto después de @

Comprueba que la fórmula no sea simplemente una constante; si lo es, usa Text.AfterDelimiter.

### Resultado

4 filas válidas con dominio ejemplo.com.

## Para recordar

Revisa la fórmula generada: los ejemplos no cubren todos los casos.

## Nota

La inferencia varía; para verificarla agrega un correo con otro dominio y comprueba que cambie la salida.

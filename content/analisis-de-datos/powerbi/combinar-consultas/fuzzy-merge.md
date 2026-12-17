---
titulo: Fuzzy Merge
orden: 50
busqueda:
  - fuzzy matching
  - coincidencia aproximada
plantilla: curso
---

## Explicación

Busca coincidencias aproximadas entre columnas de texto; usa umbral configurable y revisión humana.

## Ejemplo [1] · Revisar variantes de país

1. Crea tabla de referencia con Mexico y Espana.
2. Combina Sucios[Pais] con esa tabla habilitando coincidencia aproximada.
3. Inspecciona coincidencias y ajusta umbral.

### Resultado

Puedes revisar candidatos como México/Mexico; el resultado exacto depende de configuración y cultura.

## Para recordar

No uses fuzzy como prueba definitiva de identidad.

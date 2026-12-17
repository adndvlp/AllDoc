---
titulo: Funciones personalizadas
orden: 10
busqueda:
  - custom function
  - función M
  - reutilizar
plantilla: curso
---

## Explicación

Una función personalizada encapsula lógica reutilizable. Puede recibir un valor o tabla y devolver otro valor o tabla.

## Ejemplo [1] · Crear una función de normalización

```powerquery
let Normalizar = (t as nullable text) as nullable text => Text.Lower(Text.Trim(t)) in Normalizar(" ANA@ejemplo.com ")
```

La función admite texto y null.

### Resultado

"ana@ejemplo.com".

## Para recordar

Define los argumentos y el resultado; invócala con valores concretos.

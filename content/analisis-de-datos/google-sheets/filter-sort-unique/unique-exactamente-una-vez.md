---
titulo: UNIQUE exactamente una vez
orden: 60
busqueda:
  - UNIQUE exactamente una vez
  - encontrar importes sin repetición
plantilla: curso
---

## Explicación

El tercer argumento TRUE devuelve valores que solo aparecen una vez.

## Ejemplo [1] · Encontrar importes sin repetición

```excel probar
=UNIQUE(Ventas!J2:J9,FALSE,TRUE)
```

### Resultado

600,100,400 en ese orden.

## Para recordar

No equivale a quitar duplicados y conservar uno de cada.

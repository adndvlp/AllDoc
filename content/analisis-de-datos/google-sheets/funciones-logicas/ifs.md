---
titulo: IFS
orden: 30
busqueda:
  - IFS
  - clasificar importes en tres niveles
plantilla: curso
---

## Explicación

Evalúa condiciones en orden y devuelve el valor de la primera verdadera.

## Ejemplo [1] · Clasificar importes en tres niveles

```excel probar
=IFS(Ventas!J2>=500,"Alto",Ventas!J2>=200,"Medio",TRUE,"Bajo")
```

### Resultado

Medio.

## Para recordar

Pon TRUE al final como caso general.

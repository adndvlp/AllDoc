---
titulo: INDEX y MATCH
orden: 70
busqueda:
  - INDEX y MATCH
  - buscar país por id
plantilla: curso
---

## Explicación

Combina posición de una clave con extracción de un valor.

## Ejemplo [1] · Buscar país por ID

```excel probar
=INDEX(Clientes!C2:C6,MATCH(3,Clientes!A2:A6,0))
```

### Resultado

Spain.

## Para recordar

Los rangos deben corresponder a las mismas filas.

---
titulo: Administrative, Discovery y Semantic Layer APIs
orden: 50
busqueda:
  - Administrative, Discovery y Semantic Layer APIs
  - Consultar una ejecución mediante la API administrativa
plantilla: curso
---

## Explicación

Las APIs de plataforma permiten administrar jobs, consultar metadatos y consumir métricas respectivamente.

## Ejemplo [1] · Consultar una ejecución mediante la API administrativa

```text
Obtener token autorizado → elegir base URL de cuenta → consultar run por ID con endpoint documentado
```

Las APIs de plataforma permiten administrar jobs, consultar metadatos y consumir métricas respectivamente.

### Resultado

Se recibe metadata de ejecución si token, cuenta e ID son válidos; no requiere acceso directo al warehouse para consultar el estado.

## Para recordar

Usar tokens de alcance mínimo y endpoint regional correcto; no confundir con API Python de Core.

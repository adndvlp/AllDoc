---
titulo: Verificación de resultados
orden: 20
busqueda:
  - Verificación de resultados
  - contrastar una fórmula sugerida
plantilla: curso
---

## Explicación

Una propuesta de IA puede contener referencias incorrectas o supuestos no declarados.

## Ejemplo [1] · Contrastar una fórmula sugerida

```excel probar
=SUMIF(Ventas!H2:H9,"completed",Ventas!J2:J9)
```

### Resultado

2000; cualquier resumen equivalente debe coincidir con este cálculo para los datos de la guía.

## Para recordar

Valida filtros, rangos, denominadores y casos límite.

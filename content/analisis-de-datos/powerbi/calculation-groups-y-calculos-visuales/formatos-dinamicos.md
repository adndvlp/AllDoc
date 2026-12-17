---
titulo: Formatos dinámicos
orden: 30
busqueda:
  - dynamic format strings
  - formato dinámico
plantilla: curso
---

## Explicación

Una expresión de formato dinámico cambia cómo se representa una medida sin convertir el valor a texto.

## Ejemplo [1] · Cambiar formato según categoría

1. Selecciona Ventas > Formato dinámico; usa `IF(SELECTEDVALUE(Productos[Categoria])="Muebles", "#,0.00", "#,0")`.

### Resultado

Muebles aparece 450.00 y Tecnologia 650, ambos numéricos.

## Para recordar

Mantén el tipo numérico para gráficos y ordenación.

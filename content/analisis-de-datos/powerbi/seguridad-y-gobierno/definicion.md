---
titulo: Seguridad y gobierno
orden: 10
busqueda:
  - RLS
  - OLS
  - security
  - governance
plantilla: curso
---

## Explicación

Power BI combina permisos de acceso con reglas de seguridad de datos y políticas de protección.

## Ejemplo [1] · Probar acceso regional

1. En copia del modelo crea rol Mexico con expresión `Clientes[Pais] = "Mexico"` en Clientes.
2. Usa Ver como rol Mexico y abre tarjeta Ventas.

### Resultado

820 en vez de 1100.

## Para recordar

Ocultar una columna no equivale a protegerla.

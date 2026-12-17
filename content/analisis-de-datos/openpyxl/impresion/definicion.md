---
titulo: Impresión y configuración de página
orden: 10
busqueda:
  - impresión excel
  - área
  - page_setup
plantilla: curso
---

## Explicación

Las propiedades de impresión controlan qué se imprime y cómo se distribuye en páginas.

## Ejemplo [1] · Limitar la impresión al rango de ventas

```python probar
ws.print_area = 'A1:G6'
print(ws.print_area)
```

### Resultado

Área Ventas!$A$1:$G$6.

## Para recordar

El resultado final depende de Excel, la impresora y el papel.

## Nota

El efecto visual o de cálculo se observa en Excel; el código configura o almacena sus propiedades.

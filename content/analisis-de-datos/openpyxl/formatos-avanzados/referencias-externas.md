---
titulo: Referencias externas
orden: 70
busqueda:
  - keep_links
  - external links
plantilla: curso
---

## Explicación

keep_links controla si se conservan datos almacenados de vínculos externos al cargar.

## Ejemplo [1] · Cargar conservando vínculos externos

```python probar
libro = load_workbook('ventas_base.xlsx',keep_links=True)
print(libro.sheetnames)
```

### Resultado

['Ventas', 'Resumen']; con un libro vinculado, se solicita preservar la información externa admitida.

## Para recordar

No resuelve ni actualiza archivos externos; no elimines vínculos inadvertidamente.

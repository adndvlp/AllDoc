---
titulo: Guardar cambios y cerrar
orden: 40
busqueda:
  - editar archivo
  - cerrar workbook
  - guardar copia
plantilla: curso
---

## Explicación

save() persiste cambios y close() cierra los recursos del libro cuando corresponda.

## Ejemplo [1] · Modificar una copia y cerrar

```python probar
libro = load_workbook('ventas_base.xlsx')
libro['Ventas']['B2'] = 'Monitor'
libro.save('ventas_editadas.xlsx')
libro.close()
print(load_workbook('ventas_editadas.xlsx')['Ventas']['B2'].value)
```

### Resultado

Monitor; el archivo original no cambia.

## Para recordar

close() no sustituye save(); en modo normal apenas tiene efecto, en lectura optimizada sí importa.

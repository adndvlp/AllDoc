---
titulo: pie
orden: 20
busqueda:
  - pie
  - circular
  - pastel
  - autopct
plantilla: curso
---

## Explicación

`pie()` muestra componentes mutuamente excluyentes de un total positivo.

## Ejemplo [1] · Mostrar participación de canales

```python probar
fig, ax = plt.subplots()
ax.pie([300, 240], labels=['Online', 'Tienda'], autopct='%.1f%%')
```

Los dos valores suman 540.

### Resultado

Sectores 55.6 % y 44.4 %.

## Para recordar

Evita usar sectores para porcentajes que no forman un total.

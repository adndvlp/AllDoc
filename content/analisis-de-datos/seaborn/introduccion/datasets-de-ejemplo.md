---
titulo: Datasets de ejemplo
orden: 30
busqueda:
  - Datasets de ejemplo
  - Cargar propinas
plantilla: curso
---

## Explicación

`load_dataset()` descarga conjuntos de datos de ejemplo de Seaborn.

## Ejemplo [1] · Cargar propinas

```python
tips = sns.load_dataset("tips")
print(tips.columns.tolist())
```

El dataset permite practicar con datos externos. Ejecuta este ejemplo en Python local con acceso a Internet.

### Resultado

Columnas `total_bill`, `tip`, `sex`, `smoker`, `day`, `time` y `size`.

## Para recordar

No es el método para leer archivos propios; usa pandas para ellos.

## Nota

Requiere conexión la primera vez; los demás ejemplos no dependen de internet.

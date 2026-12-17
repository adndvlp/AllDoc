---
titulo: ScalarFormatter y FormatStrFormatter
orden: 90
busqueda:
  - ScalarFormatter
  - FormatStrFormatter
  - notación científica
plantilla: curso
---

## Explicación

`ScalarFormatter` ajusta automáticamente la representación numérica; `FormatStrFormatter` usa formato de estilo `%`.

## Ejemplo [1] · Evitar offset y notación científica

```python probar
fig, ax = plt.subplots()
ax.plot([1,2,3], [1000001,1000002,1000003])
f = ticker.ScalarFormatter(useOffset=False)
f.set_scientific(False)
ax.yaxis.set_major_formatter(f)
```

Se desactivan ambas abreviaciones.

### Resultado

Marcas con números completos.

## Ejemplo [2] · Mostrar un decimal

```python probar
fig, ax = plt.subplots()
ax.plot(meses, conversion)
ax.yaxis.set_major_formatter(ticker.FormatStrFormatter('%.2f'))
```

La plantilla se aplica a cada marca.

### Resultado

Etiquetas como 0.10 o 0.15.

## Para recordar

Controla presentación, no redondea los datos almacenados.

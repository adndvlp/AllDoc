---
titulo: secondary_xaxis y secondary_yaxis
orden: 30
busqueda:
  - secondary_xaxis
  - secondary_yaxis
  - conversión de unidades
plantilla: curso
---

## Explicación

Un eje secundario representa una transformación invertible de los valores del eje principal.

## Ejemplo [1] · Mostrar horas y minutos

```python probar
fig, ax = plt.subplots()
ax.plot([1,2,3],[10,20,30])
ax.set_xlabel('Horas')
sec = ax.secondary_xaxis('top',functions=(lambda h:h*60,lambda m:m/60))
sec.set_xlabel('Minutos')
```

60 minutos equivalen a una hora en las dos escalas.

### Resultado

Eje superior en minutos e inferior en horas.

## Ejemplo [2] · Mostrar miles de pesos y pesos

```python probar
fig, ax = plt.subplots()
ax.bar(regiones,ventas_region)
sec = ax.secondary_yaxis('right',functions=(lambda k:k*1000,lambda p:p/1000))
sec.set_ylabel('MXN')
```

La escala derecha equivale a la izquierda multiplicada por 1000.

### Resultado

Dos escalas verticales equivalentes.

## Para recordar

Proporciona una función de ida y otra de vuelta.

---
titulo: step y stairs
orden: 30
busqueda:
  - escalones
  - step
  - stairs
  - intervalos
plantilla: curso
---

## Explicación

`step()` dibuja cambios escalonados entre coordenadas; `stairs()` recibe alturas e intervalos delimitados por bordes.

## Ejemplo [1] · Mostrar una tarifa por intervalo

```python probar
fig, ax = plt.subplots()
ax.stairs([10, 20, 15], [0, 1, 2, 3])
```

Los bordes delimitan tres intervalos consecutivos.

### Resultado

Tres tramos horizontales con alturas 10, 20 y 15.

## Ejemplo [2] · Mostrar cambios desde cada mes

```python probar
fig, ax = plt.subplots()
ax.step(meses, ventas, where='post')
```

`where='post'` mantiene el valor hasta el siguiente punto.

### Resultado

Una línea escalonada con cambios en las posiciones mensuales.

## Para recordar

En `stairs` hay un borde más que alturas.

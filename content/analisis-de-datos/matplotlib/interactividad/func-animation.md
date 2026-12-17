---
titulo: FuncAnimation
orden: 50
busqueda:
  - FuncAnimation
  - frames
  - interval
  - animación
plantilla: curso
---

## Explicación

`FuncAnimation` actualiza una figura a partir de una función llamada para cada frame.

## Ejemplo [1] · Animar la evolución de ventas

```python probar
fig, ax = plt.subplots()
linea, = ax.plot([],[],marker='o')
ax.set_xlim(0,5)
ax.set_ylim(0,250)
ax.set_xticks(range(6),meses)
def actualizar(i):
    linea.set_data(np.arange(i+1),ventas[:i+1])
    return linea,
ani = FuncAnimation(fig,actualizar,frames=6,interval=300,repeat=False)
ani.save(salida/'ventas.gif',writer='pillow',fps=3)
```

Cada frame agrega un mes al gráfico.

### Resultado

Un GIF de seis frames lógicos que termina en junio con 210.

## Para recordar

Conserva la referencia `ani`; para guardar GIF puedes usar PillowWriter con Pillow instalado.

---
titulo: savez y savez_compressed
orden: 50
busqueda:
  - savez y savez_compressed
  - guardar varios conjuntos en un archivo lógico.
plantilla: curso
---

## Explicación

Guardan varios arrays nombrados en un archivo NPZ; la segunda función comprime el contenido.

## Ejemplo [1] · Guardar varios conjuntos en un archivo lógico

```python probar
from io import BytesIO
f = BytesIO()
np.savez_compressed(f, ventas=ventas, clientes=clientes)
f.seek(0)
with np.load(f) as datos:
    print(datos.files)
    print(datos['clientes'])
f2 = BytesIO()
np.savez(f2, ventas=ventas)
f2.seek(0)
with np.load(f2) as datos:
    print(datos['ventas'].shape)
```

Usa un gestor de contexto al abrir NPZ para cerrar el archivo.

### Resultado · Ver resultado en NumPy 2.3.5

```text
['ventas', 'clientes']
[1 2 1 3 2 3]
(3, 4)
```

## Para recordar

Usa un gestor de contexto al abrir NPZ para cerrar el archivo.

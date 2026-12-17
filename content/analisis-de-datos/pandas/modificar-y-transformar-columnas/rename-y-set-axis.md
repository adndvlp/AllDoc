---
titulo: rename y set_axis
orden: 30
busqueda:
  - rename y set_axis
  - cambiar nombres de columnas
  - pandas modificar y transformar columnas
plantilla: curso
---

## Explicación

rename cambia etiquetas específicas; set_axis reemplaza todas las de un eje.

## Ejemplo [1] · Cambiar nombres de columnas

```python probar
clientes.rename(columns={'nombre':'cliente','pais':'mercado'})[['cliente','mercado']]
```

Renombrar no convierte valores.

### Resultado · Ver resultado en pandas 2.2.3

```text
  cliente mercado
0     Ana      MX
1    Luis      MX
2   Marta      ES
3   Pedro    None
4     Eva      ES
```

## Para recordar

Renombrar no convierte valores.

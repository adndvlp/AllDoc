---
titulo: Conversión de tipos
orden: 10
busqueda:
  - conversión de tipos
  - qué es conversión de tipos
  - cómo usar conversión de tipos en pandas
plantilla: curso
---

## Explicación

Los tipos determinan cómo se comparan, calculan y almacenan los datos.

## Ejemplo [1] · Conservar el identificador como texto

```python probar
clientes['cliente_id'].astype('string').head(2)
```

No confundir convertir a texto con formatear una fecha.

### Resultado · Ver resultado en pandas 2.2.3

```text
0    1
1    2
```

## Para recordar

Convierte y verifica antes de calcular.

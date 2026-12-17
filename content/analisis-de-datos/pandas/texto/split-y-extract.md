---
titulo: split y extract
orden: 70
busqueda:
  - split y extract
  - separar usuario y dominio
  - pandas texto
plantilla: curso
---

## Explicación

split separa por delimitador; extract recupera grupos capturados por una expresión regular.

## Ejemplo [1] · Separar usuario y dominio

```python probar
leads['email'].str.split('@',expand=True).set_axis(['usuario','dominio'],axis=1)
```

expand=True devuelve columnas en split.

### Resultado · Ver resultado en pandas 2.2.3

```text
  usuario      dominio
0     ana  ejemplo.com
1    luis  ejemplo.com
2     ana  ejemplo.com
3    None         None
4     eva  ejemplo.com
```

## Para recordar

expand=True devuelve columnas en split.

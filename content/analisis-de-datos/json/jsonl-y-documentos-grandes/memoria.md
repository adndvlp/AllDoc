---
titulo: Memoria y procesamiento incremental
orden: 40
busqueda:
  - memoria
  - archivo grande
  - streaming
  - generador
plantilla: curso
---

## Explicación

`json.load` interpreta un documento completo y construye su estructura en memoria. JSONL permite consumir registros uno a uno; para arreglos JSON enormes se necesita un parser incremental externo o cambiar de formato.

## Ejemplo [1] · Crear un iterador de montos

```python probar
with open(ruta_jsonl, encoding="utf-8") as f:
    montos = (json.loads(linea)["monto"] for linea in f)
    print(max(montos))
```

El generador se consume mientras el archivo sigue abierto.

### Resultado

`120.5`.

## Para recordar

`iterencode` sirve para escribir, no para leer un arreglo incrementalmente.

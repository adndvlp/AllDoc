---
titulo: CSV y TXT
orden: 30
busqueda:
  - CSV
  - TXT
  - Csv.Document
  - delimitador
plantilla: curso
---

## Explicación

Los archivos delimitados separan campos mediante caracteres como coma, punto y coma o tabulador.

## Ejemplo [1] · Leer texto separado por punto y coma

```powerquery
Csv.Document("id;importe#(lf)1;100#(lf)2;200", [Delimiter=";", Encoding=65001])
```

Se interpreta el texto literal como contenido CSV, no como ruta.

### Resultado

Column1 y Column2: (id,importe), (1,100), (2,200), todavía como texto.

## Para recordar

Comprueba delimitador y codificación antes de asignar tipos.

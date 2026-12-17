---
titulo: Archivo de ejemplo y función
orden: 30
busqueda:
  - Transform Sample File
  - Transform File
  - consulta auxiliar
plantilla: curso
---

## Explicación

El asistente genera consultas auxiliares y una función para transformar cada binario según el archivo de ejemplo.

## Ejemplo [1] · Crear una función de lectura CSV sin archivos

```powerquery
let Leer = (b as binary) as table => Table.TransformColumnTypes(Table.PromoteHeaders(Csv.Document(b,[Delimiter=",",Encoding=65001])),{{"id",Int64.Type},{"importe",type number}}), A = Text.ToBinary("id,importe#(lf)101,100"), B = Text.ToBinary("id,importe#(lf)104,150") in Table.Combine({Leer(A),Leer(B)})
```

Los binarios literales simulan el contenido de dos archivos.

### Resultado

2 filas: (101,100),(104,150), ambos campos numéricos.

## Para recordar

Edita la transformación común, no cada archivo individualmente.

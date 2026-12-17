---
titulo: Interpretar XML
orden: 60
busqueda:
  - XML
  - ElementTree
  - findtext
plantilla: curso
---

## Explicación

ElementTree interpreta documentos XML y permite seleccionar elementos.

## Ejemplo [1] · Leer importe de una respuesta XML simulada

```python probar
import xml.etree.ElementTree as ET
r = httpx.Response(200, content=b"<pedido><importe>800</importe></pedido>")
print(int(ET.fromstring(r.content).findtext("importe")))
```

Para XML no confiable considera un parser endurecido, como defusedxml, según el origen.

### Resultado

`800`.

## Para recordar

Para XML no confiable considera un parser endurecido, como defusedxml, según el origen.

---
titulo: "data: texto y bytes"
orden: 70
busqueda:
  - raw body
  - bytes
  - XML
plantilla: curso
---

## Explicación

data también permite enviar un cuerpo ya construido. Si corresponde, establece su tipo de contenido.

## Ejemplo [1] · Enviar XML como bytes

```python probar
r = requests.post(BASE + "/echo", data=b"<order>101</order>", headers={"Content-Type": "application/xml"}, timeout=5)
print(r.json()["body"])
```

No mezcles json con data o files en la misma petición.

### Resultado

\<order>101\</order>.

## Para recordar

No mezcles json con data o files en la misma petición.

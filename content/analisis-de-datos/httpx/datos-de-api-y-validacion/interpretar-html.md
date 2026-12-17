---
titulo: Interpretar HTML
orden: 70
busqueda:
  - HTML
  - BeautifulSoup
  - select_one
plantilla: curso
---

## Explicación

Un parser HTML extrae elementos de páginas; HTTPX solo recupera el documento.

## Ejemplo [1] · Extraer un importe de HTML simulado

```python probar
from bs4 import BeautifulSoup
r = httpx.Response(200, text='<p class="importe">800</p>')
soup = BeautifulSoup(r.text, "html.parser")
print(soup.select_one(".importe").get_text())
```

Para scraping revisa permisos, condiciones de uso y límites del sitio.

### Resultado

`800`.

## Para recordar

Para scraping revisa permisos, condiciones de uso y límites del sitio.

## Nota

Requiere `python -m pip install beautifulsoup4`.

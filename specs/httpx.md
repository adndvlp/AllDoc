> Las fichas se editan en [content/analisis-de-datos/httpx](../content/analisis-de-datos/httpx). Este archivo conserva los datos y las fuentes de la versión 1.

# HTTPX

**Clave** `httpx`

**Área** Análisis de datos · Python (ubicación propuesta)

**Resumen** Cliente HTTP síncrono y asíncrono para consultar APIs, enviar datos y automatizar extracciones desde Python.

**Alcance** Fundamentos HTTP, peticiones, respuestas, clientes, errores, autenticación, seguridad, asincronía, streaming, configuración y transportes; patrones de consumo de APIs, extracción, ETL y pruebas. Incluye fundamentos y extensiones avanzadas; no presupone que todas sean requisitos de entrevistas junior.

**Entorno** Python 3.10+ y HTTPX 0.28.1 (versión de referencia). Instalación: `python -m pip install httpx==0.28.1`. Los ejemplos usan código Python; las dependencias complementarias se indican donde corresponda. Los ejemplos simulados no necesitan Internet. Los de infraestructura real identifican sus requisitos y no se ejecutan contra servicios externos.

## Datos compartidos

API ficticia de pedidos en `https://ventas.example`. Se utiliza `httpx.MockTransport` para devolver respuestas deterministas sin servidor real. Ejecuta la preparación una vez y cada ejemplo por separado en el mismo entorno; los ejemplos usan clientes independientes y el servidor de prueba no modifica los pedidos al recibir escrituras. La simulación no verifica TLS, proxies, tiempos reales, pooling ni protocolos de red; esos ejemplos requieren infraestructura real.

| id | cliente | importe | estado | fecha |
| --- | --- | ---: | --- | --- |
| 1 | Ana | 800 | completed | 2026-08-01 |
| 2 | Luis | 300 | cancelled | 2026-08-02 |
| 3 | Ana | 500 | completed | 2026-08-03 |
| 4 | Marta | 900 | completed | 2026-08-04 |

#### Preparar la API simulada

```python
import httpx
import json
import asyncio
from pathlib import Path
from tempfile import TemporaryDirectory

BASE = "https://ventas.example"
PEDIDOS = [
    {"id": 1, "cliente": "Ana", "importe": 800,
     "estado": "completed", "fecha": "2026-08-01"},
    {"id": 2, "cliente": "Luis", "importe": 300,
     "estado": "cancelled", "fecha": "2026-08-02"},
    {"id": 3, "cliente": "Ana", "importe": 500,
     "estado": "completed", "fecha": "2026-08-03"},
    {"id": 4, "cliente": "Marta", "importe": 900,
     "estado": "completed", "fecha": "2026-08-04"},
]


def handler(req):
    p = req.url.path
    q = req.url.params
    if p == "/pedidos" and req.method == "GET":
        filas = [x for x in PEDIDOS if
                 (not q.get("estado") or x["estado"] == q["estado"])
                 and x["fecha"] > q.get("desde", "")]
        n = int(q.get("limit", "2"))
        i = int(q.get("cursor", q.get("offset", "0")))
        if "page" in q:
            i = (int(q["page"]) - 1) * n
        siguiente = str(i+n) if i+n < len(filas) else None
        headers = {}
        if siguiente is not None:
            headers["Link"] = (f'<{BASE}/pedidos?offset={siguiente}&limit={n}>; rel="next"')
        return httpx.Response(200, json={"items": filas[i:i+n],
                              "next_cursor": siguiente, "total": len(filas)},
                              headers=headers)
    if p.startswith("/pedidos/") and req.method == "GET":
        fila = next((x for x in PEDIDOS if str(x["id"]) == p.rsplit("/",1)[-1]), None)
        return httpx.Response(200 if fila else 404, json=fila or {"error": "no encontrado"})
    if p == "/echo" or (p.startswith("/pedidos") and req.method != "GET"):
        if req.method == "HEAD":
            return httpx.Response(200, headers={"X-Total": "4"})
        if req.method == "OPTIONS":
            return httpx.Response(204, headers={"Allow": "GET, POST, OPTIONS"})
        if req.method == "DELETE":
            return httpx.Response(204)
        return httpx.Response(201 if req.method == "POST" else 200,
            json={"method": req.method, "params": list(q.multi_items()),
                  "authorization": req.headers.get("Authorization"),
                  "accept": req.headers.get("Accept"),
                  "cookie": req.headers.get("Cookie"),
                  "content_type": req.headers.get("Content-Type"),
                  "body": req.content.decode("utf-8", errors="replace")})
    if p == "/csv":
        return httpx.Response(200, content=b"id,importe\n1,800\n3,500\n",
                              headers={"Content-Type": "text/csv; charset=utf-8"})
    if p == "/ndjson":
        return httpx.Response(200, text='{"id":1}\n{"id":3}\n')
    if p == "/redirect":
        return httpx.Response(302, headers={"Location": "/pedidos/1"})
    if p == "/loop":
        return httpx.Response(302, headers={"Location": "/loop"})
    if p == "/login":
        return httpx.Response(200, json={"ok": True}, headers={"Set-Cookie": "session=demo; Path=/"})
    if p == "/private":
        ok = req.headers.get("Authorization") == "Bearer demo"
        return httpx.Response(200 if ok else 401, json={"ok": ok})
    if p == "/cache":
        h = {"ETag": '"v1"', "Last-Modified": "Sat, 01 Aug 2026 00:00:00 GMT"}
        if req.headers.get("If-None-Match") == h["ETag"] or (
            "If-None-Match" not in req.headers and req.headers.get("If-Modified-Since") == h["Last-Modified"]):
            return httpx.Response(304, headers=h)
        return httpx.Response(200, json={"total": 4}, headers=h)
    if p == "/graphql":
        return httpx.Response(200, json={"data": {"pedidos": [{"id": 1}]}})
    if p == "/malformado":
        return httpx.Response(200, text="no es JSON")
    if p == "/timeout":
        raise httpx.ReadTimeout("simulado", request=req)
    if p == "/conexion":
        raise httpx.ConnectError("simulado", request=req)
    if p.startswith("/status/"):
        estado = int(p.rsplit("/", 1)[-1])
        return httpx.Response(estado, headers={"Retry-After": "2"} if estado == 429 else {})
    return httpx.Response(404)


def demo(**kwargs):
    return httpx.Client(base_url=BASE, transport=httpx.MockTransport(handler), **kwargs)


def demo_async(**kwargs):
    return httpx.AsyncClient(base_url=BASE, transport=httpx.MockTransport(handler), **kwargs)

```

`demo()` y `demo_async()` son auxiliares de estos apuntes, no funciones de HTTPX. Los ejemplos con `httpx.get()` directamente usan una URL real cuando se indica. En un script asíncrono se usa `asyncio.run()`; en Jupyter con un bucle activo, ejecuta `await main()` en su lugar.

## Fuentes

Documentación oficial para la versión de referencia y conceptos complementarios. Las fichas son explicaciones y ejemplos originales, no una transcripción de la documentación.

- [HTTPX QuickStart](https://www.python-httpx.org/quickstart/) — métodos, parámetros, respuestas, estados, formularios, archivos, cookies, streaming.
- [HTTPX Developer Interface](https://www.python-httpx.org/api/) — firmas y clases públicas, propiedades y métodos.
- [HTTPX Clients](https://www.python-httpx.org/advanced/clients/) — configuración compartida, pooling y construcción de peticiones.
- [HTTPX Timeouts](https://www.python-httpx.org/advanced/timeouts/) — tiempos de conexión, lectura, escritura y pool.
- [HTTPX Exceptions](https://www.python-httpx.org/exceptions/) — jerarquía de excepciones.
- [HTTPX Resource Limits](https://www.python-httpx.org/advanced/resource-limits/) — límites de conexiones.
- [HTTPX Authentication](https://www.python-httpx.org/advanced/authentication/) — Basic, Digest, NetRC y Auth personalizado.
- [HTTPX SSL](https://www.python-httpx.org/advanced/ssl/) — verificación y SSLContext.
- [HTTPX Proxies](https://www.python-httpx.org/advanced/proxies/) — proxy, SOCKS y rutas.
- [HTTPX Environment Variables](https://www.python-httpx.org/environment_variables/) — proxies y certificados del entorno.
- [HTTPX HTTP/2](https://www.python-httpx.org/http2/) — habilitación y negociación del protocolo.
- [HTTPX Async Support](https://www.python-httpx.org/async/) — AsyncClient, streaming y backends.
- [HTTPX Event Hooks](https://www.python-httpx.org/advanced/event-hooks/) — callbacks síncronos y asíncronos.
- [HTTPX Logging](https://www.python-httpx.org/logging/) — registros HTTPX y httpcore.
- [HTTPX Transports](https://www.python-httpx.org/advanced/transports/) — transporte de red, pruebas, WSGI, ASGI y transportes personalizados.
- [HTTPX Extensions](https://www.python-httpx.org/advanced/extensions/) — extensiones y trace.
- [HTTPX Requests Compatibility](https://www.python-httpx.org/compatibility/) — diferencias con Requests.
- [HTTPX 0.28.1](https://pypi.org/project/httpx/0.28.1/) — versión utilizada y extras de instalación.
- [RFC 9110: HTTP Semantics](https://www.rfc-editor.org/rfc/rfc9110.html) — métodos, idempotencia, estados, encabezados, validadores y Retry-After.
- [RFC 6585](https://www.rfc-editor.org/rfc/rfc6585.html) — código 429.
- [RFC 8288](https://www.rfc-editor.org/rfc/rfc8288.html) — enlaces HTTP.
- [RFC 6749](https://www.rfc-editor.org/rfc/rfc6749.html) y [RFC 6750](https://www.rfc-editor.org/rfc/rfc6750.html) — OAuth 2.0 y Bearer.
- [GraphQL: respuesta](https://graphql.org/learn/response/) — estructura data y errors.
- [Python asyncio](https://docs.python.org/3/library/asyncio.html) — corutinas, gather, timeouts y semáforos.
- [Python json](https://docs.python.org/3/library/json.html), [csv](https://docs.python.org/3/library/csv.html), [sqlite3](https://docs.python.org/3/library/sqlite3.html) — transformación y almacenamiento.
- [pandas json_normalize](https://pandas.pydata.org/docs/reference/api/pandas.json_normalize.html) y [to_excel](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.to_excel.html) — análisis tabular y exportación.
- [RESPX](https://lundberg.github.io/respx/) y [pytest-httpx](https://colin-b.github.io/pytest_httpx/) — pruebas con bibliotecas externas.

Los patrones de paginación, rate limit, reintentos de aplicación, deduplicación, checkpoints y ETL son diseños ilustrativos; el contrato de cada servicio determina sus parámetros y garantías.

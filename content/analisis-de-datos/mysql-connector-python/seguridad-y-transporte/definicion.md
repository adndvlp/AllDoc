---
titulo: Seguridad y transporte
orden: 10
busqueda:
  - TLS
  - SSL
  - autenticación
plantilla: curso
---

## Explicación

La autenticación verifica la cuenta; TLS protege el tráfico y la validación del certificado verifica el servidor.

## Ejemplo [1] · Consultar si la sesión usa cifrado

```python
with abrir() as cnx, cnx.cursor(buffered=True) as cur:
    cur.execute("SHOW SESSION STATUS LIKE 'Ssl_cipher'")
    print(cur.fetchone()[1])
```

### Resultado

Nombre del cifrado si TLS está activo; cadena vacía si no.

## Para recordar

Usa permisos mínimos y valida identidad en conexiones remotas.

---
titulo: auth_plugin y autenticación
orden: 30
busqueda:
  - caching_sha2_password
  - auth_plugin
  - MFA
  - LDAP
  - Kerberos
  - OpenID Connect
plantilla: curso
---

## Explicación

El servidor negocia un plugin compatible con la cuenta; auth_plugin permite especificarlo cuando es necesario.

## Ejemplo [1] · Conectar con autenticación SHA-2

```python
with abrir(auth_plugin="caching_sha2_password") as cnx:
    print(cnx.connected)
```

### Resultado

True si la cuenta y el servidor admiten el plugin.

## Para recordar

No fuerces un plugin antiguo; la disponibilidad depende de servidor, plataforma y edición.

## Nota

MFA usa password1, password2 y password3 según factores; LDAP, Kerberos y OpenID Connect requieren configuración empresarial específica.

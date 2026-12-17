---
titulo: "Access: private, protected, public"
orden: 30
busqueda:
  - "Access: private, protected, public"
  - Publicar un contrato de consumo
plantilla: curso
---

## Explicación

private restringe refs al grupo; protected permite refs dentro del proyecto/paquetes compatibles; public permite interfaces entre proyectos habilitados.

## Ejemplo [1] · Publicar un contrato de consumo

```yaml
models:
  - name: fct_orders
    config:
      group: finance
      access: public
```

No confundir access con permisos SQL o seguridad de filas.

### Resultado

El recurso puede exponerse como interfaz a consumidores autorizados; en Mesh requiere configuración adicional.

## Para recordar

No confundir access con permisos SQL o seguridad de filas.

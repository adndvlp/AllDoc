---
titulo: Integraciones y providers
orden: 10
busqueda:
  - Definición
  - Integraciones y providers
  - Inspeccionar integraciones instaladas
plantilla: curso
---

## Explicación

Los providers conectan Airflow con sistemas externos usando operators, sensors y hooks específicos.

## Ejemplo [1] · Inspeccionar integraciones instaladas

```bash
airflow providers list
```

Consulta la documentación de la versión instalada antes de importar clases.

### Resultado

Lista providers y sus versiones.

## Para recordar

Airflow coordina el servicio: el procesamiento puede ocurrir fuera del worker.

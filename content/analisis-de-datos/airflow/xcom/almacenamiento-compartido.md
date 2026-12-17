---
titulo: Almacenamiento compartido
orden: 40
busqueda:
  - Almacenamiento compartido
  - XCom y almacenamiento de resultados
  - Pasar la ruta de un reporte local
plantilla: curso
---

## Explicación

Para resultados grandes, almacena datos fuera de XCom y pasa solo URI, clave o conteo.

## Ejemplo [1] · Pasar la ruta de un reporte local

```python
@task
def generar():
    p = Path("/tmp/alldoc_airflow/reporte.txt")
    p.write_text("ventas=3000")
    return str(p)
@task
def leer(ruta):
    print(Path(ruta).read_text())
leer(generar())
```

En producción usa una clave por run en object storage y no una ruta fija compartida.

### Resultado

Imprime ventas=3000 en el laboratorio local.

## Para recordar

Una ruta local solo funciona si el consumidor puede acceder al mismo archivo.

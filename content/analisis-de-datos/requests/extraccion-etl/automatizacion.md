---
titulo: Automatización y tareas periódicas
orden: 80
busqueda:
  - scheduler
  - extracción periódica
  - jobs
plantilla: curso
---

## Explicación

Requests puede integrarse en scripts programados mediante cron, Task Scheduler u otro orquestador. No incluye un planificador.

## Ejemplo [1] · Encapsular una extracción reutilizable

```python probar
def extract_orders():
    r = requests.get(BASE + "/orders", params={"limit": 10}, timeout=5)
    r.raise_for_status()
    return r.json()["data"]
print(len(extract_orders()))
```

Registra fallos, evita ejecuciones solapadas y define un presupuesto de reintentos.

### Resultado

4; solo se ejecuta una vez, no se programa ninguna tarea.

## Para recordar

Registra fallos, evita ejecuciones solapadas y define un presupuesto de reintentos.

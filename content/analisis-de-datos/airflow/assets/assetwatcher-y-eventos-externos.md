---
titulo: AssetWatcher y eventos externos
orden: 50
busqueda:
  - AssetWatcher y eventos externos
  - Assets y dependencias entre DAGs
  - Disparar un consumidor por mensaje
plantilla: curso
---

## Explicación

Un watcher conecta un asset con un trigger compatible con eventos externos, por ejemplo una cola de mensajes.

## Ejemplo [1] · Disparar un consumidor por mensaje

1. Configura una cola y un provider con trigger de eventos compatible.
2. Declara un Asset con watchers=[AssetWatcher(...)] según el provider.
3. Usa el asset como schedule del consumidor y publica un mensaje.

Requiere triggerer y servicio externo; los argumentos dependen del provider.

### Resultado

Se crea un evento y puede programarse el consumidor si está activo.

## Para recordar

Usa triggers de eventos adecuados, no comprobaciones de un estado que permanezca verdadero indefinidamente.

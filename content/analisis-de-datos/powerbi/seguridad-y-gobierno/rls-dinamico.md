---
titulo: RLS dinámico
orden: 30
busqueda:
  - dynamic RLS
  - USERPRINCIPALNAME
  - access table
plantilla: curso
---

## Explicación

Usa la identidad del usuario y una tabla de permisos para decidir qué filas puede ver.

## Ejemplo [1] · Filtrar por usuario

1. En copia con Accesos desconectada crea rol con filtro en Clientes: `Clientes[Pais] IN SELECTCOLUMNS(FILTER(Accesos, Accesos[UPN] = USERPRINCIPALNAME()), "Pais", Accesos[Pais])`.
2. En Ver como, selecciona rol y Otro usuario ana@example.com.

### Resultado

Ventas 820; con un usuario no mapeado, ninguna venta.

## Para recordar

No codifiques un rol por usuario si puedes mapear identidades.

## Nota

Protege también la tabla Accesos (por ejemplo, RLS sobre su UPN); en Service asigna usuarios/grupos al rol y prueba con Viewer. RLS no restringe roles de workspace con permiso de edición, como Admin/Member/Contributor.

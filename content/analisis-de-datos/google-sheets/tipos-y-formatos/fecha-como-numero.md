---
monta: hoja-de-calculo/fecha
orden: 35
referencia: https://developers.google.com/workspace/sheets/api/guides/formats?hl=es-419
busqueda: [fecha, número de serie, días entre fechas, fecha como número]
anticipa: [configuracion-regional]
---

## Definición precisa

Google Sheets guarda cada fecha como un número de serie: la cantidad de días que pasaron desde el 30 de diciembre de 1899. Así puede restar fechas y ordenarlas. El formato de fecha muestra ese número como día, mes y año.

## Ejemplo [1] · Ver el número de una fecha

1. En Papelería, agrega una hoja y llámala Pedidos. En A1 escribe pedido y en B1, fecha.
2. En la fila 2 escribe 101 y `2026-01-05`; en la fila 3, 102 y `2026-01-10`. Son el 5 y el 10 de enero: primero el año, después el mes y al final el día. Google Sheets las reconoce como fechas.
3. Haz clic en B2, abre el menú Formato, pasa el mouse por Número (Number) y, en la lista que aparece, elige otra vez Número:

```interfaz
app: google-sheets-menu
resaltar: lista
valores:
  menu: [Archivo, Editar, Ver, Insertar, Formato, Datos, …]
  opcion: [Número ▸]
  lista: [Automático, …, Número, Porcentaje, …, Moneda, …, Fecha, Hora, …]
elegir:
  menu: Formato
  lista: Número
descripcion: El menú Formato de Google Sheets está abierto en la opción Número. En su lista está elegida la opción que también se llama Número. Más abajo está Fecha.
```

### Resultado

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Papelería
  pestanas: […, Pedidos]
hoja:
  datos:
    - ['pedido', 'fecha']
    - [101, '46,027.00']
    - [102, '2026-01-10']
  pestana: Pedidos
  mostrar: A1:B3
  seleccionar: B2
descripcion: La hoja Pedidos con B2 seleccionada. Con el formato Número, la fecha del pedido 101 se ve como 46,027.00. B3 sigue mostrando 2026-01-10.
```

B2 se ve 46,027.00, es decir, 46027: la coma separa los miles y los dos ceros son decimales. Es el número de serie del 5 de enero de 2026.

Para volver a verla como fecha, elige Formato > Número > Fecha (Date). Verás 1/5/2026 o 5/1/2026, según el país que siga tu archivo. Se explica en «Configuración regional».

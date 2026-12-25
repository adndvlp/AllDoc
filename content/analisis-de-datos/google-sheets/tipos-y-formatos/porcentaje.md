---
monta: hoja-de-calculo/porcentaje
orden: 6
referencia: https://support.google.com/docs/answer/3094284?hl=es-419
busqueda: [porcentaje, por ciento, proporción, formato Porcentaje]
---

## Definición precisa

En Google Sheets, el formato **Porcentaje** (Percent) muestra el valor de una celda como una parte de 100, con el símbolo %. El valor 1 se ve como 100%. Es un formato de número, así que el valor guardado no cambia.

## Ejemplo [1] · Mostrar una proporción

En la papelería, 1 de cada 4 clientes paga con tarjeta: 1 ÷ 4 = 0.25.

1. En Papelería, agrega una hoja con el signo más y llámala Resumen.
2. En A1 escribe con tarjeta. En B1 escribe 0.25 y pulsa Entrar. Si en tu archivo los decimales llevan coma, escribe 0,25.
3. Vuelve a hacer clic en B1. Abre el menú Formato (Format), pasa el mouse por Número (Number) y elige Porcentaje (Percent):

```interfaz
app: google-sheets-menu
resaltar: lista
valores:
  menu: [Archivo, Editar, Ver, Insertar, Formato, Datos, …]
  opcion: [Número ▸]
  lista: [Automático, …, Número, Porcentaje, …, Moneda, …, Fecha, Hora, …]
elegir:
  menu: Formato
  lista: Porcentaje
descripcion: El menú Formato de Google Sheets está abierto en la opción Número. En su lista está elegida Porcentaje.
```

### Resultado

```interfaz
app: google-sheets
resaltar: cuadricula
valores:
  nombre-del-archivo: Papelería
  pestanas: […, Resumen]
hoja:
  datos:
    - ['con tarjeta', '25.00%']
    - ['', '']
  pestana: Resumen
  mostrar: A1:B2
  seleccionar: B1
descripcion: La hoja Resumen de Papelería. A1 dice con tarjeta. B1, en la que escribiste 0.25 y pulsaste Entrar, se ve ahora como 25.00%.
```

B1 se ve 25.00%, con dos decimales que Google Sheets agrega. Es lo mismo que 25%.

También puedes escribir 25%, con el símbolo, en una celda vacía: Google Sheets guarda 0.25 y le pone el formato por ti.

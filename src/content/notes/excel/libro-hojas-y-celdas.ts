// Generado por npm run content:generate. Edita las fuentes Markdown.
export const notes = [
  {
    "id": "analisis-de-datos/excel/libro-hojas-y-celdas/definicion",
    "remember": "La dirección combina columna y fila.",
    "examples": [
      {
        "id": "excel/libro-hojas-y-celdas/definicion/1",
        "title": "Localizar un pedido",
        "language": "text",
        "code": "",
        "hint": "En Sales, escribe A2 en el cuadro de nombres y pulsa Enter. Practica este ejemplo en Excel con las funciones indicadas en la ficha.",
        "textOutput": "Se selecciona la celda que contiene 101.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/excel/libro-hojas-y-celdas/rangos-y-seleccion",
    "remember": "Los dos extremos de un rango están incluidos.",
    "examples": [
      {
        "id": "excel/libro-hojas-y-celdas/rangos-y-seleccion/1",
        "title": "Seleccionar importes",
        "language": "text",
        "code": "",
        "hint": "Abre la pestaña Sales. Busca la columna I. La primera fila dice «amount» (importe) y debajo están los valores. Haz clic en el cuadro de nombres, a la izquierda de la barra de fórmulas. Escribe I2:I9 y pulsa Enter.",
        "textOutput": "Se seleccionan 8 importes.",
        "resultLabel": "Ver resultado esperado",
        "external": true,
        "blocks": [
          {
            "tipo": "hoja",
            "datos": {
              "columns": [
                "H",
                "I"
              ],
              "rows": [
                {
                  "number": 1,
                  "cells": [
                    {
                      "ref": "H1",
                      "value": "channel",
                      "selected": false
                    },
                    {
                      "ref": "I1",
                      "value": "amount",
                      "selected": false
                    }
                  ]
                },
                {
                  "number": 2,
                  "cells": [
                    {
                      "ref": "H2",
                      "value": "Online",
                      "selected": false
                    },
                    {
                      "ref": "I2",
                      "value": "200",
                      "selected": true
                    }
                  ]
                },
                {
                  "number": 3,
                  "cells": [
                    {
                      "ref": "H3",
                      "value": "Store",
                      "selected": false
                    },
                    {
                      "ref": "I3",
                      "value": "300",
                      "selected": true
                    }
                  ]
                },
                {
                  "number": 4,
                  "cells": [
                    {
                      "ref": "H4",
                      "value": "Online",
                      "selected": false
                    },
                    {
                      "ref": "I4",
                      "value": "600",
                      "selected": true
                    }
                  ]
                },
                {
                  "number": 5,
                  "cells": [
                    {
                      "ref": "H5",
                      "value": "Online",
                      "selected": false
                    },
                    {
                      "ref": "I5",
                      "value": "300",
                      "selected": true
                    }
                  ]
                },
                {
                  "number": 6,
                  "cells": [
                    {
                      "ref": "H6",
                      "value": "Store",
                      "selected": false
                    },
                    {
                      "ref": "I6",
                      "value": "100",
                      "selected": true
                    }
                  ]
                },
                {
                  "number": 7,
                  "cells": [
                    {
                      "ref": "H7",
                      "value": "Online",
                      "selected": false
                    },
                    {
                      "ref": "I7",
                      "value": "200",
                      "selected": true
                    }
                  ]
                },
                {
                  "number": 8,
                  "cells": [
                    {
                      "ref": "H8",
                      "value": "Store",
                      "selected": false
                    },
                    {
                      "ref": "I8",
                      "value": "300",
                      "selected": true
                    }
                  ]
                },
                {
                  "number": 9,
                  "cells": [
                    {
                      "ref": "H9",
                      "value": "Online",
                      "selected": false
                    },
                    {
                      "ref": "I9",
                      "value": "100",
                      "selected": true
                    }
                  ]
                }
              ],
              "selection": "I2:I9",
              "sheet": "Sales",
              "description": "Cuenta desde la fila 2 hasta la 9, incluidas ambas. Son ocho importes. El encabezado de la fila 1 queda fuera.",
              "count": 8
            }
          }
        ]
      }
    ]
  },
  {
    "id": "analisis-de-datos/excel/libro-hojas-y-celdas/tipos-de-datos-y-formatos",
    "remember": "Cambiar el formato no convierte necesariamente el tipo.",
    "examples": [
      {
        "id": "excel/libro-hojas-y-celdas/tipos-de-datos-y-formatos/1",
        "title": "Mostrar moneda",
        "language": "text",
        "code": "",
        "hint": "Selecciona Sales!I2 y aplica formato Moneda con dos decimales. Practica este ejemplo en Excel con las funciones indicadas en la ficha.",
        "textOutput": "200 aparece con símbolo monetario y dos decimales; el valor sigue siendo 200.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/excel/libro-hojas-y-celdas/fechas-y-porcentajes",
    "remember": "0.25 con formato de porcentaje se muestra como 25%.",
    "examples": [
      {
        "id": "excel/libro-hojas-y-celdas/fechas-y-porcentajes/1",
        "title": "Mostrar una proporción",
        "language": "text",
        "code": "",
        "hint": "Escribe 0.25 en Scratch!A1 y aplica formato Porcentaje. Practica este ejemplo en Excel con las funciones indicadas en la ficha.",
        "textOutput": "25%.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/excel/libro-hojas-y-celdas/navegacion-y-paneles",
    "remember": "Inmovilizar no modifica los datos.",
    "examples": [
      {
        "id": "excel/libro-hojas-y-celdas/navegacion-y-paneles/1",
        "title": "Fijar encabezados",
        "language": "text",
        "code": "",
        "hint": "En Sales, Vista > Inmovilizar paneles > Inmovilizar fila superior; desplázate hacia abajo. Practica este ejemplo en Excel con las funciones indicadas en la ficha.",
        "textOutput": "La fila de títulos permanece visible.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  },
  {
    "id": "analisis-de-datos/excel/libro-hojas-y-celdas/gestion-de-hojas",
    "remember": "Copia una hoja antes de realizar cambios destructivos.",
    "examples": [
      {
        "id": "excel/libro-hojas-y-celdas/gestion-de-hojas/1",
        "title": "Crear copia de trabajo",
        "language": "text",
        "code": "",
        "hint": "Desde la pestaña Sales, usa Mover o copiar y marca Crear una copia; nómbrala SalesCopy. Practica este ejemplo en Excel con las funciones indicadas en la ficha.",
        "textOutput": "La copia conserva los 8 pedidos.",
        "resultLabel": "Ver resultado esperado",
        "external": true
      }
    ]
  }
];

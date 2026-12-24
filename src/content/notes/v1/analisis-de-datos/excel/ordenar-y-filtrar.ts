// Generado por npm run content:generate. Edita las fuentes Markdown.
import type {Note} from '../../../../authoring/contracts.ts';
export const notes: Record<string, Note> = {
  "analisis-de-datos/excel/ordenar-y-filtrar/definicion": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Abres otra vez el menú de status, dejas marcada solo pending y pulsas Aceptar. ¿Cuántos pedidos se ven y cuántos tiene tSales?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "definicion": [
      {
        "datos": [
          {
            "children": [
              {
                "type": "text",
                "value": "Ordenar"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (Sort) cambia la posición de las filas según los valores de una o varias columnas. "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "Filtrar"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (Filter) oculta por un tiempo las filas que no cumplen lo que pides. Según la ayuda de Excel, al borrar el filtro vuelven a verse todos los datos."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "En una tabla de Excel, el botón ▾ de cada encabezado abre un menú con las dos acciones."
          }
        ],
        "tipo": "texto"
      }
    ],
    "ejemplos": [
      {
        "contenido": [
          {
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En Sales, pulsa el botón ▾ de G1, el encabezado de los estados (status). Se abre su menú: arriba ordena y, más abajo, filtra."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "La lista del menú tiene una casilla de marcar por cada estado: con ☑ se ve y con ☐ se oculta. Haz clic en las de cancelled y pending para desmarcarlas, y deja marcada completed. La primera, Seleccionar todo (Select All), pasa de ☑ a ■, porque ya no están todas marcadas."
                      }
                    ],
                    "tipo": "texto"
                  }
                ]
              ],
              "start": 1
            },
            "tipo": "lista"
          },
          {
            "datos": {
              "app": {
                "acento": "#107c41",
                "columnas": "minmax(0, 1fr)",
                "id": "excel-filtro",
                "nombre": "Excel · menú de filtro",
                "plantilla": "\"orden\" \"borrar\" \"condiciones\" \"submenu\" \"lista\" \"botones\""
              },
              "descripcion": "El menú del encabezado status. Arriba están Ordenar de A a Z y Ordenar de Z a A; en el centro, Filtros de texto. En la lista de valores, resaltada, solo completed está marcada. Abajo, el botón Aceptar está elegido.",
              "hoja": null,
              "zonas": [
                {
                  "activa": null,
                  "area": "orden",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba del menú",
                  "elegido": null,
                  "en": "Sort",
                  "es": "Ordenar",
                  "id": "orden",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Ordenar de A a Z",
                    "Ordenar de Z a A"
                  ]
                },
                {
                  "activa": null,
                  "area": "borrar",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de las opciones de orden",
                  "elegido": null,
                  "en": "Clear Filter",
                  "es": "Borrar filtro",
                  "id": "borrar",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "condiciones",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en el centro del menú",
                  "elegido": null,
                  "en": "Column filters",
                  "es": "Filtros de la columna",
                  "id": "condiciones",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Filtros de texto ▸"
                },
                {
                  "activa": null,
                  "area": "submenu",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la derecha del menú, al elegir los filtros de la columna",
                  "elegido": null,
                  "en": "Conditions",
                  "es": "Condiciones",
                  "id": "submenu",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo, con una casilla por valor",
                  "elegido": null,
                  "en": "List of values",
                  "es": "Lista de valores",
                  "id": "valores",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "■ (Seleccionar todo)",
                    "☐ cancelled",
                    "☑ completed",
                    "☐ pending"
                  ]
                },
                {
                  "activa": null,
                  "area": "botones",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "abajo del menú",
                  "elegido": "Aceptar",
                  "en": "Buttons",
                  "es": "Botones",
                  "id": "botones",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Aceptar",
                    "Cancelar"
                  ]
                }
              ]
            },
            "tipo": "interfaz"
          },
          {
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Pulsa Aceptar (OK)."
                      }
                    ],
                    "tipo": "texto"
                  }
                ]
              ],
              "start": 3
            },
            "tipo": "lista"
          }
        ],
        "id": "analisis-de-datos/excel/ordenar-y-filtrar/definicion/1",
        "resultado": [
          {
            "datos": {
              "app": {
                "acento": "#107c41",
                "columnas": "minmax(4.5rem, max-content) minmax(0, 1fr)",
                "id": "excel",
                "nombre": "Excel",
                "plantilla": "\"titulo titulo\" \"cinta cinta\" \"nombre formula\" \"cuadricula cuadricula\" \"pestanas pestanas\" \"estado estado\""
              },
              "descripcion": "Excel en la hoja Sales con el filtro puesto. Se ven las columnas G a I de seis pedidos, todos completed. La numeración salta de la fila 3 a la 5 y de la 7 a la 9. El botón de status muestra un embudo.",
              "hoja": {
                "columns": [
                  "G",
                  "H",
                  "I"
                ],
                "filtro": [
                  "G1"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "ocultas": [
                  4,
                  8
                ],
                "pestana": "Sales",
                "propuesta": null,
                "relleno": null,
                "rows": [
                  {
                    "cells": [
                      {
                        "filtrada": true,
                        "lista": false,
                        "propuesta": false,
                        "ref": "G1",
                        "selected": true,
                        "tabla": "encabezado",
                        "value": "status"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "H1",
                        "selected": false,
                        "tabla": "encabezado",
                        "value": "channel"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "I1",
                        "selected": false,
                        "tabla": "encabezado",
                        "value": "amount"
                      }
                    ],
                    "fija": false,
                    "number": 1
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "G2",
                        "selected": false,
                        "tabla": "banda",
                        "value": "completed"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "H2",
                        "selected": false,
                        "tabla": "banda",
                        "value": "Online"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "I2",
                        "selected": false,
                        "tabla": "banda",
                        "value": "$200.00"
                      }
                    ],
                    "fija": false,
                    "number": 2
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "G3",
                        "selected": false,
                        "tabla": "fila",
                        "value": "completed"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "H3",
                        "selected": false,
                        "tabla": "fila",
                        "value": "Store"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "I3",
                        "selected": false,
                        "tabla": "fila",
                        "value": "300"
                      }
                    ],
                    "fija": false,
                    "number": 3
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "G5",
                        "selected": false,
                        "tabla": "banda",
                        "value": "completed"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "H5",
                        "selected": false,
                        "tabla": "banda",
                        "value": "Online"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "I5",
                        "selected": false,
                        "tabla": "banda",
                        "value": "300"
                      }
                    ],
                    "fija": false,
                    "number": 5
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "G6",
                        "selected": false,
                        "tabla": "fila",
                        "value": "completed"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "H6",
                        "selected": false,
                        "tabla": "fila",
                        "value": "Store"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "I6",
                        "selected": false,
                        "tabla": "fila",
                        "value": "100"
                      }
                    ],
                    "fija": false,
                    "number": 6
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "G7",
                        "selected": false,
                        "tabla": "banda",
                        "value": "completed"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "H7",
                        "selected": false,
                        "tabla": "banda",
                        "value": "Online"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "I7",
                        "selected": false,
                        "tabla": "banda",
                        "value": "200"
                      }
                    ],
                    "fija": false,
                    "number": 7
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "G9",
                        "selected": false,
                        "tabla": "fila",
                        "value": "completed"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "H9",
                        "selected": false,
                        "tabla": "fila",
                        "value": "Online"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "I9",
                        "selected": false,
                        "tabla": "fila",
                        "value": "100"
                      }
                    ],
                    "fija": false,
                    "number": 9
                  }
                ],
                "selection": "G1",
                "tabla": "A1:I9"
              },
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba del todo",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "ventas.xlsx - Excel"
                },
                {
                  "activa": null,
                  "area": "cinta",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la barra de título",
                  "elegido": null,
                  "en": "Ribbon",
                  "es": "Cinta de opciones",
                  "id": "cinta",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Archivo",
                    "Inicio",
                    "Insertar",
                    "Fórmulas",
                    "Datos"
                  ]
                },
                {
                  "activa": null,
                  "area": "nombre",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la izquierda de la barra de fórmulas",
                  "elegido": null,
                  "en": "Name Box",
                  "es": "Cuadro de nombres",
                  "id": "cuadro-de-nombres",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "G1"
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la derecha del cuadro de nombres, encima de la cuadrícula",
                  "elegido": null,
                  "en": "Formula Bar",
                  "es": "Barra de fórmulas",
                  "id": "barra-de-formulas",
                  "prefijo": "fx",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "status"
                },
                {
                  "activa": null,
                  "area": "cuadricula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": true,
                  "diagrama": false,
                  "donde": "en el centro",
                  "elegido": null,
                  "en": "Grid",
                  "es": "Cuadrícula",
                  "id": "cuadricula",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": "Sales",
                  "area": "pestanas",
                  "boton": {
                    "en": "New Sheet",
                    "es": "Nueva hoja",
                    "texto": "+"
                  },
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la cuadrícula, a la izquierda",
                  "elegido": null,
                  "en": "Sheet Tabs",
                  "es": "Pestañas de hoja",
                  "id": "pestanas",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Sales",
                    "SalesCopy",
                    "Customers",
                    "Products",
                    "Targets",
                    "Leads",
                    "Scratch",
                    "Jan",
                    "Feb"
                  ]
                },
                {
                  "activa": null,
                  "area": "estado",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "abajo del todo",
                  "elegido": null,
                  "en": "Status Bar",
                  "es": "Barra de estado",
                  "id": "barra-de-estado",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Listo"
                }
              ]
            },
            "tipo": "interfaz"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Quedan seis pedidos a la vista. Faltan las filas 4 y 8: son el pedido 103, cancelado, y el 107, pendiente. Siguen en la hoja, pero ocultos. El botón de status muestra ahora un embudo: su columna tiene un filtro."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "El importe de la fila 2 se ve como $200.00 por su formato de moneda. Vale 200."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "children": [
                  {
                    "type": "text",
                    "value": "Quita ahora el filtro."
                  }
                ],
                "type": "strong"
              },
              {
                "type": "text",
                "value": " Pulsa el embudo de G1 y, debajo de las opciones de ordenar, elige Borrar filtro de \"status\" (Clear Filter From \"status\"). Vuelven a verse los ocho pedidos."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Filtrar pedidos completados"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En Products, la tabla tProducts tiene tres productos: Mouse, Monitor y Cable. ¿Qué haces para ver solo los de electrónica (Electronics) y qué número de fila deja de verse?"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "app": {
            "acento": "#107c41",
            "columnas": "minmax(4.5rem, max-content) minmax(0, 1fr)",
            "id": "excel",
            "nombre": "Excel",
            "plantilla": "\"titulo titulo\" \"cinta cinta\" \"nombre formula\" \"cuadricula cuadricula\" \"pestanas pestanas\" \"estado estado\""
          },
          "descripcion": "Excel en la hoja Products. Se ven las columnas product_name y category, con su botón ▾. Mouse, en la fila 2, y Monitor, en la 3, son de Electronics. Cable, en la fila 4, es de Accessories.",
          "hoja": {
            "columns": [
              "B",
              "C"
            ],
            "inmovilizadas": 0,
            "lista": null,
            "pestana": "Products",
            "propuesta": null,
            "relleno": null,
            "rows": [
              {
                "cells": [
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B1",
                    "selected": false,
                    "tabla": "encabezado",
                    "value": "product_name"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C1",
                    "selected": true,
                    "tabla": "encabezado",
                    "value": "category"
                  }
                ],
                "fija": false,
                "number": 1
              },
              {
                "cells": [
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B2",
                    "selected": false,
                    "tabla": "banda",
                    "value": "Mouse"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C2",
                    "selected": false,
                    "tabla": "banda",
                    "value": "Electronics"
                  }
                ],
                "fija": false,
                "number": 2
              },
              {
                "cells": [
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B3",
                    "selected": false,
                    "tabla": "fila",
                    "value": "Monitor"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C3",
                    "selected": false,
                    "tabla": "fila",
                    "value": "Electronics"
                  }
                ],
                "fija": false,
                "number": 3
              },
              {
                "cells": [
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "B4",
                    "selected": false,
                    "tabla": "banda",
                    "value": "Cable"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "C4",
                    "selected": false,
                    "tabla": "banda",
                    "value": "Accessories"
                  }
                ],
                "fija": false,
                "number": 4
              }
            ],
            "selection": "C1",
            "tabla": "A1:D4"
          },
          "zonas": [
            {
              "activa": null,
              "area": "titulo",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "arriba del todo",
              "elegido": null,
              "en": "Title Bar",
              "es": "Barra de título",
              "id": "barra-de-titulo",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": "ventas.xlsx - Excel"
            },
            {
              "activa": null,
              "area": "cinta",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo de la barra de título",
              "elegido": null,
              "en": "Ribbon",
              "es": "Cinta de opciones",
              "id": "cinta",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": [
                "Archivo",
                "Inicio",
                "Insertar",
                "Fórmulas",
                "Datos"
              ]
            },
            {
              "activa": null,
              "area": "nombre",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "a la izquierda de la barra de fórmulas",
              "elegido": null,
              "en": "Name Box",
              "es": "Cuadro de nombres",
              "id": "cuadro-de-nombres",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": "C1"
            },
            {
              "activa": null,
              "area": "formula",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "a la derecha del cuadro de nombres, encima de la cuadrícula",
              "elegido": null,
              "en": "Formula Bar",
              "es": "Barra de fórmulas",
              "id": "barra-de-formulas",
              "prefijo": "fx",
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": "category"
            },
            {
              "activa": null,
              "area": "cuadricula",
              "boton": null,
              "columna": false,
              "cuadricula": true,
              "diagrama": false,
              "donde": "en el centro",
              "elegido": null,
              "en": "Grid",
              "es": "Cuadrícula",
              "id": "cuadricula",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": true,
              "sinTipos": false,
              "valor": null
            },
            {
              "activa": "Products",
              "area": "pestanas",
              "boton": {
                "en": "New Sheet",
                "es": "Nueva hoja",
                "texto": "+"
              },
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo de la cuadrícula, a la izquierda",
              "elegido": null,
              "en": "Sheet Tabs",
              "es": "Pestañas de hoja",
              "id": "pestanas",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": [
                "Sales",
                "SalesCopy",
                "Customers",
                "Products",
                "Targets",
                "Leads",
                "Scratch",
                "Jan",
                "Feb"
              ]
            },
            {
              "activa": null,
              "area": "estado",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "abajo del todo",
              "elegido": null,
              "en": "Status Bar",
              "es": "Barra de estado",
              "id": "barra-de-estado",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": "Listo"
            }
          ]
        },
        "tipo": "interfaz"
      }
    ],
    "ensena": "ordenar-y-filtrar",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Dar por perdidos los pedidos que no se ven y volver a escribirlos. Quedarían repetidos. Antes, mira los números de fila: si saltan y algún encabezado tiene un embudo, borra ese filtro y las filas reaparecen."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/ordenar-y-filtrar/definicion",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Imagina un montón de tarjetas, una por pedido. Ordenar es cambiarlas de sitio: siguen todas, en otro orden. Filtrar es apartar un momento las que no te interesan: las demás se quedan como estaban."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Tres pedidos, 101 de 200, 102 de 300 y 103 de 600. Ordenados con el mayor primero siguen siendo tres, 103, 102 y 101. Filtrados de 300 en adelante quedan dos a la vista, 102 y 103, en su orden de siempre.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "order_id",
                  "resaltada": false
                },
                {
                  "nombre": "amount",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "101"
                  },
                  {
                    "resaltada": false,
                    "valor": "200"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "102"
                  },
                  {
                    "resaltada": false,
                    "valor": "300"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "103"
                  },
                  {
                    "resaltada": false,
                    "valor": "600"
                  }
                ]
              ],
              "nombre": "tres pedidos"
            },
            {
              "columnas": [
                {
                  "nombre": "order_id",
                  "resaltada": false
                },
                {
                  "nombre": "amount",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "103"
                  },
                  {
                    "resaltada": false,
                    "valor": "600"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "102"
                  },
                  {
                    "resaltada": false,
                    "valor": "300"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "101"
                  },
                  {
                    "resaltada": false,
                    "valor": "200"
                  }
                ]
              ],
              "nombre": "ordenados, el mayor primero"
            },
            {
              "columnas": [
                {
                  "nombre": "order_id",
                  "resaltada": false
                },
                {
                  "nombre": "amount",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "102"
                  },
                  {
                    "resaltada": false,
                    "valor": "300"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "103"
                  },
                  {
                    "resaltada": false,
                    "valor": "600"
                  }
                ]
              ],
              "nombre": "filtrados, de 300 en adelante"
            }
          ]
        },
        "tipo": "datos"
      }
    ],
    "nota": [
      {
        "datos": [
          {
            "type": "text",
            "value": "El menú cambia un poco de aspecto según la versión de Excel. Busca los mismos nombres."
          }
        ],
        "tipo": "texto"
      }
    ],
    "objetivo": [
      {
        "datos": [
          {
            "type": "text",
            "value": "A distinguir ordenar de filtrar y a dejar a la vista solo los pedidos completados."
          }
        ],
        "tipo": "texto"
      }
    ],
    "proposito": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Sales mezcla pedidos completados (completed), cancelados (cancelled) y pendientes (pending). Para revisar solo los completados no hace falta borrar los demás ni copiar filas a otra hoja."
          }
        ],
        "tipo": "texto"
      }
    ],
    "recordar": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Ordenar mueve; filtrar esconde."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Un filtro se quita y todo reaparece; un orden nuevo se queda hasta que lo cambies."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/office/filtrar-datos-en-un-rango-o-tabla-01832226-31b5-4568-8806-38c37dcc180e",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Se ve uno, el 107. La tabla sigue teniendo ocho: el filtro oculta los otros siete, no los borra."
          }
        ],
        "tipo": "texto"
      }
    ],
    "solucion": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Pulsa el botón ▾ de category, desmarca Accessories y pulsa Aceptar. Deja de verse la fila 4, la de Cable, el único de otra categoría. Al borrar el filtro, vuelve."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "Borrar filtro",
      "embudo"
    ],
    "titulo": "Ordenar y filtrar"
  },
  "analisis-de-datos/excel/ordenar-y-filtrar/filtros-por-valor-y-condicion": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Sin otros filtros, eliges en amount Filtros de número y Entre (Between), y completas el cuadro así:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "app": {
            "acento": "#107c41",
            "columnas": "minmax(0, 1fr)",
            "id": "excel-autofiltro-personalizado",
            "nombre": "Excel · Autofiltro personalizado",
            "plantilla": "\"titulo\" \"columna\" \"primera\" \"union\" \"segunda\" \"botones\""
          },
          "descripcion": "El cuadro Autofiltro personalizado para amount con dos condiciones. La primera dice es mayor o igual a 200; la segunda, es menor o igual a 300. Entre ellas está marcada Y.",
          "hoja": null,
          "zonas": [
            {
              "activa": null,
              "area": "titulo",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "arriba del cuadro",
              "elegido": null,
              "en": "Title Bar",
              "es": "Barra de título",
              "id": "barra-de-titulo",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": "Autofiltro personalizado"
            },
            {
              "activa": null,
              "area": "columna",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo de la barra de título",
              "elegido": null,
              "en": "Column",
              "es": "Columna",
              "id": "columna",
              "prefijo": "Mostrar las filas en las cuales:",
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": "amount"
            },
            {
              "activa": null,
              "area": "primera",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo del nombre de la columna",
              "elegido": null,
              "en": "First condition",
              "es": "Primera condición",
              "id": "primera-condicion",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": true,
              "sinTipos": false,
              "valor": [
                "es mayor o igual a",
                "200"
              ]
            },
            {
              "activa": null,
              "area": "union",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "entre las dos condiciones",
              "elegido": null,
              "en": "And or Or",
              "es": "Y u O",
              "id": "union",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": true,
              "sinTipos": false,
              "valor": [
                "◉ Y",
                "○ O"
              ]
            },
            {
              "activa": null,
              "area": "segunda",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo de Y y O",
              "elegido": null,
              "en": "Second condition",
              "es": "Segunda condición",
              "id": "segunda-condicion",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": true,
              "sinTipos": false,
              "valor": [
                "es menor o igual a",
                "300"
              ]
            },
            {
              "activa": null,
              "area": "botones",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "abajo del cuadro",
              "elegido": null,
              "en": "Buttons",
              "es": "Botones",
              "id": "botones",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": [
                "Aceptar",
                "Cancelar"
              ]
            }
          ]
        },
        "tipo": "interfaz"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Estos son los ocho importes. ¿Cuántos pedidos se ven?"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Los importes de los ocho pedidos. El 101 y el 106 valen 200; el 102, el 104 y el 107, 300; el 103, 600; el 105 y el 108, 100.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "order_id",
                  "resaltada": false
                },
                {
                  "nombre": "amount",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "101"
                  },
                  {
                    "resaltada": false,
                    "valor": "200"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "102"
                  },
                  {
                    "resaltada": false,
                    "valor": "300"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "103"
                  },
                  {
                    "resaltada": false,
                    "valor": "600"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "104"
                  },
                  {
                    "resaltada": false,
                    "valor": "300"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "105"
                  },
                  {
                    "resaltada": false,
                    "valor": "100"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "106"
                  },
                  {
                    "resaltada": false,
                    "valor": "200"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "107"
                  },
                  {
                    "resaltada": false,
                    "valor": "300"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "108"
                  },
                  {
                    "resaltada": false,
                    "valor": "100"
                  }
                ]
              ],
              "nombre": "importes de Sales"
            }
          ]
        },
        "tipo": "datos"
      }
    ],
    "definicion": [
      {
        "datos": [
          {
            "type": "text",
            "value": "El menú de una columna filtra de dos maneras. "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "Por valor"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": ": marcas en la lista lo que quieres ver. "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "Por condición"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": ": pides algo que el valor debe cumplir, como «200 o más». El menú ofrece unas condiciones u otras según el dato de la columna: Filtros de número (Number Filters), Filtros de texto (Text Filters) o Filtros de fecha (Date Filters)."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Un ejemplo de condición por cada menú. En los filtros de número, Mayor que deja ver, por ejemplo, los importes de más de 200. En los de texto, Contiene deja ver los nombres con «Cable». En los de fecha, Este mes deja ver los pedidos del mes actual.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "menú",
                  "resaltada": false
                },
                {
                  "nombre": "condición",
                  "resaltada": false
                },
                {
                  "nombre": "deja ver",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "número"
                  },
                  {
                    "resaltada": false,
                    "valor": "Mayor que"
                  },
                  {
                    "resaltada": false,
                    "valor": "más de 200"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "texto"
                  },
                  {
                    "resaltada": false,
                    "valor": "Contiene"
                  },
                  {
                    "resaltada": false,
                    "valor": "con «Cable»"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "fecha"
                  },
                  {
                    "resaltada": false,
                    "valor": "Este mes"
                  },
                  {
                    "resaltada": false,
                    "valor": "del mes actual"
                  }
                ]
              ],
              "nombre": "una condición de cada menú"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Para una misma columna puedes pedir dos condiciones. Según la ayuda de Excel, Y (And) exige las dos y O (Or) se conforma con una. Si filtras varias columnas, solo se ven las filas que cumplen todos los filtros."
          }
        ],
        "tipo": "texto"
      }
    ],
    "ejemplos": [
      {
        "contenido": [
          {
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En Sales, pulsa el botón ▾ de G1, status. Deja marcada solo completed y pulsa Aceptar. Se ven seis pedidos."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Pulsa el botón ▾ de I1, amount. Elige Filtros de número y, en la lista que se abre, Mayor o igual que (Greater Than Or Equal To)."
                      }
                    ],
                    "tipo": "texto"
                  }
                ]
              ],
              "start": 1
            },
            "tipo": "lista"
          },
          {
            "datos": {
              "app": {
                "acento": "#107c41",
                "columnas": "minmax(0, 1fr)",
                "id": "excel-filtro",
                "nombre": "Excel · menú de filtro",
                "plantilla": "\"orden\" \"borrar\" \"condiciones\" \"submenu\" \"lista\" \"botones\""
              },
              "descripcion": "El menú del encabezado amount. Filtros de número está abierto y muestra su lista de condiciones, resaltada. Mayor o igual que está elegida.",
              "hoja": null,
              "zonas": [
                {
                  "activa": null,
                  "area": "orden",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba del menú",
                  "elegido": null,
                  "en": "Sort",
                  "es": "Ordenar",
                  "id": "orden",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Ordenar de menor a mayor",
                    "Ordenar de mayor a menor"
                  ]
                },
                {
                  "activa": null,
                  "area": "borrar",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de las opciones de orden",
                  "elegido": null,
                  "en": "Clear Filter",
                  "es": "Borrar filtro",
                  "id": "borrar",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "condiciones",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en el centro del menú",
                  "elegido": null,
                  "en": "Column filters",
                  "es": "Filtros de la columna",
                  "id": "condiciones",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "Filtros de número ▸"
                },
                {
                  "activa": null,
                  "area": "submenu",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la derecha del menú, al elegir los filtros de la columna",
                  "elegido": "Mayor o igual que…",
                  "en": "Conditions",
                  "es": "Condiciones",
                  "id": "submenu",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "Es igual a…",
                    "No es igual a…",
                    "Mayor que…",
                    "Mayor o igual que…",
                    "Menor que…",
                    "Menor o igual que…",
                    "Entre…",
                    "…"
                  ]
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo, con una casilla por valor",
                  "elegido": null,
                  "en": "List of values",
                  "es": "Lista de valores",
                  "id": "valores",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "☑ (Seleccionar todo)",
                    "…"
                  ]
                },
                {
                  "activa": null,
                  "area": "botones",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "abajo del menú",
                  "elegido": null,
                  "en": "Buttons",
                  "es": "Botones",
                  "id": "botones",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Aceptar",
                    "Cancelar"
                  ]
                }
              ]
            },
            "tipo": "interfaz"
          },
          {
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Se abre el cuadro Autofiltro personalizado (Custom AutoFilter), con la condición «es mayor o igual a» ya puesta. Escribe 200 a su derecha."
                      }
                    ],
                    "tipo": "texto"
                  }
                ]
              ],
              "start": 3
            },
            "tipo": "lista"
          },
          {
            "datos": {
              "app": {
                "acento": "#107c41",
                "columnas": "minmax(0, 1fr)",
                "id": "excel-autofiltro-personalizado",
                "nombre": "Excel · Autofiltro personalizado",
                "plantilla": "\"titulo\" \"columna\" \"primera\" \"union\" \"segunda\" \"botones\""
              },
              "descripcion": "El cuadro Autofiltro personalizado para la columna amount. La primera condición, resaltada, dice es mayor o igual a 200. Debajo están Y, marcada, y O. El botón Aceptar está elegido.",
              "hoja": null,
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba del cuadro",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Autofiltro personalizado"
                },
                {
                  "activa": null,
                  "area": "columna",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la barra de título",
                  "elegido": null,
                  "en": "Column",
                  "es": "Columna",
                  "id": "columna",
                  "prefijo": "Mostrar las filas en las cuales:",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "amount"
                },
                {
                  "activa": null,
                  "area": "primera",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del nombre de la columna",
                  "elegido": null,
                  "en": "First condition",
                  "es": "Primera condición",
                  "id": "primera-condicion",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "es mayor o igual a",
                    "200"
                  ]
                },
                {
                  "activa": null,
                  "area": "union",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "entre las dos condiciones",
                  "elegido": null,
                  "en": "And or Or",
                  "es": "Y u O",
                  "id": "union",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "◉ Y",
                    "○ O"
                  ]
                },
                {
                  "activa": null,
                  "area": "segunda",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de Y y O",
                  "elegido": null,
                  "en": "Second condition",
                  "es": "Segunda condición",
                  "id": "segunda-condicion",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "botones",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "abajo del cuadro",
                  "elegido": "Aceptar",
                  "en": "Buttons",
                  "es": "Botones",
                  "id": "botones",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Aceptar",
                    "Cancelar"
                  ]
                }
              ]
            },
            "tipo": "interfaz"
          },
          {
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Pulsa Aceptar. La segunda condición se queda vacía, así que da igual cuál esté marcada, Y u O."
                      }
                    ],
                    "tipo": "texto"
                  }
                ]
              ],
              "start": 4
            },
            "tipo": "lista"
          }
        ],
        "id": "analisis-de-datos/excel/ordenar-y-filtrar/filtros-por-valor-y-condicion/1",
        "resultado": [
          {
            "datos": {
              "app": {
                "acento": "#107c41",
                "columnas": "minmax(4.5rem, max-content) minmax(0, 1fr)",
                "id": "excel",
                "nombre": "Excel",
                "plantilla": "\"titulo titulo\" \"cinta cinta\" \"nombre formula\" \"cuadricula cuadricula\" \"pestanas pestanas\" \"estado estado\""
              },
              "descripcion": "Excel en la hoja Sales con dos filtros. Los botones de status y de amount muestran un embudo. Solo se ven las filas 2, 3, 5 y 7, todas completed, con importes de 200, 300, 300 y 200.",
              "hoja": {
                "columns": [
                  "G",
                  "H",
                  "I"
                ],
                "filtro": [
                  "G1",
                  "I1"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "ocultas": [
                  4,
                  6,
                  8,
                  9
                ],
                "pestana": "Sales",
                "propuesta": null,
                "relleno": null,
                "rows": [
                  {
                    "cells": [
                      {
                        "filtrada": true,
                        "lista": false,
                        "propuesta": false,
                        "ref": "G1",
                        "selected": false,
                        "tabla": "encabezado",
                        "value": "status"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "H1",
                        "selected": false,
                        "tabla": "encabezado",
                        "value": "channel"
                      },
                      {
                        "filtrada": true,
                        "lista": false,
                        "propuesta": false,
                        "ref": "I1",
                        "selected": true,
                        "tabla": "encabezado",
                        "value": "amount"
                      }
                    ],
                    "fija": false,
                    "number": 1
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "G2",
                        "selected": false,
                        "tabla": "banda",
                        "value": "completed"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "H2",
                        "selected": false,
                        "tabla": "banda",
                        "value": "Online"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "I2",
                        "selected": false,
                        "tabla": "banda",
                        "value": "$200.00"
                      }
                    ],
                    "fija": false,
                    "number": 2
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "G3",
                        "selected": false,
                        "tabla": "fila",
                        "value": "completed"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "H3",
                        "selected": false,
                        "tabla": "fila",
                        "value": "Store"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "I3",
                        "selected": false,
                        "tabla": "fila",
                        "value": "300"
                      }
                    ],
                    "fija": false,
                    "number": 3
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "G5",
                        "selected": false,
                        "tabla": "banda",
                        "value": "completed"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "H5",
                        "selected": false,
                        "tabla": "banda",
                        "value": "Online"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "I5",
                        "selected": false,
                        "tabla": "banda",
                        "value": "300"
                      }
                    ],
                    "fija": false,
                    "number": 5
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "G7",
                        "selected": false,
                        "tabla": "fila",
                        "value": "completed"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "H7",
                        "selected": false,
                        "tabla": "fila",
                        "value": "Online"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "I7",
                        "selected": false,
                        "tabla": "fila",
                        "value": "200"
                      }
                    ],
                    "fija": false,
                    "number": 7
                  }
                ],
                "selection": "I1",
                "tabla": "A1:I9"
              },
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba del todo",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "ventas.xlsx - Excel"
                },
                {
                  "activa": null,
                  "area": "cinta",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la barra de título",
                  "elegido": null,
                  "en": "Ribbon",
                  "es": "Cinta de opciones",
                  "id": "cinta",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Archivo",
                    "Inicio",
                    "Insertar",
                    "Fórmulas",
                    "Datos"
                  ]
                },
                {
                  "activa": null,
                  "area": "nombre",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la izquierda de la barra de fórmulas",
                  "elegido": null,
                  "en": "Name Box",
                  "es": "Cuadro de nombres",
                  "id": "cuadro-de-nombres",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "I1"
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la derecha del cuadro de nombres, encima de la cuadrícula",
                  "elegido": null,
                  "en": "Formula Bar",
                  "es": "Barra de fórmulas",
                  "id": "barra-de-formulas",
                  "prefijo": "fx",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "amount"
                },
                {
                  "activa": null,
                  "area": "cuadricula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": true,
                  "diagrama": false,
                  "donde": "en el centro",
                  "elegido": null,
                  "en": "Grid",
                  "es": "Cuadrícula",
                  "id": "cuadricula",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": "Sales",
                  "area": "pestanas",
                  "boton": {
                    "en": "New Sheet",
                    "es": "Nueva hoja",
                    "texto": "+"
                  },
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la cuadrícula, a la izquierda",
                  "elegido": null,
                  "en": "Sheet Tabs",
                  "es": "Pestañas de hoja",
                  "id": "pestanas",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Sales",
                    "SalesCopy",
                    "Customers",
                    "Products",
                    "Targets",
                    "Leads",
                    "Scratch",
                    "Jan",
                    "Feb"
                  ]
                },
                {
                  "activa": null,
                  "area": "estado",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "abajo del todo",
                  "elegido": null,
                  "en": "Status Bar",
                  "es": "Barra de estado",
                  "id": "barra-de-estado",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Listo"
                }
              ]
            },
            "tipo": "interfaz"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Se ven las filas 2, 3, 5 y 7: los pedidos 101, 102, 104 y 106. El 103 y el 107 pasan de 200, pero uno está cancelado y el otro, pendiente. El 105 y el 108 están completados, pero valen 100. Cada uno falla en un filtro, y con eso basta para ocultarlo."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "children": [
                  {
                    "type": "text",
                    "value": "Quita ahora los dos filtros."
                  }
                ],
                "type": "strong"
              },
              {
                "type": "text",
                "value": " En la pestaña Datos (Data) de la cinta, pulsa Borrar (Clear). Quita todos los filtros de la tabla de una vez."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Filtrar importes"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En Sales, sin otros filtros, quieres los pedidos hechos en tienda, Store en la columna channel, que valgan menos de 300. ¿Qué filtros pones y qué pedidos se ven?"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Los tres pedidos de Store. El 102 vale 300, el 105 vale 100 y el 107 vale 300.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "order_id",
                  "resaltada": false
                },
                {
                  "nombre": "channel",
                  "resaltada": false
                },
                {
                  "nombre": "amount",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "102"
                  },
                  {
                    "resaltada": false,
                    "valor": "Store"
                  },
                  {
                    "resaltada": false,
                    "valor": "300"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "105"
                  },
                  {
                    "resaltada": false,
                    "valor": "Store"
                  },
                  {
                    "resaltada": false,
                    "valor": "100"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "107"
                  },
                  {
                    "resaltada": false,
                    "valor": "Store"
                  },
                  {
                    "resaltada": false,
                    "valor": "300"
                  }
                ]
              ],
              "nombre": "los pedidos de Store"
            }
          ]
        },
        "tipo": "datos"
      }
    ],
    "ensena": "filtro-por-condicion",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Querer los importes de 100 y los de 300, escribir «es igual a 100» y «es igual a 300», y dejar marcada Y. No se ve ningún pedido, porque un importe no puede valer 100 y 300 a la vez. Marca O: basta con que valga una de las dos cifras."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/ordenar-y-filtrar/filtros-por-valor-y-condicion",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Piensa en dos coladores, uno debajo del otro. Al final solo queda lo que pasa por los dos."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "De los 8 pedidos, 6 pasan el primer filtro, status es completed. De esos 6, 4 pasan también el segundo, amount es 200 o más.",
          "pasos": [
            {
              "entradas": [],
              "nodos": [
                {
                  "rotulo": "8 pedidos"
                }
              ]
            },
            {
              "entradas": [
                {
                  "desde": "8 pedidos",
                  "hasta": "6 pedidos",
                  "rotulo": "status es completed"
                }
              ],
              "nodos": [
                {
                  "rotulo": "6 pedidos"
                }
              ]
            },
            {
              "entradas": [
                {
                  "desde": "6 pedidos",
                  "hasta": "4 pedidos",
                  "rotulo": "amount es 200 o más"
                }
              ],
              "nodos": [
                {
                  "rotulo": "4 pedidos"
                }
              ]
            }
          ],
          "raices": [],
          "relaciones": [
            "8 pedidos → 6 pedidos: status es completed",
            "6 pedidos → 4 pedidos: amount es 200 o más"
          ],
          "tipo": "flujo"
        },
        "tipo": "diagrama"
      }
    ],
    "objetivo": [
      {
        "datos": [
          {
            "type": "text",
            "value": "A filtrar una columna con una condición, como «200 o más», y a combinar los filtros de dos columnas."
          }
        ],
        "tipo": "texto"
      }
    ],
    "proposito": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Buscas los pedidos completados de 200 o más. El estado se elige con una casilla. Pero marcar uno por uno los importes que llegan a 200 sería lento si hubiera cientos."
          }
        ],
        "tipo": "texto"
      }
    ],
    "recordar": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Si puedes señalar los valores, usa casillas; si los describes con una cifra, usa una condición."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Cada filtro que añades en otra columna deja las mismas filas o menos, nunca más."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/quick-start-filter-data-by-using-an-autofilter",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Se ven cinco: 101 y 106, de 200, y 102, 104 y 107, de 300. Las dos condiciones incluyen su propia cifra, 200 y 300."
          }
        ],
        "tipo": "texto"
      }
    ],
    "solucion": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En channel, deja marcada solo Store. En amount, elige Filtros de número y Menor que (Less Than), y escribe 300. Solo se ve el 105. El 102 y el 107 valen justo 300, y Menor que no incluye esa cifra."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "Autofiltro personalizado",
      "Filtros de número"
    ],
    "titulo": "Filtros por valor y condición"
  },
  "analisis-de-datos/excel/ordenar-y-filtrar/orden-ascendente-y-descendente": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Ordenas los clientes de Customers por country, su país, en orden descendente. Con textos, ese botón se llama Ordenar de Z a A (Sort Z to A). ¿Quién queda primero y dónde queda Leo, que no tiene país?"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Los cinco clientes de Customers. Ana, Luis y Eva son de Mexico, Marta es de Spain y Leo tiene vacía la celda de country.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "name",
                  "resaltada": false
                },
                {
                  "nombre": "country",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "Ana"
                  },
                  {
                    "resaltada": false,
                    "valor": "Mexico"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Luis"
                  },
                  {
                    "resaltada": false,
                    "valor": "Mexico"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Marta"
                  },
                  {
                    "resaltada": false,
                    "valor": "Spain"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Leo"
                  },
                  {
                    "resaltada": false,
                    "valor": ""
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Eva"
                  },
                  {
                    "resaltada": false,
                    "valor": "Mexico"
                  }
                ]
              ],
              "nombre": "Customers"
            }
          ]
        },
        "tipo": "datos"
      }
    ],
    "definicion": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "orden ascendente"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (Ascending) los números van de menor a mayor, los textos de la A a la Z y las fechas de la más antigua a la más reciente. El "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "orden descendente"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (Descending) va al revés. Según la ayuda de Excel, las celdas vacías quedan al final en los dos sentidos."
          }
        ],
        "tipo": "texto"
      }
    ],
    "ejemplos": [
      {
        "contenido": [
          {
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Haz clic en la pestaña SalesCopy, la copia de Sales que hiciste en «Mover y copiar hojas». Así no cambias los datos originales."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Haz clic en I2, una sola celda de la columna amount. Los encabezados de esta copia no tienen el botón ▾, así que ordenarás desde la cinta."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En la pestaña Datos (Data) de la cinta, pulsa Ordenar de mayor a menor (Sort Largest to Smallest). Es el botón con una Z encima de una A; su nombre aparece al dejar el ratón encima."
                      }
                    ],
                    "tipo": "texto"
                  }
                ]
              ],
              "start": 1
            },
            "tipo": "lista"
          },
          {
            "datos": {
              "app": {
                "acento": "#107c41",
                "columnas": "minmax(0, 1fr)",
                "id": "excel-menu",
                "nombre": "Excel · botón de la cinta",
                "plantilla": "\"cinta\" \"boton\" \"lista\""
              },
              "descripcion": "La pestaña Datos está elegida en la cinta. Debajo está el botón Ordenar de mayor a menor, resaltado.",
              "hoja": null,
              "zonas": [
                {
                  "activa": null,
                  "area": "cinta",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la barra de título",
                  "elegido": "Datos",
                  "en": "Ribbon",
                  "es": "Cinta de opciones",
                  "id": "cinta",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "Archivo",
                    "Inicio",
                    "Insertar",
                    "Fórmulas",
                    "Datos"
                  ]
                },
                {
                  "activa": null,
                  "area": "boton",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en la cinta, debajo de la pestaña elegida",
                  "elegido": null,
                  "en": "Ribbon button",
                  "es": "Botón de la cinta",
                  "id": "boton",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "Ordenar de mayor a menor"
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del botón, al pulsarlo",
                  "elegido": null,
                  "en": "Drop-down list",
                  "es": "Lista desplegable",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                }
              ]
            },
            "tipo": "interfaz"
          }
        ],
        "id": "analisis-de-datos/excel/ordenar-y-filtrar/orden-ascendente-y-descendente/1",
        "resultado": [
          {
            "datos": {
              "app": {
                "acento": "#107c41",
                "columnas": "minmax(4.5rem, max-content) minmax(0, 1fr)",
                "id": "excel",
                "nombre": "Excel",
                "plantilla": "\"titulo titulo\" \"cinta cinta\" \"nombre formula\" \"cuadricula cuadricula\" \"pestanas pestanas\" \"estado estado\""
              },
              "descripcion": "Excel en la hoja SalesCopy después de ordenar, con las columnas H e I a la vista. En amount, de arriba abajo, hay 600, tres veces 300, dos veces 200 y dos veces 100. I2, seleccionada, guarda ahora 600.",
              "hoja": {
                "columns": [
                  "H",
                  "I"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "SalesCopy",
                "propuesta": null,
                "relleno": null,
                "rows": [
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "H1",
                        "selected": false,
                        "tabla": null,
                        "value": "channel"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "I1",
                        "selected": false,
                        "tabla": null,
                        "value": "amount"
                      }
                    ],
                    "fija": false,
                    "number": 1
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "H2",
                        "selected": false,
                        "tabla": null,
                        "value": "Online"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "I2",
                        "selected": true,
                        "tabla": null,
                        "value": "600"
                      }
                    ],
                    "fija": false,
                    "number": 2
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "H3",
                        "selected": false,
                        "tabla": null,
                        "value": "Store"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "I3",
                        "selected": false,
                        "tabla": null,
                        "value": "300"
                      }
                    ],
                    "fija": false,
                    "number": 3
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "H4",
                        "selected": false,
                        "tabla": null,
                        "value": "Online"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "I4",
                        "selected": false,
                        "tabla": null,
                        "value": "300"
                      }
                    ],
                    "fija": false,
                    "number": 4
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "H5",
                        "selected": false,
                        "tabla": null,
                        "value": "Store"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "I5",
                        "selected": false,
                        "tabla": null,
                        "value": "300"
                      }
                    ],
                    "fija": false,
                    "number": 5
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "H6",
                        "selected": false,
                        "tabla": null,
                        "value": "Online"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "I6",
                        "selected": false,
                        "tabla": null,
                        "value": "$200.00"
                      }
                    ],
                    "fija": false,
                    "number": 6
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "H7",
                        "selected": false,
                        "tabla": null,
                        "value": "Online"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "I7",
                        "selected": false,
                        "tabla": null,
                        "value": "200"
                      }
                    ],
                    "fija": false,
                    "number": 7
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "H8",
                        "selected": false,
                        "tabla": null,
                        "value": "Store"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "I8",
                        "selected": false,
                        "tabla": null,
                        "value": "100"
                      }
                    ],
                    "fija": false,
                    "number": 8
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "H9",
                        "selected": false,
                        "tabla": null,
                        "value": "Online"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "I9",
                        "selected": false,
                        "tabla": null,
                        "value": "100"
                      }
                    ],
                    "fija": false,
                    "number": 9
                  }
                ],
                "selection": "I2",
                "tabla": null
              },
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba del todo",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "ventas.xlsx - Excel"
                },
                {
                  "activa": null,
                  "area": "cinta",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la barra de título",
                  "elegido": null,
                  "en": "Ribbon",
                  "es": "Cinta de opciones",
                  "id": "cinta",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Archivo",
                    "Inicio",
                    "Insertar",
                    "Fórmulas",
                    "Datos"
                  ]
                },
                {
                  "activa": null,
                  "area": "nombre",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la izquierda de la barra de fórmulas",
                  "elegido": null,
                  "en": "Name Box",
                  "es": "Cuadro de nombres",
                  "id": "cuadro-de-nombres",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "I2"
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la derecha del cuadro de nombres, encima de la cuadrícula",
                  "elegido": null,
                  "en": "Formula Bar",
                  "es": "Barra de fórmulas",
                  "id": "barra-de-formulas",
                  "prefijo": "fx",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "600"
                },
                {
                  "activa": null,
                  "area": "cuadricula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": true,
                  "diagrama": false,
                  "donde": "en el centro",
                  "elegido": null,
                  "en": "Grid",
                  "es": "Cuadrícula",
                  "id": "cuadricula",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": "SalesCopy",
                  "area": "pestanas",
                  "boton": {
                    "en": "New Sheet",
                    "es": "Nueva hoja",
                    "texto": "+"
                  },
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la cuadrícula, a la izquierda",
                  "elegido": null,
                  "en": "Sheet Tabs",
                  "es": "Pestañas de hoja",
                  "id": "pestanas",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Sales",
                    "SalesCopy",
                    "Customers",
                    "Products",
                    "Targets",
                    "Leads",
                    "Scratch",
                    "Jan",
                    "Feb"
                  ]
                },
                {
                  "activa": null,
                  "area": "estado",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "abajo del todo",
                  "elegido": null,
                  "en": "Status Bar",
                  "es": "Barra de estado",
                  "id": "barra-de-estado",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Listo"
                }
              ]
            },
            "tipo": "interfaz"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "El importe más alto, 600, queda arriba, y los dos de 100, abajo. Ahora haz clic en A2 y mira las primeras columnas de la hoja:"
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": {
              "app": {
                "acento": "#107c41",
                "columnas": "minmax(4.5rem, max-content) minmax(0, 1fr)",
                "id": "excel",
                "nombre": "Excel",
                "plantilla": "\"titulo titulo\" \"cinta cinta\" \"nombre formula\" \"cuadricula cuadricula\" \"pestanas pestanas\" \"estado estado\""
              },
              "descripcion": "La misma hoja SalesCopy, con las columnas A y B a la vista. Los pedidos quedan en el orden 103, 102, 104, 107, 101, 106, 105 y 108, cada uno con su fecha. A2, seleccionada, guarda 103.",
              "hoja": {
                "columns": [
                  "A",
                  "B"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "SalesCopy",
                "propuesta": null,
                "relleno": null,
                "rows": [
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A1",
                        "selected": false,
                        "tabla": null,
                        "value": "order_id"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
                        "selected": false,
                        "tabla": null,
                        "value": "order_date"
                      }
                    ],
                    "fija": false,
                    "number": 1
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A2",
                        "selected": true,
                        "tabla": null,
                        "value": "103"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2",
                        "selected": false,
                        "tabla": null,
                        "value": "2026-01-20"
                      }
                    ],
                    "fija": false,
                    "number": 2
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A3",
                        "selected": false,
                        "tabla": null,
                        "value": "102"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": null,
                        "value": "2026-01-10"
                      }
                    ],
                    "fija": false,
                    "number": 3
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A4",
                        "selected": false,
                        "tabla": null,
                        "value": "104"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
                        "selected": false,
                        "tabla": null,
                        "value": "2026-02-02"
                      }
                    ],
                    "fija": false,
                    "number": 4
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A5",
                        "selected": false,
                        "tabla": null,
                        "value": "107"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B5",
                        "selected": false,
                        "tabla": null,
                        "value": "2026-02-10"
                      }
                    ],
                    "fija": false,
                    "number": 5
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A6",
                        "selected": false,
                        "tabla": null,
                        "value": "101"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B6",
                        "selected": false,
                        "tabla": null,
                        "value": "2026-01-05"
                      }
                    ],
                    "fija": false,
                    "number": 6
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A7",
                        "selected": false,
                        "tabla": null,
                        "value": "106"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B7",
                        "selected": false,
                        "tabla": null,
                        "value": "2026-02-05"
                      }
                    ],
                    "fija": false,
                    "number": 7
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A8",
                        "selected": false,
                        "tabla": null,
                        "value": "105"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B8",
                        "selected": false,
                        "tabla": null,
                        "value": "2026-02-05"
                      }
                    ],
                    "fija": false,
                    "number": 8
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A9",
                        "selected": false,
                        "tabla": null,
                        "value": "108"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B9",
                        "selected": false,
                        "tabla": null,
                        "value": "2026-02-15"
                      }
                    ],
                    "fija": false,
                    "number": 9
                  }
                ],
                "selection": "A2",
                "tabla": null
              },
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba del todo",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "ventas.xlsx - Excel"
                },
                {
                  "activa": null,
                  "area": "cinta",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la barra de título",
                  "elegido": null,
                  "en": "Ribbon",
                  "es": "Cinta de opciones",
                  "id": "cinta",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Archivo",
                    "Inicio",
                    "Insertar",
                    "Fórmulas",
                    "Datos"
                  ]
                },
                {
                  "activa": null,
                  "area": "nombre",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la izquierda de la barra de fórmulas",
                  "elegido": null,
                  "en": "Name Box",
                  "es": "Cuadro de nombres",
                  "id": "cuadro-de-nombres",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "A2"
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la derecha del cuadro de nombres, encima de la cuadrícula",
                  "elegido": null,
                  "en": "Formula Bar",
                  "es": "Barra de fórmulas",
                  "id": "barra-de-formulas",
                  "prefijo": "fx",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "103"
                },
                {
                  "activa": null,
                  "area": "cuadricula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": true,
                  "diagrama": false,
                  "donde": "en el centro",
                  "elegido": null,
                  "en": "Grid",
                  "es": "Cuadrícula",
                  "id": "cuadricula",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": "SalesCopy",
                  "area": "pestanas",
                  "boton": {
                    "en": "New Sheet",
                    "es": "Nueva hoja",
                    "texto": "+"
                  },
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la cuadrícula, a la izquierda",
                  "elegido": null,
                  "en": "Sheet Tabs",
                  "es": "Pestañas de hoja",
                  "id": "pestanas",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Sales",
                    "SalesCopy",
                    "Customers",
                    "Products",
                    "Targets",
                    "Leads",
                    "Scratch",
                    "Jan",
                    "Feb"
                  ]
                },
                {
                  "activa": null,
                  "area": "estado",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "abajo del todo",
                  "elegido": null,
                  "en": "Status Bar",
                  "es": "Barra de estado",
                  "id": "barra-de-estado",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Listo"
                }
              ]
            },
            "tipo": "interfaz"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "El pedido 103 subió con su fecha, su cliente y el resto de su fila. El 101 bajó a la fila 6 con su importe, que se sigue viendo como $200.00."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "children": [
                  {
                    "type": "text",
                    "value": "Deja SalesCopy como estaba."
                  }
                ],
                "type": "strong"
              },
              {
                "type": "text",
                "value": " Con A2 seleccionada, pulsa Ordenar de menor a mayor (Sort Smallest to Largest), el botón con una A encima de una Z. Los pedidos vuelven a ir del 101 al 108."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Ordenar importes"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En SalesCopy quieres ver primero los pedidos con menos unidades, que están en quantity, la columna E. ¿En qué celda haces clic, qué botón pulsas y qué dos pedidos quedan arriba?"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Las unidades de los ocho pedidos. El 102 y el 107 tienen 1; el 101, el 103, el 105 y el 108 tienen 2; el 104 tiene 3 y el 106 tiene 4.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "order_id",
                  "resaltada": false
                },
                {
                  "nombre": "quantity",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "101"
                  },
                  {
                    "resaltada": false,
                    "valor": "2"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "102"
                  },
                  {
                    "resaltada": false,
                    "valor": "1"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "103"
                  },
                  {
                    "resaltada": false,
                    "valor": "2"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "104"
                  },
                  {
                    "resaltada": false,
                    "valor": "3"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "105"
                  },
                  {
                    "resaltada": false,
                    "valor": "2"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "106"
                  },
                  {
                    "resaltada": false,
                    "valor": "4"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "107"
                  },
                  {
                    "resaltada": false,
                    "valor": "1"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "108"
                  },
                  {
                    "resaltada": false,
                    "valor": "2"
                  }
                ]
              ],
              "nombre": "unidades por pedido"
            }
          ]
        },
        "tipo": "datos"
      }
    ],
    "ensena": "orden-ascendente-y-descendente",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Seleccionar solo los importes, I2:I9, y ordenar. Excel ve que hay datos al lado y pregunta qué hacer:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "app": {
            "acento": "#107c41",
            "columnas": "minmax(0, 1fr)",
            "id": "excel-advertencia-al-ordenar",
            "nombre": "Excel · Advertencia antes de ordenar",
            "plantilla": "\"titulo\" \"accion\" \"botones\""
          },
          "descripcion": "El aviso Advertencia antes de ordenar. De sus dos opciones, resaltadas, está marcada la segunda, Continuar con la selección actual. Abajo están los botones Ordenar y Cancelar.",
          "hoja": null,
          "zonas": [
            {
              "activa": null,
              "area": "titulo",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "arriba del aviso",
              "elegido": null,
              "en": "Title Bar",
              "es": "Barra de título",
              "id": "barra-de-titulo",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": "Advertencia antes de ordenar"
            },
            {
              "activa": null,
              "area": "accion",
              "boton": null,
              "columna": true,
              "cuadricula": false,
              "diagrama": false,
              "donde": "en el centro del aviso",
              "elegido": null,
              "en": "What do you want to do?",
              "es": "¿Qué desea hacer?",
              "id": "accion",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": true,
              "sinTipos": false,
              "valor": [
                "○ Ampliar la selección",
                "◉ Continuar con la selección actual"
              ]
            },
            {
              "activa": null,
              "area": "botones",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "abajo del aviso",
              "elegido": null,
              "en": "Buttons",
              "es": "Botones",
              "id": "botones",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": [
                "Ordenar",
                "Cancelar"
              ]
            }
          ]
        },
        "tipo": "interfaz"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Si marcas esa segunda opción (Continue with the current selection) y ordenas de mayor a menor, solo se mueven los importes. Así quedan las filas 2, 3 y 4 de la hoja:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Las tres primeras filas de datos. Antes, el pedido 101 tenía 200, el 102 tenía 300 y el 103, 600. Después de mover solo amount, el 101 aparece con 600 y el 103 con 300, dos importes que no son suyos.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "order_id",
                  "resaltada": false
                },
                {
                  "nombre": "amount",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "101"
                  },
                  {
                    "resaltada": false,
                    "valor": "200"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "102"
                  },
                  {
                    "resaltada": false,
                    "valor": "300"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "103"
                  },
                  {
                    "resaltada": false,
                    "valor": "600"
                  }
                ]
              ],
              "nombre": "filas 2 a 4 · antes"
            },
            {
              "columnas": [
                {
                  "nombre": "order_id",
                  "resaltada": false
                },
                {
                  "nombre": "amount",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "101"
                  },
                  {
                    "resaltada": true,
                    "valor": "600"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "102"
                  },
                  {
                    "resaltada": false,
                    "valor": "300"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "103"
                  },
                  {
                    "resaltada": true,
                    "valor": "300"
                  }
                ]
              ],
              "nombre": "filas 2 a 4 · después"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Los pedidos no se movieron y arriba están ahora los tres importes más altos de la hoja: el 101 aparece con los 600 del 103. Marca Ampliar la selección (Expand the selection) y se moverán las filas enteras. Si ya desordenaste los importes, pulsa Ctrl+Z, que deshace lo último que hiciste."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/ordenar-y-filtrar/orden-ascendente-y-descendente",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Puedes colocar a varias personas por estatura empezando por la más baja o por la más alta. Las personas son las mismas; cambia el sentido."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Los mismos tres pedidos en dos sentidos. En orden ascendente, amount va de 100 a 200 y a 600. En orden descendente va de 600 a 200 y a 100, y cada pedido conserva su importe.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "order_id",
                  "resaltada": false
                },
                {
                  "nombre": "amount",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "105"
                  },
                  {
                    "resaltada": false,
                    "valor": "100"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "101"
                  },
                  {
                    "resaltada": false,
                    "valor": "200"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "103"
                  },
                  {
                    "resaltada": false,
                    "valor": "600"
                  }
                ]
              ],
              "nombre": "orden ascendente"
            },
            {
              "columnas": [
                {
                  "nombre": "order_id",
                  "resaltada": false
                },
                {
                  "nombre": "amount",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "103"
                  },
                  {
                    "resaltada": false,
                    "valor": "600"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "101"
                  },
                  {
                    "resaltada": false,
                    "valor": "200"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "105"
                  },
                  {
                    "resaltada": false,
                    "valor": "100"
                  }
                ]
              ],
              "nombre": "orden descendente"
            }
          ]
        },
        "tipo": "datos"
      }
    ],
    "objetivo": [
      {
        "datos": [
          {
            "type": "text",
            "value": "A ordenar las filas de una hoja por una columna, de menor a mayor o de mayor a menor."
          }
        ],
        "tipo": "texto"
      }
    ],
    "proposito": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Quieres ver primero los pedidos de más importe. Sales los tiene por número de pedido, y el más caro, el 103, queda en la fila 4."
          }
        ],
        "tipo": "texto"
      }
    ],
    "recordar": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una celda basta para decirle a Excel por qué columna ordenar."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Al cambiar el sentido cambia quién va primero; los huecos se quedan abajo."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/office/ordenar-datos-en-un-rango-o-tabla-62d0b95d-2a90-4610-a6ae-2e545c4a4654",
    "requiere": [
      "analisis-de-datos/excel/libro-hojas-y-celdas/gestion-de-hojas"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Marta queda primero, porque Spain va después de Mexico en el alfabeto y el orden descendente empieza por el final. Leo queda último: su celda está vacía."
          }
        ],
        "tipo": "texto"
      }
    ],
    "solucion": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Haz clic en E2, o en otra celda de quantity con un número, y pulsa Ordenar de menor a mayor. Quedan arriba los pedidos 102 y 107, los únicos de una sola unidad. El 106, con cuatro, queda el último."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "orden ascendente",
      "orden descendente"
    ],
    "titulo": "Orden ascendente y descendente"
  },
  "analisis-de-datos/excel/ordenar-y-filtrar/orden-por-varias-columnas": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Repites los pasos, pero en el segundo nivel eliges De mayor a menor. Compara con el resultado de arriba: ¿cambia de fila el pedido 108? ¿Y el 105?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "definicion": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En el cuadro "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "Ordenar"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (Sort), cada columna por la que ordenas es un nivel y ocupa una línea. Agregar nivel (Add Level) añade otra. Según la ayuda de Excel, los niveles de arriba se aplican antes que los de abajo: el segundo solo decide entre filas que empatan en el primero."
          }
        ],
        "tipo": "texto"
      }
    ],
    "ejemplos": [
      {
        "contenido": [
          {
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En SalesCopy, haz clic en una celda de los datos, como A2."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En la pestaña Datos (Data), pulsa Ordenar (Sort), el botón que solo dice eso. Se abre un cuadro con el mismo nombre."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Comprueba que la casilla Mis datos tienen encabezados (My data has headers) está marcada. Así la fila 1 no se mueve y podrás elegir las columnas por su nombre."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "La primera línea empieza por Ordenar por (Sort by) y tiene tres listas. En la primera elige la columna, order_date. En la segunda deja Valores de celda (Cell Values), para que Excel compare lo que guardan las celdas. En la tercera elige De más recientes a más antiguos (Newest to Oldest)."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Pulsa Agregar nivel. Aparece otra línea, Luego por (Then by), con las mismas tres listas. Elige order_id y De menor a mayor (Smallest to Largest)."
                      }
                    ],
                    "tipo": "texto"
                  }
                ]
              ],
              "start": 1
            },
            "tipo": "lista"
          },
          {
            "datos": {
              "app": {
                "acento": "#107c41",
                "columnas": "minmax(0, 1fr)",
                "id": "excel-ordenar",
                "nombre": "Excel · Ordenar",
                "plantilla": "\"titulo\" \"niveles\" \"casilla\" \"primero\" \"segundo\" \"botones\""
              },
              "descripcion": "El cuadro Ordenar con dos niveles resaltados. En el primero, Ordenar por order_date, de más recientes a más antiguos. En el segundo, Luego por order_id, de menor a mayor. La casilla Mis datos tienen encabezados está marcada y el botón Aceptar, elegido.",
              "hoja": null,
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba del cuadro",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Ordenar"
                },
                {
                  "activa": null,
                  "area": "niveles",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la barra de título",
                  "elegido": null,
                  "en": "Level buttons",
                  "es": "Botones de nivel",
                  "id": "botones-de-nivel",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Agregar nivel",
                    "Eliminar nivel",
                    "Copiar nivel"
                  ]
                },
                {
                  "activa": null,
                  "area": "casilla",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la derecha de los botones de nivel",
                  "elegido": null,
                  "en": "My data has headers",
                  "es": "Mis datos tienen encabezados",
                  "id": "encabezados",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "☑ Mis datos tienen encabezados"
                },
                {
                  "activa": null,
                  "area": "primero",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en la primera línea de la lista",
                  "elegido": null,
                  "en": "First level",
                  "es": "Primer nivel",
                  "id": "primer-nivel",
                  "prefijo": "Ordenar por",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "order_date",
                    "Valores de celda",
                    "De más recientes a más antiguos"
                  ]
                },
                {
                  "activa": null,
                  "area": "segundo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del primer nivel, tras pulsar Agregar nivel",
                  "elegido": null,
                  "en": "Second level",
                  "es": "Segundo nivel",
                  "id": "segundo-nivel",
                  "prefijo": "Luego por",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "order_id",
                    "Valores de celda",
                    "De menor a mayor"
                  ]
                },
                {
                  "activa": null,
                  "area": "botones",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "abajo del cuadro",
                  "elegido": "Aceptar",
                  "en": "Buttons",
                  "es": "Botones",
                  "id": "botones",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Aceptar",
                    "Cancelar"
                  ]
                }
              ]
            },
            "tipo": "interfaz"
          },
          {
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Pulsa Aceptar (OK)."
                      }
                    ],
                    "tipo": "texto"
                  }
                ]
              ],
              "start": 6
            },
            "tipo": "lista"
          }
        ],
        "id": "analisis-de-datos/excel/ordenar-y-filtrar/orden-por-varias-columnas/1",
        "resultado": [
          {
            "datos": {
              "app": {
                "acento": "#107c41",
                "columnas": "minmax(4.5rem, max-content) minmax(0, 1fr)",
                "id": "excel",
                "nombre": "Excel",
                "plantilla": "\"titulo titulo\" \"cinta cinta\" \"nombre formula\" \"cuadricula cuadricula\" \"pestanas pestanas\" \"estado estado\""
              },
              "descripcion": "Excel en la hoja SalesCopy después de ordenar. De arriba abajo están los pedidos 108, 107, 105, 106, 104, 103, 102 y 101. Los de las filas 4 y 5, 105 y 106, tienen la misma fecha, 2026-02-05.",
              "hoja": {
                "columns": [
                  "A",
                  "B"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "SalesCopy",
                "propuesta": null,
                "relleno": null,
                "rows": [
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A1",
                        "selected": false,
                        "tabla": null,
                        "value": "order_id"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
                        "selected": false,
                        "tabla": null,
                        "value": "order_date"
                      }
                    ],
                    "fija": false,
                    "number": 1
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A2",
                        "selected": true,
                        "tabla": null,
                        "value": "108"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2",
                        "selected": false,
                        "tabla": null,
                        "value": "2026-02-15"
                      }
                    ],
                    "fija": false,
                    "number": 2
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A3",
                        "selected": false,
                        "tabla": null,
                        "value": "107"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": null,
                        "value": "2026-02-10"
                      }
                    ],
                    "fija": false,
                    "number": 3
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A4",
                        "selected": false,
                        "tabla": null,
                        "value": "105"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
                        "selected": false,
                        "tabla": null,
                        "value": "2026-02-05"
                      }
                    ],
                    "fija": false,
                    "number": 4
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A5",
                        "selected": false,
                        "tabla": null,
                        "value": "106"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B5",
                        "selected": false,
                        "tabla": null,
                        "value": "2026-02-05"
                      }
                    ],
                    "fija": false,
                    "number": 5
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A6",
                        "selected": false,
                        "tabla": null,
                        "value": "104"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B6",
                        "selected": false,
                        "tabla": null,
                        "value": "2026-02-02"
                      }
                    ],
                    "fija": false,
                    "number": 6
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A7",
                        "selected": false,
                        "tabla": null,
                        "value": "103"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B7",
                        "selected": false,
                        "tabla": null,
                        "value": "2026-01-20"
                      }
                    ],
                    "fija": false,
                    "number": 7
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A8",
                        "selected": false,
                        "tabla": null,
                        "value": "102"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B8",
                        "selected": false,
                        "tabla": null,
                        "value": "2026-01-10"
                      }
                    ],
                    "fija": false,
                    "number": 8
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A9",
                        "selected": false,
                        "tabla": null,
                        "value": "101"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B9",
                        "selected": false,
                        "tabla": null,
                        "value": "2026-01-05"
                      }
                    ],
                    "fija": false,
                    "number": 9
                  }
                ],
                "selection": "A2",
                "tabla": null
              },
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba del todo",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "ventas.xlsx - Excel"
                },
                {
                  "activa": null,
                  "area": "cinta",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la barra de título",
                  "elegido": null,
                  "en": "Ribbon",
                  "es": "Cinta de opciones",
                  "id": "cinta",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Archivo",
                    "Inicio",
                    "Insertar",
                    "Fórmulas",
                    "Datos"
                  ]
                },
                {
                  "activa": null,
                  "area": "nombre",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la izquierda de la barra de fórmulas",
                  "elegido": null,
                  "en": "Name Box",
                  "es": "Cuadro de nombres",
                  "id": "cuadro-de-nombres",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "A2"
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la derecha del cuadro de nombres, encima de la cuadrícula",
                  "elegido": null,
                  "en": "Formula Bar",
                  "es": "Barra de fórmulas",
                  "id": "barra-de-formulas",
                  "prefijo": "fx",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "108"
                },
                {
                  "activa": null,
                  "area": "cuadricula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": true,
                  "diagrama": false,
                  "donde": "en el centro",
                  "elegido": null,
                  "en": "Grid",
                  "es": "Cuadrícula",
                  "id": "cuadricula",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": "SalesCopy",
                  "area": "pestanas",
                  "boton": {
                    "en": "New Sheet",
                    "es": "Nueva hoja",
                    "texto": "+"
                  },
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la cuadrícula, a la izquierda",
                  "elegido": null,
                  "en": "Sheet Tabs",
                  "es": "Pestañas de hoja",
                  "id": "pestanas",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Sales",
                    "SalesCopy",
                    "Customers",
                    "Products",
                    "Targets",
                    "Leads",
                    "Scratch",
                    "Jan",
                    "Feb"
                  ]
                },
                {
                  "activa": null,
                  "area": "estado",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "abajo del todo",
                  "elegido": null,
                  "en": "Status Bar",
                  "es": "Barra de estado",
                  "id": "barra-de-estado",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Listo"
                }
              ]
            },
            "tipo": "interfaz"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "El pedido más reciente, el 108, queda primero. El 105 y el 106 empatan en la fecha y ahí actúa el segundo nivel: el 105 va antes. Las demás fechas no se repiten, así que order_id no cambia nada en ellas."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "children": [
                  {
                    "type": "text",
                    "value": "Deja SalesCopy como estaba."
                  }
                ],
                "type": "strong"
              },
              {
                "type": "text",
                "value": " Haz clic en A2 y pulsa Ordenar de menor a mayor."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Ordenar por fecha y número de pedido"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En SalesCopy quieres juntos los pedidos de cada cliente, C2 antes que C3, y dentro de cada cliente el importe más alto primero. ¿Qué dos niveles eliges y en qué orden quedan estos cuatro pedidos?"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Cuatro pedidos. El 102 es del cliente C2, de 300; el 104, de C3, de 300; el 105, de C2, de 100; y el 108, de C3, de 100.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "order_id",
                  "resaltada": false
                },
                {
                  "nombre": "customer_id",
                  "resaltada": false
                },
                {
                  "nombre": "amount",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "102"
                  },
                  {
                    "resaltada": false,
                    "valor": "C2"
                  },
                  {
                    "resaltada": false,
                    "valor": "300"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "104"
                  },
                  {
                    "resaltada": false,
                    "valor": "C3"
                  },
                  {
                    "resaltada": false,
                    "valor": "300"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "105"
                  },
                  {
                    "resaltada": false,
                    "valor": "C2"
                  },
                  {
                    "resaltada": false,
                    "valor": "100"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "108"
                  },
                  {
                    "resaltada": false,
                    "valor": "C3"
                  },
                  {
                    "resaltada": false,
                    "valor": "100"
                  }
                ]
              ],
              "nombre": "cuatro pedidos"
            }
          ]
        },
        "tipo": "datos"
      }
    ],
    "ensena": "orden-por-varias-columnas",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Poner primero order_id y después order_date. Como ningún número de pedido se repite, nunca hay empate y la fecha no llega a decidir: los pedidos quedan del 101 al 108. Haz clic en la línea de order_date y pulsa la flecha que apunta hacia arriba, en la misma barra que Agregar nivel."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/ordenar-y-filtrar/orden-por-varias-columnas",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una lista de clase va por apellido. Cuando dos personas comparten apellido, decide el nombre."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Tres personas. Al ordenar por apellido y luego por nombre, las dos de apellido Díaz van antes que Ruiz. Entre ellas, resaltadas, Ana va antes que Luis.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "apellido",
                  "resaltada": false
                },
                {
                  "nombre": "nombre",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "Ruiz"
                  },
                  {
                    "resaltada": false,
                    "valor": "Eva"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Díaz"
                  },
                  {
                    "resaltada": false,
                    "valor": "Luis"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Díaz"
                  },
                  {
                    "resaltada": false,
                    "valor": "Ana"
                  }
                ]
              ],
              "nombre": "sin ordenar"
            },
            {
              "columnas": [
                {
                  "nombre": "apellido",
                  "resaltada": false
                },
                {
                  "nombre": "nombre",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": true,
                    "valor": "Díaz"
                  },
                  {
                    "resaltada": true,
                    "valor": "Ana"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "Díaz"
                  },
                  {
                    "resaltada": true,
                    "valor": "Luis"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Ruiz"
                  },
                  {
                    "resaltada": false,
                    "valor": "Eva"
                  }
                ]
              ],
              "nombre": "por apellido y luego por nombre"
            }
          ]
        },
        "tipo": "datos"
      }
    ],
    "objetivo": [
      {
        "datos": [
          {
            "type": "text",
            "value": "A ordenar por una columna y a decidir, con otra, qué fila va antes cuando hay un empate."
          }
        ],
        "tipo": "texto"
      }
    ],
    "proposito": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Quieres los pedidos más recientes arriba. El 5 de febrero, que en la hoja se ve como 2026-02-05, hay dos: el 105 y el 106. Para esos dos, prefieres que vaya antes el número más bajo."
          }
        ],
        "tipo": "texto"
      }
    ],
    "recordar": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Piensa primero qué columna manda y después cuál resuelve los empates."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Arriba conviene una columna con valores repetidos: son los que dejan trabajo a la siguiente."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/office/ordenar-datos-en-un-rango-o-tabla-62d0b95d-2a90-4610-a6ae-2e545c4a4654",
    "requiere": [
      "analisis-de-datos/excel/libro-hojas-y-celdas/gestion-de-hojas",
      "analisis-de-datos/excel/ordenar-y-filtrar/orden-ascendente-y-descendente"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "El 108 sigue en la fila 2: ningún otro pedido tiene su fecha. El 105 baja una fila y queda debajo del 106."
          }
        ],
        "tipo": "texto"
      }
    ],
    "solucion": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Primer nivel, customer_id de A a Z: la letra es la misma, así que decide la cifra. Segundo nivel, amount de mayor a menor. Quedan 102, 105, 104 y 108: primero los dos de C2, con el de 300 delante, y después los dos de C3, también con el de 300 delante."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "Agregar nivel",
      "Luego por"
    ],
    "titulo": "Orden por varias columnas"
  },
  "analisis-de-datos/excel/ordenar-y-filtrar/top-n-y-filtro-avanzado": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En amount pides los 5 elementos superiores. Los importes, de mayor a menor, son 600, 300, 300, 300, 200, 200, 100 y 100. ¿Cuántos pedidos se ven?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "definicion": [
      {
        "datos": [
          {
            "children": [
              {
                "type": "text",
                "value": "Top N"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " significa «los N primeros», y N es la cantidad que pides. En Excel es el filtro "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "Diez mejores"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (Top 10), que muestra los valores más altos o los más bajos de una columna. El 10 se puede cambiar. Excel cuenta las filas de una en una, también las que empatan, hasta llegar a la cantidad pedida. Muestra esas filas y todas las que tengan el mismo valor que la última."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "El "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "Filtro avanzado"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (Advanced Filter) lee las condiciones en celdas de la hoja, llamadas rango de criterios. Arriba va el encabezado de la columna y debajo, lo que buscas; "
          },
          {
            "type": "inlineCode",
            "value": ">=300"
          },
          {
            "type": "text",
            "value": " pide 300 o más. Según la ayuda de Excel, si los criterios van en la misma fila se exigen todos; en filas distintas, basta uno."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Dos rangos de criterios con los encabezados channel y amount. En el primero, Store y >=300 comparten fila, así que se exigen los dos. En el segundo, Store está en una fila y >=300 en la siguiente, así que basta uno.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "channel",
                  "resaltada": false
                },
                {
                  "nombre": "amount",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "Store"
                  },
                  {
                    "resaltada": false,
                    "valor": ">=300"
                  }
                ]
              ],
              "nombre": "misma fila · se exigen los dos"
            },
            {
              "columnas": [
                {
                  "nombre": "channel",
                  "resaltada": false
                },
                {
                  "nombre": "amount",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "Store"
                  },
                  {
                    "resaltada": false,
                    "valor": ""
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": ""
                  },
                  {
                    "resaltada": false,
                    "valor": ">=300"
                  }
                ]
              ],
              "nombre": "filas distintas · basta uno"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "En Sales, el primero deja ver los pedidos 102 y 107, de tienda (Store) y de 300. El segundo añade el 105, también de tienda, y el 103 y el 104, que llegan a 300."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "También puede copiar el resultado a otro lugar y dejar solo registros únicos (Unique records only). Un registro es una fila de la lista, así que cada fila repetida se copia una vez."
          }
        ],
        "tipo": "texto"
      }
    ],
    "ejemplos": [
      {
        "contenido": [
          {
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En Sales, pulsa el botón ▾ de I1, amount. Elige Filtros de número y luego Diez mejores (Top 10)."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En el cuadro que se abre, deja superiores (Top) y elementos (Items). Borra el 10 y escribe 2."
                      }
                    ],
                    "tipo": "texto"
                  }
                ]
              ],
              "start": 1
            },
            "tipo": "lista"
          },
          {
            "datos": {
              "app": {
                "acento": "#107c41",
                "columnas": "minmax(0, 1fr)",
                "id": "excel-diez-mejores",
                "nombre": "Excel · Autofiltro de las diez mejores",
                "plantilla": "\"titulo\" \"mostrar\" \"botones\""
              },
              "descripcion": "El cuadro Autofiltro de las diez mejores. La línea Mostrar, resaltada, dice superiores, 2 y elementos. El botón Aceptar está elegido.",
              "hoja": null,
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba del cuadro",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Autofiltro de las diez mejores"
                },
                {
                  "activa": null,
                  "area": "mostrar",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en el centro del cuadro",
                  "elegido": null,
                  "en": "Show",
                  "es": "Mostrar",
                  "id": "mostrar",
                  "prefijo": "Mostrar",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "superiores",
                    "2",
                    "elementos"
                  ]
                },
                {
                  "activa": null,
                  "area": "botones",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "abajo del cuadro",
                  "elegido": "Aceptar",
                  "en": "Buttons",
                  "es": "Botones",
                  "id": "botones",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Aceptar",
                    "Cancelar"
                  ]
                }
              ]
            },
            "tipo": "interfaz"
          },
          {
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Pulsa Aceptar (OK)."
                      }
                    ],
                    "tipo": "texto"
                  }
                ]
              ],
              "start": 3
            },
            "tipo": "lista"
          }
        ],
        "id": "analisis-de-datos/excel/ordenar-y-filtrar/top-n-y-filtro-avanzado/1",
        "resultado": [
          {
            "datos": {
              "app": {
                "acento": "#107c41",
                "columnas": "minmax(4.5rem, max-content) minmax(0, 1fr)",
                "id": "excel",
                "nombre": "Excel",
                "plantilla": "\"titulo titulo\" \"cinta cinta\" \"nombre formula\" \"cuadricula cuadricula\" \"pestanas pestanas\" \"estado estado\""
              },
              "descripcion": "Excel en la hoja Sales con un embudo en amount. Solo se ven las filas 3, 4, 5 y 8, con importes de 300, 600, 300 y 300.",
              "hoja": {
                "columns": [
                  "H",
                  "I"
                ],
                "filtro": [
                  "I1"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "ocultas": [
                  2,
                  6,
                  7,
                  9
                ],
                "pestana": "Sales",
                "propuesta": null,
                "relleno": null,
                "rows": [
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "H1",
                        "selected": false,
                        "tabla": "encabezado",
                        "value": "channel"
                      },
                      {
                        "filtrada": true,
                        "lista": false,
                        "propuesta": false,
                        "ref": "I1",
                        "selected": true,
                        "tabla": "encabezado",
                        "value": "amount"
                      }
                    ],
                    "fija": false,
                    "number": 1
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "H3",
                        "selected": false,
                        "tabla": "banda",
                        "value": "Store"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "I3",
                        "selected": false,
                        "tabla": "banda",
                        "value": "300"
                      }
                    ],
                    "fija": false,
                    "number": 3
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "H4",
                        "selected": false,
                        "tabla": "fila",
                        "value": "Online"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "I4",
                        "selected": false,
                        "tabla": "fila",
                        "value": "600"
                      }
                    ],
                    "fija": false,
                    "number": 4
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "H5",
                        "selected": false,
                        "tabla": "banda",
                        "value": "Online"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "I5",
                        "selected": false,
                        "tabla": "banda",
                        "value": "300"
                      }
                    ],
                    "fija": false,
                    "number": 5
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "H8",
                        "selected": false,
                        "tabla": "fila",
                        "value": "Store"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "I8",
                        "selected": false,
                        "tabla": "fila",
                        "value": "300"
                      }
                    ],
                    "fija": false,
                    "number": 8
                  }
                ],
                "selection": "I1",
                "tabla": "A1:I9"
              },
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba del todo",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "ventas.xlsx - Excel"
                },
                {
                  "activa": null,
                  "area": "cinta",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la barra de título",
                  "elegido": null,
                  "en": "Ribbon",
                  "es": "Cinta de opciones",
                  "id": "cinta",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Archivo",
                    "Inicio",
                    "Insertar",
                    "Fórmulas",
                    "Datos"
                  ]
                },
                {
                  "activa": null,
                  "area": "nombre",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la izquierda de la barra de fórmulas",
                  "elegido": null,
                  "en": "Name Box",
                  "es": "Cuadro de nombres",
                  "id": "cuadro-de-nombres",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "I1"
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la derecha del cuadro de nombres, encima de la cuadrícula",
                  "elegido": null,
                  "en": "Formula Bar",
                  "es": "Barra de fórmulas",
                  "id": "barra-de-formulas",
                  "prefijo": "fx",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "amount"
                },
                {
                  "activa": null,
                  "area": "cuadricula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": true,
                  "diagrama": false,
                  "donde": "en el centro",
                  "elegido": null,
                  "en": "Grid",
                  "es": "Cuadrícula",
                  "id": "cuadricula",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": "Sales",
                  "area": "pestanas",
                  "boton": {
                    "en": "New Sheet",
                    "es": "Nueva hoja",
                    "texto": "+"
                  },
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la cuadrícula, a la izquierda",
                  "elegido": null,
                  "en": "Sheet Tabs",
                  "es": "Pestañas de hoja",
                  "id": "pestanas",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Sales",
                    "SalesCopy",
                    "Customers",
                    "Products",
                    "Targets",
                    "Leads",
                    "Scratch",
                    "Jan",
                    "Feb"
                  ]
                },
                {
                  "activa": null,
                  "area": "estado",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "abajo del todo",
                  "elegido": null,
                  "en": "Status Bar",
                  "es": "Barra de estado",
                  "id": "barra-de-estado",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Listo"
                }
              ]
            },
            "tipo": "interfaz"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Se ven las filas 3, 4, 5 y 8: los pedidos 102, 103, 104 y 107. Son cuatro y no dos, porque el segundo importe es 300 y lo tienen tres pedidos. Además, el filtro no ordena: el 103, de 600, sigue en su fila."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "children": [
                  {
                    "type": "text",
                    "value": "Quita ahora el filtro."
                  }
                ],
                "type": "strong"
              },
              {
                "type": "text",
                "value": " En la pestaña Datos (Data) de la cinta, pulsa Borrar (Clear)."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Ver los importes más altos"
      },
      {
        "contenido": [
          {
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Ve a Scratch, la hoja de práctica. En el cuadro de nombres, a la izquierda de la barra de fórmulas, escribe A1431 y pulsa Entrar: llegas a una zona libre. Escribe ahí country (país) y, en las cuatro celdas de debajo, Mexico, Mexico, Spain y Mexico."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Haz clic en A1431 y, en la pestaña Datos, pulsa Avanzadas (Advanced), junto al botón Filtrar."
                      }
                    ],
                    "tipo": "texto"
                  }
                ]
              ],
              "start": 1
            },
            "tipo": "lista"
          },
          {
            "datos": {
              "app": {
                "acento": "#107c41",
                "columnas": "minmax(0, 1fr)",
                "id": "excel-menu",
                "nombre": "Excel · botón de la cinta",
                "plantilla": "\"cinta\" \"boton\" \"lista\""
              },
              "descripcion": "La pestaña Datos está elegida en la cinta. Debajo está el botón Avanzadas, resaltado.",
              "hoja": null,
              "zonas": [
                {
                  "activa": null,
                  "area": "cinta",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la barra de título",
                  "elegido": "Datos",
                  "en": "Ribbon",
                  "es": "Cinta de opciones",
                  "id": "cinta",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Archivo",
                    "Inicio",
                    "Insertar",
                    "Fórmulas",
                    "Datos"
                  ]
                },
                {
                  "activa": null,
                  "area": "boton",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en la cinta, debajo de la pestaña elegida",
                  "elegido": null,
                  "en": "Ribbon button",
                  "es": "Botón de la cinta",
                  "id": "boton",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "Avanzadas"
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del botón, al pulsarlo",
                  "elegido": null,
                  "en": "Drop-down list",
                  "es": "Lista desplegable",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                }
              ]
            },
            "tipo": "interfaz"
          },
          {
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Se abre el cuadro Filtro avanzado con el rango de la lista ya puesto. Elige Copiar a otro lugar (Copy to another location). Deja vacío Rango de criterios: ahí se indican las celdas con las condiciones, y esta vez no pones ninguna."
                      }
                    ],
                    "tipo": "texto"
                  }
                ],
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En Copiar a (Copy to) escribe C1431 y marca Solo registros únicos. Pulsa Aceptar."
                      }
                    ],
                    "tipo": "texto"
                  }
                ]
              ],
              "start": 3
            },
            "tipo": "lista"
          },
          {
            "datos": {
              "app": {
                "acento": "#107c41",
                "columnas": "minmax(0, 1fr)",
                "id": "excel-filtro-avanzado",
                "nombre": "Excel · Filtro avanzado",
                "plantilla": "\"titulo\" \"accion\" \"datos\" \"criterios\" \"destino\" \"casilla\" \"botones\""
              },
              "descripcion": "El cuadro Filtro avanzado. Está marcada la acción Copiar a otro lugar. El rango de la lista es $A$1431:$A$1435, el rango de criterios está vacío y Copiar a dice C1431. La casilla Solo registros únicos está marcada y el botón Aceptar, elegido.",
              "hoja": null,
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba del cuadro",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Filtro avanzado"
                },
                {
                  "activa": null,
                  "area": "accion",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la barra de título",
                  "elegido": null,
                  "en": "Action",
                  "es": "Acción",
                  "id": "accion",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "○ Filtrar la lista sin moverla a otro lugar",
                    "◉ Copiar a otro lugar"
                  ]
                },
                {
                  "activa": null,
                  "area": "datos",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "el primer cuadro de texto",
                  "elegido": null,
                  "en": "List range",
                  "es": "Rango de la lista",
                  "id": "rango-de-la-lista",
                  "prefijo": "Rango de la lista:",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "$A$1431:$A$1435"
                },
                {
                  "activa": null,
                  "area": "criterios",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "el segundo cuadro de texto",
                  "elegido": null,
                  "en": "Criteria range",
                  "es": "Rango de criterios",
                  "id": "rango-de-criterios",
                  "prefijo": "Rango de criterios:",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": ""
                },
                {
                  "activa": null,
                  "area": "destino",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "el tercer cuadro de texto",
                  "elegido": null,
                  "en": "Copy to",
                  "es": "Copiar a",
                  "id": "copiar-a",
                  "prefijo": "Copiar a:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "C1431"
                },
                {
                  "activa": null,
                  "area": "casilla",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de los cuadros de texto",
                  "elegido": null,
                  "en": "Unique records only",
                  "es": "Solo registros únicos",
                  "id": "registros-unicos",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "☑ Solo registros únicos"
                },
                {
                  "activa": null,
                  "area": "botones",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "abajo del cuadro",
                  "elegido": "Aceptar",
                  "en": "Buttons",
                  "es": "Botones",
                  "id": "botones",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Aceptar",
                    "Cancelar"
                  ]
                }
              ]
            },
            "tipo": "interfaz"
          }
        ],
        "id": "analisis-de-datos/excel/ordenar-y-filtrar/top-n-y-filtro-avanzado/2",
        "resultado": [
          {
            "datos": {
              "app": {
                "acento": "#107c41",
                "columnas": "minmax(4.5rem, max-content) minmax(0, 1fr)",
                "id": "excel",
                "nombre": "Excel",
                "plantilla": "\"titulo titulo\" \"cinta cinta\" \"nombre formula\" \"cuadricula cuadricula\" \"pestanas pestanas\" \"estado estado\""
              },
              "descripcion": "Excel en la hoja Scratch. En la columna A sigue la lista original, country, Mexico, Mexico, Spain y Mexico. En la columna C, desde C1431, está la copia, country, Mexico y Spain.",
              "hoja": {
                "columns": [
                  "A",
                  "B",
                  "C"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Scratch",
                "propuesta": null,
                "relleno": null,
                "rows": [
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A1431",
                        "selected": true,
                        "tabla": null,
                        "value": "country"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1431",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C1431",
                        "selected": false,
                        "tabla": null,
                        "value": "country"
                      }
                    ],
                    "fija": false,
                    "number": 1431
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A1432",
                        "selected": false,
                        "tabla": null,
                        "value": "Mexico"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1432",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C1432",
                        "selected": false,
                        "tabla": null,
                        "value": "Mexico"
                      }
                    ],
                    "fija": false,
                    "number": 1432
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A1433",
                        "selected": false,
                        "tabla": null,
                        "value": "Mexico"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1433",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C1433",
                        "selected": false,
                        "tabla": null,
                        "value": "Spain"
                      }
                    ],
                    "fija": false,
                    "number": 1433
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A1434",
                        "selected": false,
                        "tabla": null,
                        "value": "Spain"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1434",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C1434",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 1434
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A1435",
                        "selected": false,
                        "tabla": null,
                        "value": "Mexico"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1435",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C1435",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 1435
                  }
                ],
                "selection": "A1431",
                "tabla": null
              },
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba del todo",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "ventas.xlsx - Excel"
                },
                {
                  "activa": null,
                  "area": "cinta",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la barra de título",
                  "elegido": null,
                  "en": "Ribbon",
                  "es": "Cinta de opciones",
                  "id": "cinta",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Archivo",
                    "Inicio",
                    "Insertar",
                    "Fórmulas",
                    "Datos"
                  ]
                },
                {
                  "activa": null,
                  "area": "nombre",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la izquierda de la barra de fórmulas",
                  "elegido": null,
                  "en": "Name Box",
                  "es": "Cuadro de nombres",
                  "id": "cuadro-de-nombres",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "A1431"
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la derecha del cuadro de nombres, encima de la cuadrícula",
                  "elegido": null,
                  "en": "Formula Bar",
                  "es": "Barra de fórmulas",
                  "id": "barra-de-formulas",
                  "prefijo": "fx",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "country"
                },
                {
                  "activa": null,
                  "area": "cuadricula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": true,
                  "diagrama": false,
                  "donde": "en el centro",
                  "elegido": null,
                  "en": "Grid",
                  "es": "Cuadrícula",
                  "id": "cuadricula",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": "Scratch",
                  "area": "pestanas",
                  "boton": {
                    "en": "New Sheet",
                    "es": "Nueva hoja",
                    "texto": "+"
                  },
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la cuadrícula, a la izquierda",
                  "elegido": null,
                  "en": "Sheet Tabs",
                  "es": "Pestañas de hoja",
                  "id": "pestanas",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Sales",
                    "SalesCopy",
                    "Customers",
                    "Products",
                    "Targets",
                    "Leads",
                    "Scratch",
                    "Jan",
                    "Feb"
                  ]
                },
                {
                  "activa": null,
                  "area": "estado",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "abajo del todo",
                  "elegido": null,
                  "en": "Status Bar",
                  "es": "Barra de estado",
                  "id": "barra-de-estado",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Listo"
                }
              ]
            },
            "tipo": "interfaz"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "En C1431 aparece el encabezado y, debajo, Mexico y Spain, una vez cada uno. La lista de la columna A no cambia."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Copiar una lista sin repetidos"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Quieres ver los pedidos cancelados (cancelled) o pendientes (pending) de Sales con el filtro avanzado. ¿Qué escribes en el rango de criterios y qué pedidos quedan?"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "El estado de los ocho pedidos. El 103 está cancelled, el 107 está pending y los otros seis están completed.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "order_id",
                  "resaltada": false
                },
                {
                  "nombre": "status",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "101"
                  },
                  {
                    "resaltada": false,
                    "valor": "completed"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "102"
                  },
                  {
                    "resaltada": false,
                    "valor": "completed"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "103"
                  },
                  {
                    "resaltada": false,
                    "valor": "cancelled"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "104"
                  },
                  {
                    "resaltada": false,
                    "valor": "completed"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "105"
                  },
                  {
                    "resaltada": false,
                    "valor": "completed"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "106"
                  },
                  {
                    "resaltada": false,
                    "valor": "completed"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "107"
                  },
                  {
                    "resaltada": false,
                    "valor": "pending"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "108"
                  },
                  {
                    "resaltada": false,
                    "valor": "completed"
                  }
                ]
              ],
              "nombre": "estados de Sales"
            }
          ]
        },
        "tipo": "datos"
      }
    ],
    "ensena": "top-n-y-filtro-avanzado",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Seleccionar solo los países, A1432:A1435, antes de pulsar Avanzadas. Excel toma la primera celda, Mexico, como encabezado. La copia empieza con ese Mexico y debajo vuelve a salir Mexico, seguido de Spain. Incluye siempre la celda del encabezado."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/ordenar-y-filtrar/top-n-y-filtro-avanzado",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Piensa en un concurso con dos premios. La segunda persona y las dos siguientes tienen los mismos puntos. Dejar fuera a dos sería injusto, así que se premia a las cuatro. Si pides los dos importes más altos, pasa igual:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Cinco pedidos numerados de mayor a menor importe. En el puesto 1, el 103, de 600; en los puestos 2, 3 y 4, el 102, el 104 y el 107, de 300; en el 5, el 101, de 200. Los cuatro primeros, resaltados, entran al pedir dos, porque el tercero y el cuarto empatan con el segundo.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "puesto",
                  "resaltada": false
                },
                {
                  "nombre": "order_id",
                  "resaltada": false
                },
                {
                  "nombre": "amount",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": true,
                    "valor": "1"
                  },
                  {
                    "resaltada": true,
                    "valor": "103"
                  },
                  {
                    "resaltada": true,
                    "valor": "600"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "2"
                  },
                  {
                    "resaltada": true,
                    "valor": "102"
                  },
                  {
                    "resaltada": true,
                    "valor": "300"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "3"
                  },
                  {
                    "resaltada": true,
                    "valor": "104"
                  },
                  {
                    "resaltada": true,
                    "valor": "300"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "4"
                  },
                  {
                    "resaltada": true,
                    "valor": "107"
                  },
                  {
                    "resaltada": true,
                    "valor": "300"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "5"
                  },
                  {
                    "resaltada": false,
                    "valor": "101"
                  },
                  {
                    "resaltada": false,
                    "valor": "200"
                  }
                ]
              ],
              "nombre": "los importes más altos de Sales"
            }
          ]
        },
        "tipo": "datos"
      }
    ],
    "nota": [
      {
        "datos": [
          {
            "type": "text",
            "value": "El cuadro Filtro avanzado cambia según la versión de Excel, y algunas no lo tienen. Si la tuya avisa de que no sabe qué fila tiene los encabezados, pulsa Aceptar: usará la primera."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Si tienes UNIQUE (UNICOS), esa función da los mismos países, sin el encabezado, con una fórmula que se actualiza sola."
          }
        ],
        "tipo": "texto"
      }
    ],
    "objetivo": [
      {
        "datos": [
          {
            "type": "text",
            "value": "A ver los importes más altos sin saber su cifra y a copiar una lista sin repetidos."
          }
        ],
        "tipo": "texto"
      }
    ],
    "proposito": [
      {
        "datos": [
          {
            "type": "text",
            "value": "A veces no buscas «200 o más», sino los importes más altos, sean los que sean. Otras veces quieres copiar los países de una lista, cada uno una sola vez. Con las casillas del menú tendrías que mirar antes todos los importes, y los países solo los verías dentro del menú."
          }
        ],
        "tipo": "texto"
      }
    ],
    "recordar": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Pedir dos no garantiza ver dos: quien empata con el último también entra."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La copia sin repetidos es una foto: si la lista cambia, hay que repetir los pasos."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/office/filtrar-con-criterios-avanzados-4c9222fe-8529-4cd7-a898-3f16abdff32b",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Se ven seis. El quinto importe es 200 y hay dos pedidos con esa cifra, así que entran los dos."
          }
        ],
        "tipo": "texto"
      }
    ],
    "solucion": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Arriba escribes status, el encabezado de la columna. Debajo, cancelled y pending, cada uno en su fila, porque basta con que el pedido cumpla uno:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Un rango de criterios con el encabezado status y, debajo, cancelled y pending en dos filas distintas.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "status",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "cancelled"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "pending"
                  }
                ]
              ],
              "nombre": "rango de criterios"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Quedan el 103, cancelado, y el 107, pendiente. En la misma fila no podrían ir: un pedido no tiene dos estados a la vez."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "Diez mejores",
      "Filtro avanzado",
      "rango de criterios",
      "registros únicos"
    ],
    "titulo": "Top N y filtro avanzado"
  }
};

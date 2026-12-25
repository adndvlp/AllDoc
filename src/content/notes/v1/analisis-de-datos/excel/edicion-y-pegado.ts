// Generado por npm run content:generate. Edita las fuentes Markdown.
import type {Note} from '../../../../authoring/contracts.ts';
export const notes: Record<string, Note> = {
  "analisis-de-datos/excel/edicion-y-pegado/autorrelleno-y-series": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Escribes 10 en L1 y 20 en L2, seleccionas las dos y arrastras hasta L4. ¿Qué aparece en L3 y L4?"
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
            "value": "El "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "controlador de relleno"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (Fill Handle) es el cuadrito de la esquina inferior derecha de la selección. Según la ayuda de Excel, si escribes 1 y 2, seleccionas las dos celdas y lo arrastras, Excel sigue la serie 1, 2, 3… Si escribes un solo número, lo repite."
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
                        "value": "En Scratch, escribe K1 en el cuadro de nombres (Name Box) y pulsa Entrar (Enter): Excel salta a K1 aunque estuviera fuera de la pantalla."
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
                        "value": "Escribe 1, pulsa Entrar y escribe 2 en K2."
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
                        "value": "Selecciona K1:K2. En la esquina inferior derecha de K2 aparece un cuadrito verde:"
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
                "columnas": "minmax(4.5rem, max-content) minmax(0, 1fr)",
                "id": "excel",
                "nombre": "Excel",
                "plantilla": "\"titulo titulo\" \"cinta cinta\" \"nombre formula\" \"cuadricula cuadricula\" \"pestanas pestanas\" \"estado estado\""
              },
              "descripcion": "Excel en la hoja Scratch, tras llegar a K1 con el cuadro de nombres y Entrar. K1:K2, seleccionadas, muestran 1 y 2. En la esquina inferior derecha de K2 está el cuadrito verde del controlador de relleno.",
              "hoja": {
                "columns": [
                  "K"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Scratch",
                "propuesta": null,
                "relleno": "K2",
                "rows": [
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "K1",
                        "selected": true,
                        "tabla": null,
                        "value": "1"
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
                        "ref": "K2",
                        "selected": true,
                        "tabla": null,
                        "value": "2"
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
                        "ref": "K3",
                        "selected": false,
                        "tabla": null,
                        "value": ""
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
                        "ref": "K4",
                        "selected": false,
                        "tabla": null,
                        "value": ""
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
                        "ref": "K5",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 5
                  }
                ],
                "selection": "K1:K2",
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
                  "valor": "K1"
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
                  "valor": "1"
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
                    "Customers",
                    "Products",
                    "Targets",
                    "Leads",
                    "Scratch"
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
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Apunta con el ratón al cuadrito: el puntero se vuelve una cruz fina (+)."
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
                        "value": "Mantén pulsado el botón izquierdo del ratón, baja hasta K5 y suelta. Junto a K5 aparece un botón pequeño de opciones: puedes ignorarlo."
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
        "id": "analisis-de-datos/excel/edicion-y-pegado/autorrelleno-y-series/1",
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
              "descripcion": "Excel en la hoja Scratch después de soltar. K1:K5, seleccionadas, muestran 1, 2, 3, 4 y 5.",
              "hoja": {
                "columns": [
                  "K"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Scratch",
                "propuesta": null,
                "relleno": "K5",
                "rows": [
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "K1",
                        "selected": true,
                        "tabla": null,
                        "value": "1"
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
                        "ref": "K2",
                        "selected": true,
                        "tabla": null,
                        "value": "2"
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
                        "ref": "K3",
                        "selected": true,
                        "tabla": null,
                        "value": "3"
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
                        "ref": "K4",
                        "selected": true,
                        "tabla": null,
                        "value": "4"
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
                        "ref": "K5",
                        "selected": true,
                        "tabla": null,
                        "value": "5"
                      }
                    ],
                    "fija": false,
                    "number": 5
                  }
                ],
                "selection": "K1:K5",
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
                  "valor": "K1"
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
                  "valor": "1"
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
                    "Customers",
                    "Products",
                    "Targets",
                    "Leads",
                    "Scratch"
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
                "value": "K1:K5 muestra 1, 2, 3, 4, 5. Excel siguió el salto entre tus dos valores: de 1 en 1."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Numerar filas"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Quieres los pares del 2 al 10 en M1:M5. ¿Qué escribes y hasta dónde arrastras?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "controlador-de-relleno",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Seleccionar una sola celda antes de arrastrar. Con solo el 1, Excel no ve ningún salto y escribe 1, 1, 1, 1, 1. Escribe dos valores y selecciona los dos."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/edicion-y-pegado/autorrelleno-y-series",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Le das a Excel el principio de una "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "serie"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " y él sigue el patrón. Es como contar de cinco en cinco después de oír 5 y 10."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Escribes 1 y 2. Al arrastrar hasta K5, Excel añade 3, 4 y 5, que van resaltados.",
          "operacion": "arrastrar hasta K5",
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "K",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "1"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "2"
                  }
                ]
              ],
              "nombre": "escribes"
            },
            {
              "columnas": [
                {
                  "nombre": "K",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "1"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "2"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "3"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "4"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "5"
                  }
                ]
              ],
              "nombre": "Excel sigue"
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
            "value": "A continuar una serie, como 1, 2, 3…, arrastrando el controlador de relleno."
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
            "value": "Quieres numerar cinco filas en Scratch. Escribir cada número es lento, y con cien filas sería un fastidio."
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
            "value": "Dos valores marcan el salto de la serie."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "El cuadrito de la esquina de la selección se arrastra."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/office/rellenar-datos-autom%C3%A1ticamente-en-celdas-de-hoja-de-c%C3%A1lculo-74e31bdd-d993-45da-aa82-35a236c5b5db",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "30 y 40: el salto es de 10."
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
            "value": "Escribe 2 en M1 y 4 en M2, selecciona M1:M2 y arrastra hasta M5. Aparecen 2, 4, 6, 8 y 10."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "controlador de relleno",
      "serie"
    ],
    "titulo": "Autorrelleno y series"
  },
  "analisis-de-datos/excel/edicion-y-pegado/buscar-y-reemplazar": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En SalesCopy reemplazas completed por done en G2:G9. ¿Cuántas celdas cambian?"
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
            "value": "Según la ayuda de Excel, el cuadro "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "Buscar y reemplazar"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (Find and Replace) cambia el texto de Buscar por el de "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "Reemplazar con"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (Replace with). "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "Reemplazar todos"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (Replace All) cambia todas las coincidencias de una vez."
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
                        "value": "Trabaja en SalesCopy, la copia de Sales, para no tocar los datos originales."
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
                        "value": "Selecciona G2:G9, los estados. Así el cambio solo afecta a esas celdas."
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
                        "value": "En Inicio, pulsa Buscar y seleccionar (Find & Select) y elige Reemplazar."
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
              "descripcion": "La pestaña Inicio elegida. Debajo, el botón Buscar y seleccionar con su lista abierta y Reemplazar elegido.",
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
                  "elegido": "Inicio",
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
                  "valor": "Buscar y seleccionar ▾"
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del botón, al pulsarlo",
                  "elegido": "Reemplazar…",
                  "en": "Drop-down list",
                  "es": "Lista desplegable",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "Buscar…",
                    "Reemplazar…",
                    "…"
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
                        "value": "Escribe cancelled en Buscar y canceled en Reemplazar con. Pulsa Reemplazar todos."
                      }
                    ],
                    "tipo": "texto"
                  }
                ]
              ],
              "start": 4
            },
            "tipo": "lista"
          },
          {
            "datos": {
              "app": {
                "acento": "#107c41",
                "columnas": "minmax(0, 1fr)",
                "id": "excel-buscar-y-reemplazar",
                "nombre": "Excel · Buscar y reemplazar",
                "plantilla": "\"titulo\" \"pestanas\" \"buscar\" \"reemplazar\" \"mas\" \"opciones\" \"botones\""
              },
              "descripcion": "El cuadro Buscar y reemplazar en su pestaña Reemplazar. Buscar dice cancelled y Reemplazar con dice canceled. Debajo, el botón Opciones >>. Abajo, el botón Reemplazar todos está elegido.",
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
                  "valor": "Buscar y reemplazar"
                },
                {
                  "activa": null,
                  "area": "pestanas",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la barra de título",
                  "elegido": "Reemplazar",
                  "en": "Dialog tabs",
                  "es": "Pestañas del cuadro",
                  "id": "pestanas-del-cuadro",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Buscar",
                    "Reemplazar"
                  ]
                },
                {
                  "activa": null,
                  "area": "buscar",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "el primer cuadro de texto",
                  "elegido": null,
                  "en": "Find what",
                  "es": "Buscar",
                  "id": "buscar",
                  "prefijo": "Buscar:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "cancelled"
                },
                {
                  "activa": null,
                  "area": "reemplazar",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del cuadro Buscar",
                  "elegido": null,
                  "en": "Replace with",
                  "es": "Reemplazar con",
                  "id": "reemplazar-con",
                  "prefijo": "Reemplazar con:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "canceled"
                },
                {
                  "activa": null,
                  "area": "mas",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de los cuadros de texto",
                  "elegido": null,
                  "en": "Options button",
                  "es": "Botón Opciones",
                  "id": "boton-opciones",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Opciones >>"
                },
                {
                  "activa": null,
                  "area": "opciones",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del botón Opciones, al desplegarlo",
                  "elegido": null,
                  "en": "Options",
                  "es": "Opciones",
                  "id": "opciones",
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
                  "elegido": "Reemplazar todos",
                  "en": "Buttons",
                  "es": "Botones",
                  "id": "botones",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Reemplazar todos",
                    "Reemplazar",
                    "Buscar todos",
                    "Buscar siguiente",
                    "Cerrar"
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
                        "value": "Excel avisa cuántos reemplazos hizo. Pulsa Aceptar en el aviso y luego Cerrar."
                      }
                    ],
                    "tipo": "texto"
                  }
                ]
              ],
              "start": 5
            },
            "tipo": "lista"
          }
        ],
        "id": "analisis-de-datos/excel/edicion-y-pegado/buscar-y-reemplazar/1",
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
              "descripcion": "Excel en la hoja SalesCopy, copia de Sales, tras pulsar Aceptar en el aviso y Cerrar. La columna status muestra completed, completed, canceled y completed; la parte visible de la selección va de G2 a G5.",
              "hoja": {
                "columns": [
                  "G"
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
                        "ref": "G1",
                        "selected": false,
                        "tabla": null,
                        "value": "status"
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
                        "selected": true,
                        "tabla": null,
                        "value": "completed"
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
                        "selected": true,
                        "tabla": null,
                        "value": "completed"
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
                        "ref": "G4",
                        "selected": true,
                        "tabla": null,
                        "value": "canceled"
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
                        "ref": "G5",
                        "selected": true,
                        "tabla": null,
                        "value": "completed"
                      }
                    ],
                    "fija": false,
                    "number": 5
                  }
                ],
                "selection": "G2:G5",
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
                  "valor": "G2"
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
                  "valor": "completed"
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
                    "Scratch"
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
                "value": "Solo G4 cambia a canceled: era la única celda con cancelled."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Uniformar estado"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En SalesCopy, la columna channel, la H, dice Store en varias celdas y quieres que diga tienda. ¿Qué seleccionas, qué escribes y cuántas celdas cambian?"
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
          "descripcion": "Excel en la hoja SalesCopy. La columna channel empieza con Online, Store, Online y Online; la maqueta muestra solo las cuatro primeras filas de pedidos.",
          "hoja": {
            "columns": [
              "H"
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
                    "selected": true,
                    "tabla": null,
                    "value": "channel"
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
                    "value": "Online"
                  }
                ],
                "fija": false,
                "number": 5
              }
            ],
            "selection": "H1",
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
              "valor": "H1"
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
              "valor": "channel"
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
                "Scratch"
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
    "ensena": "buscar-y-reemplazar",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Reemplazar un texto que también va dentro de otros. Con una sola celda seleccionada, Excel busca en toda la hoja: cambiar ana por Ana en Scratch tocaría también los correos de la columna O. Pulsa Opciones >> y marca Coincidir con el contenido de toda la celda (Match entire cell contents):"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "app": {
            "acento": "#107c41",
            "columnas": "minmax(0, 1fr)",
            "id": "excel-buscar-y-reemplazar",
            "nombre": "Excel · Buscar y reemplazar",
            "plantilla": "\"titulo\" \"pestanas\" \"buscar\" \"reemplazar\" \"mas\" \"opciones\" \"botones\""
          },
          "descripcion": "El cuadro Buscar y reemplazar con ana en Buscar y Ana en Reemplazar con, después de pulsar Opciones >>. En las opciones, resaltadas, está marcada Coincidir con el contenido de toda la celda, así que ana@example.com ya no cambia.",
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
              "valor": "Buscar y reemplazar"
            },
            {
              "activa": null,
              "area": "pestanas",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo de la barra de título",
              "elegido": "Reemplazar",
              "en": "Dialog tabs",
              "es": "Pestañas del cuadro",
              "id": "pestanas-del-cuadro",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": [
                "Buscar",
                "Reemplazar"
              ]
            },
            {
              "activa": null,
              "area": "buscar",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "el primer cuadro de texto",
              "elegido": null,
              "en": "Find what",
              "es": "Buscar",
              "id": "buscar",
              "prefijo": "Buscar:",
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": "ana"
            },
            {
              "activa": null,
              "area": "reemplazar",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo del cuadro Buscar",
              "elegido": null,
              "en": "Replace with",
              "es": "Reemplazar con",
              "id": "reemplazar-con",
              "prefijo": "Reemplazar con:",
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": "Ana"
            },
            {
              "activa": null,
              "area": "mas",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo de los cuadros de texto",
              "elegido": null,
              "en": "Options button",
              "es": "Botón Opciones",
              "id": "boton-opciones",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": false,
              "sinTipos": false,
              "valor": "Opciones <<"
            },
            {
              "activa": null,
              "area": "opciones",
              "boton": null,
              "columna": true,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo del botón Opciones, al desplegarlo",
              "elegido": null,
              "en": "Options",
              "es": "Opciones",
              "id": "opciones",
              "prefijo": null,
              "previa": false,
              "propio": true,
              "resaltada": true,
              "sinTipos": false,
              "valor": [
                "☐ Coincidir mayúsculas y minúsculas",
                "☑ Coincidir con el contenido de toda la celda"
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
                "Reemplazar todos",
                "Reemplazar",
                "Buscar todos",
                "Buscar siguiente",
                "Cerrar"
              ]
            }
          ]
        },
        "tipo": "interfaz"
      }
    ],
    "id": "analisis-de-datos/excel/edicion-y-pegado/buscar-y-reemplazar",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Dices qué texto buscar y por cuál cambiarlo, y Excel recorre las celdas por ti."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Cuatro estados de pedido. Tras reemplazar cancelled por canceled, solo cambia la tercera fila, que va resaltada.",
          "operacion": "cancelled → canceled",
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
                    "valor": "completed"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "completed"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "cancelled"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "completed"
                  }
                ]
              ],
              "nombre": "antes"
            },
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
                    "valor": "completed"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "completed"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "canceled"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "completed"
                  }
                ]
              ],
              "nombre": "después"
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
            "value": "A cambiar un texto por otro en muchas celdas a la vez."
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
            "value": "En la columna status de Sales, cancelled va con dos l. Quieres unificarlo con la grafía canceled, con una. Aquí hay ocho filas; con miles, buscar a ojo sería imposible."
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
            "value": "Reemplazar todos cambia cada coincidencia de una vez."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Seleccionar antes un rango limita dónde se cambia."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Un texto corto también aparece dentro de otros."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/office/buscar-o-reemplazar-texto-y-n%C3%BAmeros-en-una-hoja-de-c%C3%A1lculo-0e304ca5-ecef-4808-b90f-fdb42f892e90",
    "requiere": [
      "analisis-de-datos/excel/libro-hojas-y-celdas/gestion-de-hojas"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Seis: todas las de completed. G4 y G8 dicen canceled y pending, así que no cambian."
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
            "value": "Selecciona H2:H9. Escribe Store en Buscar y tienda en Reemplazar con, y pulsa Reemplazar todos. Cambian tres celdas: las de los pedidos 102, 105 y 107."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "Reemplazar con",
      "Reemplazar todos"
    ],
    "titulo": "Buscar y reemplazar"
  },
  "analisis-de-datos/excel/edicion-y-pegado/definicion": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "I2 de Sales se ve $200.00 por su formato de número. La copias y la pegas en B1 de Scratch. ¿Qué se ve en B1 y qué muestra la barra de fórmulas al hacer clic en B1?"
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
            "value": "Según la ayuda de Excel, "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "Copiar"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (Copy) marca las celdas elegidas con un borde punteado que se mueve. "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "Pegar"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (Paste) escribe la copia con su contenido y su formato. Un rango se pega con su esquina de arriba a la izquierda en la celda seleccionada. Una sola celda copiada se pega en cada celda del rango que selecciones."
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
                        "value": "En Sales, haz clic en A2, que guarda 101."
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
                        "value": "Pulsa el atajo Ctrl+C."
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
                        "value": "Haz clic en la pestaña Scratch, luego en A1, y pulsa Ctrl+V."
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
                "columnas": "minmax(4.5rem, max-content) minmax(0, 1fr)",
                "id": "excel",
                "nombre": "Excel",
                "plantilla": "\"titulo titulo\" \"cinta cinta\" \"nombre formula\" \"cuadricula cuadricula\" \"pestanas pestanas\" \"estado estado\""
              },
              "descripcion": "Excel en la hoja Scratch después de pegar. A1, seleccionada, muestra 101.",
              "hoja": {
                "columns": [
                  "A",
                  "B"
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
                        "ref": "A1",
                        "selected": true,
                        "tabla": null,
                        "value": "101"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
                        "selected": false,
                        "tabla": null,
                        "value": ""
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
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2
                  }
                ],
                "selection": "A1",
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
                  "valor": "A1"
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
                  "valor": "101"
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
                    "Customers",
                    "Products",
                    "Targets",
                    "Leads",
                    "Scratch"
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
        "id": "analisis-de-datos/excel/edicion-y-pegado/definicion/1",
        "resultado": [
          {
            "datos": [
              {
                "type": "text",
                "value": "A1 de Scratch muestra 101 y A2 de Sales sigue igual. El borde punteado sigue en Sales: puedes pegar otra vez. Pulsa la tecla Esc para quitarlo."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Copiar un valor"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Quieres en Scratch los nombres de los tres primeros clientes, que están en B2:B4 de Customers. ¿Copias y pegas tres veces?"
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
          "descripcion": "Excel en la hoja Customers. La columna name muestra Ana, Luis y Marta en B2:B4, seleccionadas; la barra de fórmulas muestra Ana, la primera.",
          "hoja": {
            "columns": [
              "B"
            ],
            "inmovilizadas": 0,
            "lista": null,
            "pestana": "Customers",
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
                    "tabla": null,
                    "value": "name"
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
                    "selected": true,
                    "tabla": null,
                    "value": "Ana"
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
                    "selected": true,
                    "tabla": null,
                    "value": "Luis"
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
                    "selected": true,
                    "tabla": null,
                    "value": "Marta"
                  }
                ],
                "fija": false,
                "number": 4
              }
            ],
            "selection": "B2:B4",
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
              "valor": "B2"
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
              "valor": "Ana"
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
              "activa": "Customers",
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
                "Customers",
                "Products",
                "Targets",
                "Leads",
                "Scratch"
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
    "ensena": "copiar-y-pegar",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Pegar sobre celdas con datos. Pegar no pregunta: escribe encima y lo que había desaparece. Si te pasa, pulsa Ctrl+Z (Deshacer, Undo) en seguida."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/edicion-y-pegado/definicion",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Copiar es como calcar: el original se queda donde está y te llevas un duplicado. Pegar es dejar ese duplicado donde eliges."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Copias A2 de Sales, que guarda 101, y queda rodeada por un borde punteado. Pegas en A1 de Scratch y aparece 101.",
          "pasos": [
            {
              "entradas": [],
              "nodos": [
                {
                  "rotulo": "A2 de Sales · 101"
                }
              ]
            },
            {
              "entradas": [
                {
                  "desde": "A2 de Sales · 101",
                  "hasta": "A2 con borde punteado",
                  "rotulo": "Copiar · Ctrl+C"
                }
              ],
              "nodos": [
                {
                  "rotulo": "A2 con borde punteado"
                }
              ]
            },
            {
              "entradas": [
                {
                  "desde": "A2 con borde punteado",
                  "hasta": "A1 de Scratch · 101",
                  "rotulo": "Pegar · Ctrl+V"
                }
              ],
              "nodos": [
                {
                  "rotulo": "A1 de Scratch · 101"
                }
              ]
            }
          ],
          "raices": [],
          "relaciones": [
            "A2 de Sales · 101 → A2 con borde punteado: Copiar · Ctrl+C",
            "A2 con borde punteado → A1 de Scratch · 101: Pegar · Ctrl+V"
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
            "value": "A copiar una celda y pegarla en otro sitio."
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
            "value": "Quieres el número del primer pedido en Scratch, tu hoja de pruebas. Escribirlo a mano es lento y puedes equivocarte. Copiar lo lleva tal cual."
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
            "value": "Ctrl+C copia; Ctrl+V pega a partir de la celda seleccionada."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Lo pegado llega con su valor y su formato."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Pegar escribe encima sin avisar."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/office/mover-o-copiar-celdas-y-contenido-de-celdas-803d65eb-6a3e-4534-8c6f-ff12d1c4139e",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "B1 se ve $200.00 y la barra de fórmulas muestra 200: llegaron el valor y el formato, y el formato solo cambia cómo se ve."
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
            "value": "No. Selecciona B2:B4: arrastra de B2 a B4 con el botón izquierdo del ratón pulsado, o escribe B2:B4 en el cuadro de nombres. Pulsa Ctrl+C, haz clic en A3 de Scratch y pulsa Ctrl+V. Los tres nombres quedan en A3:A5."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "Pegar",
      "Esc"
    ],
    "titulo": "Edición y pegado"
  },
  "analisis-de-datos/excel/edicion-y-pegado/flash-fill": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Después cambias O5 a lucia@example.com. ¿Cambia P5?"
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
            "value": "Según la ayuda de Excel, "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "Relleno rápido"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (Flash Fill) completa una columna siguiendo el patrón de los ejemplos que escribes. Se ejecuta desde la pestaña Datos. Lo que escribe son textos fijos, no una regla."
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
                        "value": "Copia B2:B6 de Leads, los correos. En Scratch, escribe O2 en el cuadro de nombres, pulsa Entrar y pega: quedan en O2:O6."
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
                        "value": "Escribe ana en P2 y luis en P3. Mientras escribes luis, Excel puede proponer el resto en gris:"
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
                "columnas": "minmax(4.5rem, max-content) minmax(0, 1fr)",
                "id": "excel",
                "nombre": "Excel",
                "plantilla": "\"titulo titulo\" \"cinta cinta\" \"nombre formula\" \"cuadricula cuadricula\" \"pestanas pestanas\" \"estado estado\""
              },
              "descripcion": "Excel en la hoja Scratch mientras escribes luis en P3. Debajo, en P4:P6, Excel propone en gris ana, eva y ana; Entrar las acepta.",
              "hoja": {
                "columns": [
                  "O",
                  "P"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Scratch",
                "propuesta": "P4:P6",
                "relleno": null,
                "rows": [
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "O1",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "P1",
                        "selected": false,
                        "tabla": null,
                        "value": ""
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
                        "ref": "O2",
                        "selected": false,
                        "tabla": null,
                        "value": "ana@example.com"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "P2",
                        "selected": false,
                        "tabla": null,
                        "value": "ana"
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
                        "ref": "O3",
                        "selected": false,
                        "tabla": null,
                        "value": "luis@example.com"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "P3",
                        "selected": true,
                        "tabla": null,
                        "value": "luis"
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
                        "ref": "O4",
                        "selected": false,
                        "tabla": null,
                        "value": "ana@example.com"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": true,
                        "ref": "P4",
                        "selected": false,
                        "tabla": null,
                        "value": "ana"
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
                        "ref": "O5",
                        "selected": false,
                        "tabla": null,
                        "value": "eva@example.com"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": true,
                        "ref": "P5",
                        "selected": false,
                        "tabla": null,
                        "value": "eva"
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
                        "ref": "O6",
                        "selected": false,
                        "tabla": null,
                        "value": "ana@example.com"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": true,
                        "ref": "P6",
                        "selected": false,
                        "tabla": null,
                        "value": "ana"
                      }
                    ],
                    "fija": false,
                    "number": 6
                  }
                ],
                "selection": "P3",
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
                  "valor": "P3"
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
                  "valor": "luis"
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
                    "Customers",
                    "Products",
                    "Targets",
                    "Leads",
                    "Scratch"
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
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Si aparece la propuesta, pulsa Entrar para aceptarla."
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
                        "value": "Si no aparece, selecciona P2:P6. En la cinta, pulsa Datos (Data) y luego Relleno rápido."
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
                "id": "excel-menu",
                "nombre": "Excel · botón de la cinta",
                "plantilla": "\"cinta\" \"boton\" \"lista\""
              },
              "descripcion": "La pestaña Datos elegida. Debajo, el botón Relleno rápido.",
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
                  "valor": "Relleno rápido"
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
        "id": "analisis-de-datos/excel/edicion-y-pegado/flash-fill/1",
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
              "descripcion": "Excel en la hoja Scratch después de aceptar con Entrar o con Relleno rápido. La columna O muestra los cinco correos y P2:P6, seleccionadas, muestran ana, luis, ana, eva y ana.",
              "hoja": {
                "columns": [
                  "O",
                  "P"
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
                        "ref": "O1",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "P1",
                        "selected": false,
                        "tabla": null,
                        "value": ""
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
                        "ref": "O2",
                        "selected": false,
                        "tabla": null,
                        "value": "ana@example.com"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "P2",
                        "selected": true,
                        "tabla": null,
                        "value": "ana"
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
                        "ref": "O3",
                        "selected": false,
                        "tabla": null,
                        "value": "luis@example.com"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "P3",
                        "selected": true,
                        "tabla": null,
                        "value": "luis"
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
                        "ref": "O4",
                        "selected": false,
                        "tabla": null,
                        "value": "ana@example.com"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "P4",
                        "selected": true,
                        "tabla": null,
                        "value": "ana"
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
                        "ref": "O5",
                        "selected": false,
                        "tabla": null,
                        "value": "eva@example.com"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "P5",
                        "selected": true,
                        "tabla": null,
                        "value": "eva"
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
                        "ref": "O6",
                        "selected": false,
                        "tabla": null,
                        "value": "ana@example.com"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "P6",
                        "selected": true,
                        "tabla": null,
                        "value": "ana"
                      }
                    ],
                    "fija": false,
                    "number": 6
                  }
                ],
                "selection": "P2:P6",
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
                  "valor": "P2"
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
                  "valor": "ana"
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
                    "Customers",
                    "Products",
                    "Targets",
                    "Leads",
                    "Scratch"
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
                "value": "P4:P6 se llenan con ana, eva y ana: lo que va antes de @ en cada correo."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Extraer usuario de correo"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En R2:R6 de Scratch pegas los nombres de Customers. Quieres sus iniciales en S2:S6. ¿Qué escribes y qué haces después?"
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
          "descripcion": "Excel en la hoja Scratch. R2:R6 muestran Ana, Luis, Marta, Leo y Eva; la columna S está vacía y S2 seleccionada.",
          "hoja": {
            "columns": [
              "R",
              "S"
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
                    "ref": "R1",
                    "selected": false,
                    "tabla": null,
                    "value": ""
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "S1",
                    "selected": false,
                    "tabla": null,
                    "value": ""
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
                    "ref": "R2",
                    "selected": false,
                    "tabla": null,
                    "value": "Ana"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "S2",
                    "selected": true,
                    "tabla": null,
                    "value": ""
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
                    "ref": "R3",
                    "selected": false,
                    "tabla": null,
                    "value": "Luis"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "S3",
                    "selected": false,
                    "tabla": null,
                    "value": ""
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
                    "ref": "R4",
                    "selected": false,
                    "tabla": null,
                    "value": "Marta"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "S4",
                    "selected": false,
                    "tabla": null,
                    "value": ""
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
                    "ref": "R5",
                    "selected": false,
                    "tabla": null,
                    "value": "Leo"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "S5",
                    "selected": false,
                    "tabla": null,
                    "value": ""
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
                    "ref": "R6",
                    "selected": false,
                    "tabla": null,
                    "value": "Eva"
                  },
                  {
                    "filtrada": false,
                    "lista": false,
                    "propuesta": false,
                    "ref": "S6",
                    "selected": false,
                    "tabla": null,
                    "value": ""
                  }
                ],
                "fija": false,
                "number": 6
              }
            ],
            "selection": "S2",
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
              "valor": "S2"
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
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": ""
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
                "Customers",
                "Products",
                "Targets",
                "Leads",
                "Scratch"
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
    "ensena": "relleno-rapido",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Dar por bueno el resultado sin mirarlo. Relleno rápido deduce una regla y puede equivocarse con un texto distinto, como un correo con punto o guion. Revisa cada fila."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/edicion-y-pegado/flash-fill",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Le muestras a Excel el resultado de dos filas y él deduce la regla para las demás. Es como alguien que te ve hacerlo dos veces y sigue solo."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Escribes ana y luis junto a sus correos. Relleno rápido completa los dos usuarios que faltan, ana y eva, que van resaltados.",
          "operacion": "seguir el patrón",
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "correo",
                  "resaltada": false
                },
                {
                  "nombre": "usuario",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "ana@example.com"
                  },
                  {
                    "resaltada": false,
                    "valor": "ana"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "luis@example.com"
                  },
                  {
                    "resaltada": false,
                    "valor": "luis"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "ana@example.com"
                  },
                  {
                    "resaltada": false,
                    "valor": ""
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "eva@example.com"
                  },
                  {
                    "resaltada": false,
                    "valor": ""
                  }
                ]
              ],
              "nombre": "escribes"
            },
            {
              "columnas": [
                {
                  "nombre": "usuario",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "ana"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "luis"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "ana"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "eva"
                  }
                ]
              ],
              "nombre": "Relleno rápido"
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
            "value": "A sacar una parte de cada texto escribiendo solo un par de ejemplos."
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
            "value": "Leads guarda correos como ana@example.com. Quieres solo el usuario, lo que va antes de @. Son cinco correos, pero podrían ser quinientos."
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
            "value": "Un par de ejemplos suele bastar para mostrar el patrón."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Lo que escribe son textos fijos."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Se revisa fila por fila."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/office/usar-relleno-r%C3%A1pido-en-excel-3f9bcf1e-db93-4890-94a0-1578341f73f7",
    "requiere": [
      "analisis-de-datos/excel/edicion-y-pegado/definicion"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "No: P5 sigue diciendo eva, porque Relleno rápido escribió textos fijos. Para corregirlo, borra P4:P6 (selecciónalas y pulsa Supr) y vuelve a ejecutarlo."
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
            "value": "Escribe A en S2 y L en S3. Acepta la propuesta en gris con Entrar o elige Datos > Relleno rápido. Aparecen M, L y E en S4:S6."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "Relleno rápido"
    ],
    "titulo": "Relleno rápido"
  },
  "analisis-de-datos/excel/edicion-y-pegado/pegado-especial": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Escribe 50 en D1 de Scratch. Copias I2 otra vez y la pegas en D1 con Formatos. ¿Qué se ve en D1?"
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
            "value": "Según la ayuda de Excel, "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "Pegado especial"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (Paste Special) elige qué parte de lo copiado se pega. Valores (Values) pega solo el contenido, y la celda de destino conserva su formato. Formatos (Formats) pega solo el formato de celda."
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
                        "value": "En Sales, haz clic en I2 y pulsa Ctrl+C."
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
                        "value": "En Scratch, haz clic en C1, una celda vacía."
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
                        "value": "En Inicio, pulsa la flecha ▾ de Pegar. En Excel, esa lista muestra iconos y su nombre aparece al pasar el ratón; la maqueta escribe los nombres. Elige el último, Pegado especial, que abre un cuadro con todas las opciones."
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
              "descripcion": "La pestaña Inicio elegida. Debajo, el botón Pegar con su lista abierta, con el nombre de cada icono; al final, Pegado especial está elegido.",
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
                  "elegido": "Inicio",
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
                  "valor": "Pegar ▾"
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del botón, al pulsarlo",
                  "elegido": "Pegado especial…",
                  "en": "Drop-down list",
                  "es": "Lista desplegable",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "Pegar",
                    "Valores",
                    "Formatos",
                    "…",
                    "Pegado especial…"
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
                        "value": "En la lista Pegar del cuadro, elige Valores y pulsa Aceptar."
                      }
                    ],
                    "tipo": "texto"
                  }
                ]
              ],
              "start": 4
            },
            "tipo": "lista"
          },
          {
            "datos": {
              "app": {
                "acento": "#107c41",
                "columnas": "minmax(0, 1fr)",
                "id": "excel-pegado-especial",
                "nombre": "Excel · Pegado especial",
                "plantilla": "\"titulo\" \"lista\" \"casilla\" \"botones\""
              },
              "descripcion": "El cuadro Pegado especial. La lista Pegar muestra Todo, Fórmulas, Valores, Formatos y más opciones; Valores está elegido. Debajo, una casilla sin marcar y los botones Aceptar y Cancelar.",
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
                  "valor": "Pegado especial"
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en el centro del cuadro",
                  "elegido": "Valores",
                  "en": "Paste",
                  "es": "Pegar",
                  "id": "pegar",
                  "prefijo": "Pegar",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "Todo",
                    "Fórmulas",
                    "Valores",
                    "Formatos",
                    "Comentarios y notas",
                    "Validación",
                    "…"
                  ]
                },
                {
                  "activa": null,
                  "area": "casilla",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la lista",
                  "elegido": null,
                  "en": "Transpose",
                  "es": "Transponer",
                  "id": "transponer",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "☐ Transponer"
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
          }
        ],
        "id": "analisis-de-datos/excel/edicion-y-pegado/pegado-especial/1",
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
              "descripcion": "Excel en la hoja Scratch. C1, seleccionada, muestra 200 sin el signo $.",
              "hoja": {
                "columns": [
                  "C",
                  "D"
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
                        "ref": "C1",
                        "selected": true,
                        "tabla": null,
                        "value": "200"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D1",
                        "selected": false,
                        "tabla": null,
                        "value": ""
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
                        "ref": "C2",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D2",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2
                  }
                ],
                "selection": "C1",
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
                  "valor": "200"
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
                    "Customers",
                    "Products",
                    "Targets",
                    "Leads",
                    "Scratch"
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
                "value": "C1 muestra 200, sin $: llegó el valor y C1 conserva su formato General."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Pegar solo el valor"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En E1:E3 de Scratch escribes 10, 20 y 30, sin formato. Quieres que se vean en Moneda, como I2 de Sales, sin cambiar sus números. ¿Qué copias y cómo pegas?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "pegado-especial",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Esperar que Valores conserve el aspecto. Valores no lleva el formato: en una celda vacía, un importe en Moneda llega sin $ y un 25% llega como 0.25."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/edicion-y-pegado/pegado-especial",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una celda guarda dos cosas por separado: lo que vale y cómo se ve. Pegado especial te deja elegir cuál llevarte."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "I2 guarda 200 con formato Moneda y se ve $200.00. C1 estaba vacía, con formato General. Tras pegar con Valores, guarda 200, conserva General, resaltado, y se ve 200.",
          "operacion": "Pegado especial · Valores",
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "valor",
                  "resaltada": false
                },
                {
                  "nombre": "formato",
                  "resaltada": false
                },
                {
                  "nombre": "se ve",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "200"
                  },
                  {
                    "resaltada": false,
                    "valor": "Moneda"
                  },
                  {
                    "resaltada": false,
                    "valor": "$200.00"
                  }
                ]
              ],
              "nombre": "I2 de Sales"
            },
            {
              "columnas": [
                {
                  "nombre": "valor",
                  "resaltada": false
                },
                {
                  "nombre": "formato",
                  "resaltada": true
                },
                {
                  "nombre": "se ve",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "200"
                  },
                  {
                    "resaltada": true,
                    "valor": "General"
                  },
                  {
                    "resaltada": false,
                    "valor": "200"
                  }
                ]
              ],
              "nombre": "C1 de Scratch"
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
            "value": "A pegar solo una parte de lo copiado: el valor o el formato."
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
            "value": "I2 de Sales se ve $200.00. Quieres solo el número, 200, para darle otro formato en Scratch. Pegar normal llevaría también el formato Moneda."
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
            "value": "Pegado especial elige qué parte se pega."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Valores no lleva el formato; Formatos no lleva el valor."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/office/pegar-opciones-8ea795b0-87cd-46af-9b59-ed4d8b1669ad",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "$50.00: llega el formato Moneda y D1 conserva su valor, 50."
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
            "value": "Copia I2, selecciona E1:E3 y elige Pegado especial > Formatos. Copiaste una sola celda, así que su formato llega a las tres: se ven $10.00, $20.00 y $30.00."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "Pegado especial"
    ],
    "titulo": "Pegado especial"
  },
  "analisis-de-datos/excel/edicion-y-pegado/transponer": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Transpones un rango de 2 filas y 5 columnas. ¿Cuántas filas y columnas ocupa la copia?"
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
            "value": "Según la ayuda de Excel, "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "Transponer"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (Transpose) pega en columnas los datos que estaban en filas, y al revés. La copia es nueva: si borras el original, sigue igual."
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
                        "value": "En Sales, selecciona A1:C1 y pulsa Ctrl+C."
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
                        "value": "En Scratch, haz clic en G1."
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
                        "value": "En Inicio, pulsa la flecha ▾ de Pegar. Pasa el ratón por sus iconos hasta leer Transponer y haz clic; la maqueta escribe los nombres."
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
              "descripcion": "La pestaña Inicio elegida. Debajo, el botón Pegar con su lista abierta, con el nombre de cada icono, y Transponer elegido.",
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
                  "elegido": "Inicio",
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
                  "valor": "Pegar ▾"
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del botón, al pulsarlo",
                  "elegido": "Transponer",
                  "en": "Drop-down list",
                  "es": "Lista desplegable",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "Pegar",
                    "Valores",
                    "Transponer",
                    "…",
                    "Pegado especial…"
                  ]
                }
              ]
            },
            "tipo": "interfaz"
          }
        ],
        "id": "analisis-de-datos/excel/edicion-y-pegado/transponer/1",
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
              "descripcion": "Excel en la hoja Scratch. G1:G3, seleccionadas, muestran order_id, order_date y customer_id, uno debajo de otro.",
              "hoja": {
                "columns": [
                  "G",
                  "H"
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
                        "ref": "G1",
                        "selected": true,
                        "tabla": null,
                        "value": "order_id"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "H1",
                        "selected": false,
                        "tabla": null,
                        "value": ""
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
                        "selected": true,
                        "tabla": null,
                        "value": "order_date"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "H2",
                        "selected": false,
                        "tabla": null,
                        "value": ""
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
                        "selected": true,
                        "tabla": null,
                        "value": "customer_id"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "H3",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 3
                  }
                ],
                "selection": "G1:G3",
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
                  "valor": "order_id"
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
                    "Customers",
                    "Products",
                    "Targets",
                    "Leads",
                    "Scratch"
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
                "value": "Los tres encabezados quedan en G1:G3, y la columna H queda libre para tus notas."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Convertir encabezados en lista"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Los cuatro encabezados de Products están en A1:D1: product_id, product_name, category y price. Los quieres en una columna de Scratch, empezando en I1. ¿Qué copias y qué celdas ocupa el resultado?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "transponer",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Pegar transpuesto sobre celdas con datos. La copia escribe encima de lo que haya. Elige un sitio con espacio libre."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/edicion-y-pegado/transponer",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Transponer es girar la tabla: la primera fila pasa a ser la primera columna."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Tres encabezados en una fila, en A1, B1 y C1. Después de pegar con Transponer en G1 quedan en una columna, en G1, G2 y G3.",
          "operacion": "pegar con Transponer",
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "A",
                  "resaltada": false
                },
                {
                  "nombre": "B",
                  "resaltada": false
                },
                {
                  "nombre": "C",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "order_id"
                  },
                  {
                    "resaltada": false,
                    "valor": "order_date"
                  },
                  {
                    "resaltada": false,
                    "valor": "customer_id"
                  }
                ]
              ],
              "nombre": "fila 1 de Sales"
            },
            {
              "columnas": [
                {
                  "nombre": "G",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "order_id"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "order_date"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "customer_id"
                  }
                ]
              ],
              "nombre": "columna G de Scratch"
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
            "value": "A girar un rango: lo que va en una fila pasa a una columna, y al revés."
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
            "value": "Los encabezados de Sales van en una fila: order_id, order_date, customer_id… Quieres anotarlos en Scratch uno debajo de otro, para escribir al lado qué significa cada uno."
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
            "value": "Transponer cambia filas por columnas."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Es una opción de pegar, como Valores."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/office/transponer-girar-datos-de-filas-a-columnas-o-viceversa-3419f2e3-beab-4318-aae5-d0f862209744",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "5 filas y 2 columnas: cada fila pasa a ser una columna."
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
            "value": "Copia A1:D1 de Products, haz clic en I1 de Scratch y pega con Transponer. Ocupa I1:I4."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "Transponer"
    ],
    "titulo": "Transponer"
  }
};

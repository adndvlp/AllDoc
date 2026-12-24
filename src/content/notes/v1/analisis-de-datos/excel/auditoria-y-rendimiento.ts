// Generado por npm run content:generate. Edita las fuentes Markdown.
import type {Note} from '../../../../authoring/contracts.ts';
export const notes: Record<string, Note> = {
  "analisis-de-datos/excel/auditoria-y-rendimiento/calculo-automatico-y-manual": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Imagina, sin tocar la hoja, que con cálculo manual cambias dos celdas de la factura: B5 pasa de 1 a 2 horas y B7, de 10% a 20%. ¿Qué total muestra D8 antes de pulsar Calcular ahora? ¿Y después?"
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
            "value": "Excel tiene dos maneras principales de trabajar:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "items": [
            [
              {
                "datos": [
                  {
                    "children": [
                      {
                        "type": "text",
                        "value": "Cálculo automático"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " (Automatic): cuando cambias una celda, vuelve a calcular las fórmulas que dependen de ella. Es lo normal."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "children": [
                      {
                        "type": "text",
                        "value": "Cálculo manual"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " (Manual): espera. Los resultados viejos se quedan en la hoja hasta que pulsas "
                  },
                  {
                    "children": [
                      {
                        "type": "text",
                        "value": "Calcular ahora"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " (Calculate Now) o la tecla F9, o hasta que guardas el libro. En las versiones más nuevas, además, los resultados viejos aparecen tachados."
                  }
                ],
                "tipo": "texto"
              }
            ]
          ],
          "start": null
        },
        "tipo": "lista"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Se elige con el botón Opciones de cálculo (Calculation Options), en la pestaña Fórmulas (Formulas), en el bloque Cálculo (Calculation). Calcular ahora está al lado."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "El modo manual existe por los libros muy grandes, en los que cada cambio tarda varios segundos. En ellos conviene hacer todos los cambios y calcular una vez."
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
                        "value": "Abre taller.xlsx en la hoja Factura. En la pestaña Fórmulas, pulsa Opciones de cálculo y elige Manual."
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
              "descripcion": "La pestaña Fórmulas elegida. Debajo, el botón Opciones de cálculo con su lista abierta: Automático, otra opción y Manual, que está elegida.",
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
                  "elegido": "Fórmulas",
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
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Opciones de cálculo ▾"
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del botón, al pulsarlo",
                  "elegido": "Manual",
                  "en": "Drop-down list",
                  "es": "Lista desplegable",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "Automático",
                    "…",
                    "Manual"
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
                "value": "La opción del medio no la necesitas aquí."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En B2 escribe 3 en lugar de 2 y pulsa Entrar. Vuelve a seleccionar B2."
                      }
                    ],
                    "tipo": "texto"
                  }
                ]
              ],
              "start": 2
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
              "descripcion": "La hoja Factura con cálculo manual. B2, seleccionada, ya dice 3 horas, pero el importe de los frenos sigue en 40, la suma en 140, el impuesto en 14 y el total en 154. Abajo, la barra de estado dice Calcular.",
              "hoja": {
                "columns": [
                  "A",
                  "B",
                  "C",
                  "D"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Factura",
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
                        "value": "trabajo"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
                        "selected": false,
                        "tabla": null,
                        "value": "horas"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C1",
                        "selected": false,
                        "tabla": null,
                        "value": "precio"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D1",
                        "selected": false,
                        "tabla": null,
                        "value": "importe"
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
                        "value": "frenos"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2",
                        "selected": true,
                        "tabla": null,
                        "value": "3"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C2",
                        "selected": false,
                        "tabla": null,
                        "value": "20"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D2",
                        "selected": false,
                        "tabla": null,
                        "value": "40"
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
                        "value": "ruedas"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": null,
                        "value": "1"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C3",
                        "selected": false,
                        "tabla": null,
                        "value": "20"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D3",
                        "selected": false,
                        "tabla": null,
                        "value": "20"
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
                        "value": "pintura"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
                        "selected": false,
                        "tabla": null,
                        "value": "3"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C4",
                        "selected": false,
                        "tabla": null,
                        "value": "20"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D4",
                        "selected": false,
                        "tabla": null,
                        "value": "60"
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
                        "value": "cadena"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B5",
                        "selected": false,
                        "tabla": null,
                        "value": "1"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C5",
                        "selected": false,
                        "tabla": null,
                        "value": "20"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D5",
                        "selected": false,
                        "tabla": null,
                        "value": "20"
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
                        "value": "suma"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B6",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C6",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D6",
                        "selected": false,
                        "tabla": null,
                        "value": "140"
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
                        "value": "impuesto"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B7",
                        "selected": false,
                        "tabla": null,
                        "value": "10%"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C7",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D7",
                        "selected": false,
                        "tabla": null,
                        "value": "14"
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
                        "value": "total"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B8",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C8",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D8",
                        "selected": false,
                        "tabla": null,
                        "value": "154"
                      }
                    ],
                    "fija": false,
                    "number": 8
                  }
                ],
                "selection": "B2",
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
                  "valor": "taller.xlsx - Excel"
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
                  "valor": "3"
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
                  "activa": "Factura",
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
                    "Factura",
                    "Piezas"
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
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "Calcular"
                }
              ]
            },
            "tipo": "interfaz"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "La fila 2 dice 3 horas a 20 y un importe de 40. La hoja se contradice. Abajo, en la barra de estado, está la pista: Calcular (Calculate)."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Pulsa Calcular ahora."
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
        "id": "analisis-de-datos/excel/auditoria-y-rendimiento/calculo-automatico-y-manual/1",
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
              "descripcion": "La hoja Factura después de pulsar Calcular ahora. Frenos, 3 horas a 20, importe 60. La suma es 160, el impuesto 16 y el total 176.",
              "hoja": {
                "columns": [
                  "A",
                  "B",
                  "C",
                  "D"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Factura",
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
                        "value": "trabajo"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
                        "selected": false,
                        "tabla": null,
                        "value": "horas"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C1",
                        "selected": false,
                        "tabla": null,
                        "value": "precio"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D1",
                        "selected": false,
                        "tabla": null,
                        "value": "importe"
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
                        "value": "frenos"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2",
                        "selected": true,
                        "tabla": null,
                        "value": "3"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C2",
                        "selected": false,
                        "tabla": null,
                        "value": "20"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D2",
                        "selected": false,
                        "tabla": null,
                        "value": "60"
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
                        "value": "ruedas"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": null,
                        "value": "1"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C3",
                        "selected": false,
                        "tabla": null,
                        "value": "20"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D3",
                        "selected": false,
                        "tabla": null,
                        "value": "20"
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
                        "value": "pintura"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
                        "selected": false,
                        "tabla": null,
                        "value": "3"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C4",
                        "selected": false,
                        "tabla": null,
                        "value": "20"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D4",
                        "selected": false,
                        "tabla": null,
                        "value": "60"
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
                        "value": "cadena"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B5",
                        "selected": false,
                        "tabla": null,
                        "value": "1"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C5",
                        "selected": false,
                        "tabla": null,
                        "value": "20"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D5",
                        "selected": false,
                        "tabla": null,
                        "value": "20"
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
                        "value": "suma"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B6",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C6",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D6",
                        "selected": false,
                        "tabla": null,
                        "value": "160"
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
                        "value": "impuesto"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B7",
                        "selected": false,
                        "tabla": null,
                        "value": "10%"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C7",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D7",
                        "selected": false,
                        "tabla": null,
                        "value": "16"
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
                        "value": "total"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B8",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C8",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D8",
                        "selected": false,
                        "tabla": null,
                        "value": "176"
                      }
                    ],
                    "fija": false,
                    "number": 8
                  }
                ],
                "selection": "B2",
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
                  "valor": "taller.xlsx - Excel"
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
                  "valor": "3"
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
                  "activa": "Factura",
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
                    "Factura",
                    "Piezas"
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
                  "propio": true,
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
                "value": "Ahora sí: 60, 160, 16 y 176. Si en la fila 9 tienes la mitad, también cambia: de 77 a 88."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Deja todo como estaba. Escribe 2 en B2: el total sigue en 176. Ahora vuelve a Opciones de cálculo y elige Automático: Excel calcula lo que estaba pendiente y el total vuelve a 154. Guarda el libro."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Probar el cálculo manual"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Un libro está en cálculo manual. A1 contiene 10, B1 contiene "
          },
          {
            "type": "inlineCode",
            "value": "=A1*2"
          },
          {
            "type": "text",
            "value": " y C1, "
          },
          {
            "type": "inlineCode",
            "value": "=B1+5"
          },
          {
            "type": "text",
            "value": ". Ahora muestran 10, 20 y 25. Hazlo en papel."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "items": [
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Cambias A1 a 30. ¿Qué muestran B1 y C1?"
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
                    "value": "Pulsas F9. ¿Qué muestran?"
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
                    "value": "Cambias A1 a 50 y eliges Automático. ¿Qué muestran?"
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
                    "value": "Alguien imprime la hoja después del paso 1. ¿Qué problema tiene ese papel?"
                  }
                ],
                "tipo": "texto"
              }
            ]
          ],
          "start": 1
        },
        "tipo": "lista"
      }
    ],
    "ensena": "modo-de-calculo",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Volver a escribir una fórmula que está bien porque su número no se mueve. Con cálculo manual, al escribirla se calcula esa celda y parece arreglada, pero las demás siguen viejas."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Lo que confunde es que tú no elegiste el modo manual. Excel usa el mismo modo para todos los libros abiertos y lo toma del primero que abres. Si ese libro se guardó en manual, los demás quedan igual. Mira Opciones de cálculo y vuelve a Automático."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/auditoria-y-rendimiento/calculo-automatico-y-manual",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En la cancha del barrio, el marcador lo cambia una persona a mano:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "El partido. En el minuto 10 van 1 gol y el marcador dice 1. En el 30 van 2 goles y el marcador dice 1. En el 45 van 2 goles y el marcador dice 2. Está resaltado el minuto 30.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "minuto",
                  "resaltada": false
                },
                {
                  "nombre": "goles",
                  "resaltada": false
                },
                {
                  "nombre": "marcador",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "10"
                  },
                  {
                    "resaltada": false,
                    "valor": "1"
                  },
                  {
                    "resaltada": false,
                    "valor": "1"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "30"
                  },
                  {
                    "resaltada": true,
                    "valor": "2"
                  },
                  {
                    "resaltada": true,
                    "valor": "1"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "45"
                  },
                  {
                    "resaltada": false,
                    "valor": "2"
                  },
                  {
                    "resaltada": false,
                    "valor": "2"
                  }
                ]
              ],
              "nombre": "el partido"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "En el minuto 30 el marcador no está roto. Dice lo que era verdad antes del segundo gol, y seguirá así hasta que alguien lo cambie."
          }
        ],
        "tipo": "texto"
      }
    ],
    "nota": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En algunas laptops, F9 cambia el volumen o el brillo. Mantén pulsada la tecla de función (Fn) y después F9, o usa el botón."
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
            "value": "A saber si Excel calcula solo o está esperando a que se lo pidas."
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
            "value": "El taller corrige las horas de los frenos. Escribes el número nuevo y el total no se mueve. La fórmula está bien. Nadie la ha vuelto a calcular."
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
            "value": "Antes de leer un total en un libro que no es tuyo, mira la barra de estado."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Quien pone el modo manual tiene que quitarlo al terminar."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/Excel/change-formula-recalculation-iteration-or-precision-in-excel",
    "requiere": [
      "analisis-de-datos/excel/auditoria-y-rendimiento/definicion",
      "analisis-de-datos/excel/auditoria-y-rendimiento/precedentes-y-dependientes"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Antes, 154, el mismo de siempre. Después, 192: el importe de la cadena sube a 40, la suma a 160 y el impuesto a 32. Basta pulsar una vez para los dos cambios."
          }
        ],
        "tipo": "texto"
      }
    ],
    "solucion": [
      {
        "datos": {
          "items": [
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "B1 sigue en 20 y C1, en 25."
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
                    "value": "B1 muestra 60 y C1, 65."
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
                    "value": "B1 muestra 100 y C1, 105. En automático, Excel calcula lo que estaba pendiente."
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
                    "value": "Dice que el doble de 30 es 20. Los números de una misma hoja no corresponden al mismo momento."
                  }
                ],
                "tipo": "texto"
              }
            ]
          ],
          "start": 1
        },
        "tipo": "lista"
      }
    ],
    "terminos": [
      "cálculo automático",
      "cálculo manual",
      "Calcular ahora"
    ],
    "titulo": "Cálculo automático y manual"
  },
  "analisis-de-datos/excel/auditoria-y-rendimiento/calculos-repetidos": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Esta fórmula descuenta el 20% si la suma de la factura pasa de 120:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "code": "=IF(SUM(D2:D5)>120,SUM(D2:D5)*0.8,SUM(D2:D5))",
          "language": "excel",
          "probar": false
        },
        "tipo": "codigo"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Cuántas veces está escrita la misma suma? Escribe la fórmula de nuevo usando D6. ¿Cuánto da?"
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
            "value": "Hay un "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "cálculo repetido"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (repeated calculation) cuando Excel hace varias veces la misma operación con las mismas celdas. Puede pasar entre fórmulas distintas o dentro de una sola."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Se arregla con una "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "celda auxiliar"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (helper cell): una celda que hace esa operación una vez. Las fórmulas leen su resultado."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Se gana de dos maneras. Excel trabaja menos, y si la cuenta estaba mal, la corriges en un solo sitio."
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
                        "value": "Abre taller.xlsx en la hoja Factura. En E1 escribe parte y en E2, esta fórmula. Pulsa Entrar."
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
              "code": "=D2/SUM(D$2:D$5)",
              "language": "excel",
              "probar": false
            },
            "tipo": "codigo"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "SUM suma los cuatro importes, y D2 se divide entre esa suma. El signo "
              },
              {
                "type": "inlineCode",
                "value": "$"
              },
              {
                "type": "text",
                "value": " delante del número fija las filas: al copiar hacia abajo, la suma no se mueve."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Selecciona E2 y arrastra el controlador de relleno, el cuadrito de su esquina, hasta E5. Con las cuatro celdas seleccionadas, pulsa el botón % (Estilo porcentual, en la pestaña Inicio; en inglés, Percent Style, en Home)."
                      }
                    ],
                    "tipo": "texto"
                  }
                ]
              ],
              "start": 2
            },
            "tipo": "lista"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Funciona. Si Excel dibuja triángulos verdes, déjalos: D6 es la suma y no debe entrar en el rango."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Pero cada una de las cuatro fórmulas suma los cuatro importes: 16 celdas sumadas. Y D6 ya tiene esa suma."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Cambia E2 por esta fórmula, pulsa Entrar y arrastra otra vez desde E2 hasta E5. Vuelve a seleccionar E2."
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
              "code": "=D2/D$6",
              "language": "excel",
              "probar": false
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/auditoria-y-rendimiento/calculos-repetidos/1",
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
              "descripcion": "La hoja Factura con la columna parte. Frenos 29%, ruedas 14%, pintura 43% y cadena 14%. La suma de los importes, en D6, es 140. E2 está seleccionada y su fórmula es =D2/D$6.",
              "hoja": {
                "columns": [
                  "A",
                  "B",
                  "C",
                  "D",
                  "E"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Factura",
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
                        "value": "trabajo"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
                        "selected": false,
                        "tabla": null,
                        "value": "horas"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C1",
                        "selected": false,
                        "tabla": null,
                        "value": "precio"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D1",
                        "selected": false,
                        "tabla": null,
                        "value": "importe"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "E1",
                        "selected": false,
                        "tabla": null,
                        "value": "parte"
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
                        "value": "frenos"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2",
                        "selected": false,
                        "tabla": null,
                        "value": "2"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C2",
                        "selected": false,
                        "tabla": null,
                        "value": "20"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D2",
                        "selected": false,
                        "tabla": null,
                        "value": "40"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "E2",
                        "selected": true,
                        "tabla": null,
                        "value": "29%"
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
                        "value": "ruedas"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": null,
                        "value": "1"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C3",
                        "selected": false,
                        "tabla": null,
                        "value": "20"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D3",
                        "selected": false,
                        "tabla": null,
                        "value": "20"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "E3",
                        "selected": false,
                        "tabla": null,
                        "value": "14%"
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
                        "value": "pintura"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
                        "selected": false,
                        "tabla": null,
                        "value": "3"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C4",
                        "selected": false,
                        "tabla": null,
                        "value": "20"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D4",
                        "selected": false,
                        "tabla": null,
                        "value": "60"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "E4",
                        "selected": false,
                        "tabla": null,
                        "value": "43%"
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
                        "value": "cadena"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B5",
                        "selected": false,
                        "tabla": null,
                        "value": "1"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C5",
                        "selected": false,
                        "tabla": null,
                        "value": "20"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D5",
                        "selected": false,
                        "tabla": null,
                        "value": "20"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "E5",
                        "selected": false,
                        "tabla": null,
                        "value": "14%"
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
                        "value": "suma"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B6",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C6",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D6",
                        "selected": false,
                        "tabla": null,
                        "value": "140"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "E6",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 6
                  }
                ],
                "selection": "E2",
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
                  "valor": "taller.xlsx - Excel"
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
                  "valor": "E2"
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
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "=D2/D$6"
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
                  "activa": "Factura",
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
                    "Factura",
                    "Piezas",
                    "Sorteo"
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
                "value": "Los porcentajes son los mismos. Ahora la suma se hace una vez, en D6, y las cuatro fórmulas la leen. D6 es la celda auxiliar, y ya la tenías. Guarda el libro."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Con pocas filas no se nota. Con muchas, sí:"
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": {
              "descripcion": "Celdas que se suman según el número de filas. Con 4 filas, 16 si suma cada fórmula y 4 si se suma una vez. Con 1000 filas, un millón frente a 1000. Con 10000 filas, cien millones frente a 10000.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "filas",
                      "resaltada": false
                    },
                    {
                      "nombre": "cada fórmula",
                      "resaltada": false
                    },
                    {
                      "nombre": "una vez",
                      "resaltada": false
                    }
                  ],
                  "filas": [
                    [
                      {
                        "resaltada": false,
                        "valor": "4"
                      },
                      {
                        "resaltada": false,
                        "valor": "16"
                      },
                      {
                        "resaltada": false,
                        "valor": "4"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "1000"
                      },
                      {
                        "resaltada": false,
                        "valor": "1000000"
                      },
                      {
                        "resaltada": false,
                        "valor": "1000"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "10000"
                      },
                      {
                        "resaltada": false,
                        "valor": "100000000"
                      },
                      {
                        "resaltada": false,
                        "valor": "10000"
                      }
                    ]
                  ],
                  "nombre": "celdas sumadas"
                }
              ]
            },
            "tipo": "datos"
          }
        ],
        "titulo": "Calcular la parte de cada trabajo"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Alguien ahorra durante cinco días y quiere ver cuánto lleva cada día. Hazlo en papel."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "El ahorro, desde la fila 2. Día 1, guarda 3, =SUM(B$2:B2). Día 2, 5, =SUM(B$2:B3). Día 3, 2, =SUM(B$2:B4). Día 4, 4, =SUM(B$2:B5). Día 5, 6, =SUM(B$2:B6).",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "día",
                  "resaltada": false
                },
                {
                  "nombre": "guarda",
                  "resaltada": false
                },
                {
                  "nombre": "lleva",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "1"
                  },
                  {
                    "resaltada": false,
                    "valor": "3"
                  },
                  {
                    "resaltada": false,
                    "valor": "=SUM(B$2:B2)"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "2"
                  },
                  {
                    "resaltada": false,
                    "valor": "5"
                  },
                  {
                    "resaltada": false,
                    "valor": "=SUM(B$2:B3)"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "3"
                  },
                  {
                    "resaltada": false,
                    "valor": "2"
                  },
                  {
                    "resaltada": false,
                    "valor": "=SUM(B$2:B4)"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "4"
                  },
                  {
                    "resaltada": false,
                    "valor": "4"
                  },
                  {
                    "resaltada": false,
                    "valor": "=SUM(B$2:B5)"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "5"
                  },
                  {
                    "resaltada": false,
                    "valor": "6"
                  },
                  {
                    "resaltada": false,
                    "valor": "=SUM(B$2:B6)"
                  }
                ]
              ],
              "nombre": "ahorro"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": {
          "items": [
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "¿Qué muestra cada fórmula de la columna «lleva»?"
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
                    "value": "¿Cuántas celdas suman entre las cinco?"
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
                    "value": "La columna «lleva» es la C. ¿Qué fórmula pondrías en C3 para aprovechar lo que ya calculó C2? ¿Cuántas celdas lee?"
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
                    "value": "Con esa idea, ¿cuántas celdas leerían las fórmulas de los días 2 a 5?"
                  }
                ],
                "tipo": "texto"
              }
            ]
          ],
          "start": 1
        },
        "tipo": "lista"
      }
    ],
    "ensena": "calculo-repetido",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Escribir el número para que Excel no trabaje: "
          },
          {
            "type": "inlineCode",
            "value": "=D2/140"
          },
          {
            "type": "text",
            "value": ". Hoy da 29%, igual que las otras."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Imagina, sin tocar la hoja, que la pintura pasa de 3 a 6 horas. La suma sube a 200, y los frenos deberían ser el 20%. La fórmula sigue dividiendo entre 140 y dice 29%."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La causa: 140 era el resultado de una cuenta, y al escribirlo a mano dejó de actualizarse. Lee la celda auxiliar en lugar de copiar su número."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/auditoria-y-rendimiento/calculos-repetidos",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En una fiesta hay 8 personas y todas quieren saber cuántas son."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Dos maneras de contar a 8 personas. Si cuenta cada persona, se cuenta 8 veces y son 64 cabezas contadas. Si cuenta una y lo dice, se cuenta 1 vez y son 8 cabezas. Está resaltada la segunda.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "quién cuenta",
                  "resaltada": false
                },
                {
                  "nombre": "veces",
                  "resaltada": false
                },
                {
                  "nombre": "cabezas",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "cada persona"
                  },
                  {
                    "resaltada": false,
                    "valor": "8"
                  },
                  {
                    "resaltada": false,
                    "valor": "64"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "una y lo dice"
                  },
                  {
                    "resaltada": true,
                    "valor": "1"
                  },
                  {
                    "resaltada": true,
                    "valor": "8"
                  }
                ]
              ],
              "nombre": "la fiesta"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Las dos maneras dan 8. En la segunda, siete personas solo escuchan."
          }
        ],
        "tipo": "texto"
      }
    ],
    "nota": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Si la cuenta se repite dentro de una sola fórmula, no hace falta otra celda. LET le pone nombre y la hace una vez:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "code": "=LET(total,SUM(tSales[amount]),total+total*10%)",
          "language": "excel",
          "probar": false
        },
        "tipo": "codigo"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "En ventas.xlsx, esta fórmula suma los importes una vez, usa la suma dos veces y da 2310."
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
            "value": "A hacer una sola vez una cuenta que muchas fórmulas necesitan."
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
            "value": "Quieres saber qué parte de la factura es cada trabajo. Cada fórmula divide un importe entre la suma de todos. Con 4 trabajos da igual. Con 10000 filas, Excel suma los 10000 importes 10000 veces, y siempre le da lo mismo."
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
            "value": "Si copias el mismo trozo en varias fórmulas, ese trozo quiere una celda propia."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Primero, que los resultados sean correctos. Después, que la hoja vaya rápido. Si un libro no tarda, no lo compliques."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://learn.microsoft.com/es-es/office/vba/excel/concepts/excel-performance/excel-improving-calculation-performance",
    "requiere": [
      "analisis-de-datos/excel/auditoria-y-rendimiento/rangos-acotados-y-funciones-volatiles",
      "analisis-de-datos/excel/referencias/mixtas",
      "analisis-de-datos/excel/metricas-de-negocio/porcentaje-y-ratio",
      "analisis-de-datos/excel/formulas-reutilizables-y-matrices/let"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Tres veces. Queda "
          },
          {
            "type": "inlineCode",
            "value": "=IF(D6>120,D6*0.8,D6)"
          },
          {
            "type": "text",
            "value": ". La suma es 140, más de 120, así que da 140 × 0.8 = 112. Además, se entiende mejor."
          }
        ],
        "tipo": "texto"
      }
    ],
    "solucion": [
      {
        "datos": {
          "items": [
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "3, 8, 10, 14 y 20."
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
                    "value": "1 + 2 + 3 + 4 + 5 = 15."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "inlineCode",
                    "value": "=C2+B3"
                  },
                  {
                    "type": "text",
                    "value": ". Lee dos celdas: lo que llevaba y lo de hoy."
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
                    "value": "4 fórmulas × 2 celdas = 8. En un año, contando el primer día, la primera manera suma 66795 celdas y la segunda lee 729."
                  }
                ],
                "tipo": "texto"
              }
            ]
          ],
          "start": 1
        },
        "tipo": "lista"
      }
    ],
    "terminos": [
      "cálculo repetido",
      "cálculos repetidos",
      "celda auxiliar",
      "celdas auxiliares"
    ],
    "titulo": "Cálculos repetidos"
  },
  "analisis-de-datos/excel/auditoria-y-rendimiento/comprobacion-de-errores": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una lista tiene códigos de producto como 00123. Los escribiste con el formato Texto para no perder los ceros, y todos llevan un triángulo verde. ¿Por qué los marca Excel? ¿Qué haces?"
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
            "value": "Excel compara tus celdas con unas cuantas reglas. Si una no cumple alguna, dibuja un "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "triángulo verde"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " en su esquina superior izquierda. Tres reglas frecuentes:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "items": [
            [
              {
                "datos": [
                  {
                    "children": [
                      {
                        "type": "text",
                        "value": "Fórmula incoherente"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " (Inconsistent Formula): no sigue el mismo patrón que las fórmulas de al lado."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "children": [
                      {
                        "type": "text",
                        "value": "Fórmula que omite celdas adyacentes"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " (Formula Omits Adjacent Cells): suma un rango y deja fuera un número que está pegado a él."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "children": [
                      {
                        "type": "text",
                        "value": "Número almacenado como texto"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " (Number Stored as Text): se ve como un número, pero SUM no lo cuenta."
                  }
                ],
                "tipo": "texto"
              }
            ]
          ],
          "start": null
        },
        "tipo": "lista"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "El botón "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "Comprobación de errores"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (Error Checking) recorre las celdas con triángulo de la hoja y explica cada una. Está en la pestaña Fórmulas (Formulas), en el bloque Auditoría de fórmulas (Formula Auditing)."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "El triángulo es una sospecha. La decisión es tuya: corregir la celda o dejarla como está. Si está bien, pulsa Omitir error (Ignore Error) en el cuadro que abre ese botón, y el triángulo se quita."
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
                        "value": "Abre taller.xlsx. Añade una hoja con el botón + (Nueva hoja), a la derecha de las pestañas, y llámala Piezas."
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
                        "value": "Escribe estas columnas empezando en A1."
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
              "descripcion": "Las tres primeras columnas de Piezas, con sus títulos en la fila 1. Cámara, 2 a 8. Timbre, 1 a 6. Pedal, 2 a 12. Luz, 1 a 15. Suma, con las otras dos celdas vacías.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "pieza",
                      "resaltada": false
                    },
                    {
                      "nombre": "unidades",
                      "resaltada": false
                    },
                    {
                      "nombre": "precio",
                      "resaltada": false
                    }
                  ],
                  "filas": [
                    [
                      {
                        "resaltada": false,
                        "valor": "cámara"
                      },
                      {
                        "resaltada": false,
                        "valor": "2"
                      },
                      {
                        "resaltada": false,
                        "valor": "8"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "timbre"
                      },
                      {
                        "resaltada": false,
                        "valor": "1"
                      },
                      {
                        "resaltada": false,
                        "valor": "6"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "pedal"
                      },
                      {
                        "resaltada": false,
                        "valor": "2"
                      },
                      {
                        "resaltada": false,
                        "valor": "12"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "luz"
                      },
                      {
                        "resaltada": false,
                        "valor": "1"
                      },
                      {
                        "resaltada": false,
                        "valor": "15"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "suma"
                      },
                      {
                        "resaltada": false,
                        "valor": "(vacío)"
                      },
                      {
                        "resaltada": false,
                        "valor": "(vacío)"
                      }
                    ]
                  ],
                  "nombre": "Piezas, columnas A, B y C"
                }
              ]
            },
            "tipo": "datos"
          },
          {
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Escribe la columna D tal cual. Dos fórmulas tienen un fallo. Al terminar, haz clic en D4."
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
              "descripcion": "Lo que va en cada celda de la columna D. D1, importe. D2, =B2*C2. D3, =B3*C3. D4, =B4*C3. D5, =B5*C5. D6, =SUM(D2:D4).",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "celda",
                      "resaltada": false
                    },
                    {
                      "nombre": "escribe",
                      "resaltada": false
                    }
                  ],
                  "filas": [
                    [
                      {
                        "resaltada": false,
                        "valor": "D1"
                      },
                      {
                        "resaltada": false,
                        "valor": "importe"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "D2"
                      },
                      {
                        "resaltada": false,
                        "valor": "=B2*C2"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "D3"
                      },
                      {
                        "resaltada": false,
                        "valor": "=B3*C3"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "D4"
                      },
                      {
                        "resaltada": false,
                        "valor": "=B4*C3"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "D5"
                      },
                      {
                        "resaltada": false,
                        "valor": "=B5*C5"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "D6"
                      },
                      {
                        "resaltada": false,
                        "valor": "=SUM(D2:D4)"
                      }
                    ]
                  ],
                  "nombre": "Piezas, columna D"
                }
              ]
            },
            "tipo": "datos"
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
              "descripcion": "La hoja Piezas. Cámara, 2 a 8, importe 16. Timbre, 1 a 6, 6. Pedal, 2 a 12, 12. Luz, 1 a 15, 15. La suma es 34. D4 y D6 llevan un triángulo verde. D4 está seleccionada y su fórmula es =B4*C3.",
              "hoja": {
                "avisos": [
                  "D4",
                  "D6"
                ],
                "columns": [
                  "A",
                  "B",
                  "C",
                  "D"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Piezas",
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
                        "value": "pieza"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
                        "selected": false,
                        "tabla": null,
                        "value": "unidades"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C1",
                        "selected": false,
                        "tabla": null,
                        "value": "precio"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D1",
                        "selected": false,
                        "tabla": null,
                        "value": "importe"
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
                        "value": "cámara"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2",
                        "selected": false,
                        "tabla": null,
                        "value": "2"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C2",
                        "selected": false,
                        "tabla": null,
                        "value": "8"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D2",
                        "selected": false,
                        "tabla": null,
                        "value": "16"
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
                        "value": "timbre"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": null,
                        "value": "1"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C3",
                        "selected": false,
                        "tabla": null,
                        "value": "6"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D3",
                        "selected": false,
                        "tabla": null,
                        "value": "6"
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
                        "value": "pedal"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
                        "selected": false,
                        "tabla": null,
                        "value": "2"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C4",
                        "selected": false,
                        "tabla": null,
                        "value": "12"
                      },
                      {
                        "aviso": true,
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D4",
                        "selected": true,
                        "tabla": null,
                        "value": "12"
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
                        "value": "luz"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B5",
                        "selected": false,
                        "tabla": null,
                        "value": "1"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C5",
                        "selected": false,
                        "tabla": null,
                        "value": "15"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D5",
                        "selected": false,
                        "tabla": null,
                        "value": "15"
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
                        "value": "suma"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B6",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C6",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "aviso": true,
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D6",
                        "selected": false,
                        "tabla": null,
                        "value": "34"
                      }
                    ],
                    "fija": false,
                    "number": 6
                  }
                ],
                "selection": "D4",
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
                  "valor": "taller.xlsx - Excel"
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
                  "valor": "D4"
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
                  "valor": "=B4*C3"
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
                  "activa": "Piezas",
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
                    "Factura",
                    "Piezas"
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
                        "value": "Haz clic en A1. En la pestaña Fórmulas, pulsa Comprobación de errores. El cuadro se detiene en la primera celda con triángulo."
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
                "id": "excel-comprobacion-de-errores",
                "nombre": "Excel · Comprobación de errores",
                "plantilla": "\"titulo\" \"celda\" \"explicacion\" \"acciones\" \"botones\""
              },
              "descripcion": "El cuadro Comprobación de errores. Está en la celda D4, con la fórmula =B4*C3, y dice que es una fórmula incoherente. Entre los botones de la derecha están Copiar fórmula de arriba y Omitir error.",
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
                  "valor": "Comprobación de errores"
                },
                {
                  "activa": null,
                  "area": "celda",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la izquierda, con su fórmula debajo",
                  "elegido": null,
                  "en": "Error in cell",
                  "es": "Celda marcada",
                  "id": "celda",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Error en la celda D4",
                    "=B4*C3"
                  ]
                },
                {
                  "activa": null,
                  "area": "explicacion",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la celda marcada",
                  "elegido": null,
                  "en": "Explanation",
                  "es": "Explicación",
                  "id": "explicacion",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "Fórmula incoherente"
                },
                {
                  "activa": null,
                  "area": "acciones",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la derecha del cuadro",
                  "elegido": null,
                  "en": "Action buttons",
                  "es": "Botones de acción",
                  "id": "acciones",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "Copiar fórmula de arriba",
                    "…",
                    "Omitir error"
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
                    "Anterior",
                    "Siguiente"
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
                "value": "D2, D3 y D5 multiplican las dos celdas de su propia fila. D4 multiplica las unidades del pedal por el precio del timbre, que está en C3. Aquí la sospecha es buena."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Pulsa Copiar fórmula de arriba (Copy Formula from Above). D4 pasa a ser "
                      },
                      {
                        "type": "inlineCode",
                        "value": "=B4*C4"
                      },
                      {
                        "type": "text",
                        "value": "."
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
                        "value": "El cuadro sigue con D6, que omite celdas adyacentes: suma hasta D4 y deja fuera la luz, en D5. Ciérralo con la X de su esquina, escribe "
                      },
                      {
                        "type": "inlineCode",
                        "value": "=SUM(D2:D5)"
                      },
                      {
                        "type": "text",
                        "value": " en D6, pulsa Entrar y vuelve a seleccionar D6."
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
        "id": "analisis-de-datos/excel/auditoria-y-rendimiento/comprobacion-de-errores/1",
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
              "descripcion": "La hoja Piezas corregida. Cámara 16, timbre 6, pedal 24 y luz 15. La suma es 61. Ya no hay ningún triángulo. D6 está seleccionada y su fórmula es =SUM(D2:D5).",
              "hoja": {
                "columns": [
                  "A",
                  "B",
                  "C",
                  "D"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Piezas",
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
                        "value": "pieza"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
                        "selected": false,
                        "tabla": null,
                        "value": "unidades"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C1",
                        "selected": false,
                        "tabla": null,
                        "value": "precio"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D1",
                        "selected": false,
                        "tabla": null,
                        "value": "importe"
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
                        "value": "cámara"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2",
                        "selected": false,
                        "tabla": null,
                        "value": "2"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C2",
                        "selected": false,
                        "tabla": null,
                        "value": "8"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D2",
                        "selected": false,
                        "tabla": null,
                        "value": "16"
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
                        "value": "timbre"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": null,
                        "value": "1"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C3",
                        "selected": false,
                        "tabla": null,
                        "value": "6"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D3",
                        "selected": false,
                        "tabla": null,
                        "value": "6"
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
                        "value": "pedal"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
                        "selected": false,
                        "tabla": null,
                        "value": "2"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C4",
                        "selected": false,
                        "tabla": null,
                        "value": "12"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D4",
                        "selected": false,
                        "tabla": null,
                        "value": "24"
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
                        "value": "luz"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B5",
                        "selected": false,
                        "tabla": null,
                        "value": "1"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C5",
                        "selected": false,
                        "tabla": null,
                        "value": "15"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D5",
                        "selected": false,
                        "tabla": null,
                        "value": "15"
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
                        "value": "suma"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B6",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C6",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D6",
                        "selected": true,
                        "tabla": null,
                        "value": "61"
                      }
                    ],
                    "fija": false,
                    "number": 6
                  }
                ],
                "selection": "D6",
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
                  "valor": "taller.xlsx - Excel"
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
                  "valor": "D6"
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
                  "valor": "=SUM(D2:D5)"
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
                  "activa": "Piezas",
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
                    "Factura",
                    "Piezas"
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
                "value": "La suma pasa de 34 a 61. El pedal cuesta 24, no 12, y la luz ya cuenta. Los triángulos desaparecen. Guarda el libro."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Corregir dos fórmulas con triángulo"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una frutería calcula lo que vende. Hoy la uva tiene un 10% de descuento, y los kilos y los precios van en las columnas B y C. Hazlo en papel."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "La hoja de la frutería, desde la fila 2. Pera, 2 kilos a 3, =B2*C2. Kiwi, 1 a 40, =B3*C3. Uva, 5 a 4, =B4*C4*0.9. Mango, 3 a 5, =B5*C5.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "fruta",
                  "resaltada": false
                },
                {
                  "nombre": "kilos",
                  "resaltada": false
                },
                {
                  "nombre": "precio",
                  "resaltada": false
                },
                {
                  "nombre": "fórmula",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "pera"
                  },
                  {
                    "resaltada": false,
                    "valor": "2"
                  },
                  {
                    "resaltada": false,
                    "valor": "3"
                  },
                  {
                    "resaltada": false,
                    "valor": "=B2*C2"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "kiwi"
                  },
                  {
                    "resaltada": false,
                    "valor": "1"
                  },
                  {
                    "resaltada": false,
                    "valor": "40"
                  },
                  {
                    "resaltada": false,
                    "valor": "=B3*C3"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "uva"
                  },
                  {
                    "resaltada": false,
                    "valor": "5"
                  },
                  {
                    "resaltada": false,
                    "valor": "4"
                  },
                  {
                    "resaltada": false,
                    "valor": "=B4*C4*0.9"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "mango"
                  },
                  {
                    "resaltada": false,
                    "valor": "3"
                  },
                  {
                    "resaltada": false,
                    "valor": "5"
                  },
                  {
                    "resaltada": false,
                    "valor": "=B5*C5"
                  }
                ]
              ],
              "nombre": "frutería"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": {
          "items": [
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "¿Qué fórmula puede llevar un triángulo? ¿Por qué regla?"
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
                    "value": "¿La corriges?"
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
                    "value": "El kiwi cuesta 4, no 40. ¿Te avisará Excel?"
                  }
                ],
                "tipo": "texto"
              }
            ]
          ],
          "start": 1
        },
        "tipo": "lista"
      }
    ],
    "ensena": "comprobacion-de-errores",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Pensar que, si no hay triángulos, la hoja está bien. Al principio, la factura del taller tenía un 50 escrito a mano en lugar de la fórmula de la pintura. Excel no lo marcó, y el total estaba mal."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La causa: aquí, un 50 escrito a mano no rompe ninguna regla. Excel no sabe cuántas horas trabajó el taller. Revisa también las celdas sin triángulo."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/auditoria-y-rendimiento/comprobacion-de-errores",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "El corrector del celular subraya las palabras que no conoce:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Tres palabras. Escribiste perrp y querías perro: la subraya. Escribiste Nahia y querías Nahia, un nombre: también la subraya. Escribiste caza y querías casa: no la subraya. Está resaltada la última.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "escribiste",
                  "resaltada": false
                },
                {
                  "nombre": "querías",
                  "resaltada": false
                },
                {
                  "nombre": "¿subraya?",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "perrp"
                  },
                  {
                    "resaltada": false,
                    "valor": "perro"
                  },
                  {
                    "resaltada": false,
                    "valor": "sí"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Nahia"
                  },
                  {
                    "resaltada": false,
                    "valor": "Nahia"
                  },
                  {
                    "resaltada": false,
                    "valor": "sí"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "caza"
                  },
                  {
                    "resaltada": true,
                    "valor": "casa"
                  },
                  {
                    "resaltada": true,
                    "valor": "no"
                  }
                ]
              ],
              "nombre": "mensajes"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Acierta con «perrp». Con «Nahia» se equivoca: es el nombre de tu prima y está bien. Y «caza» se le escapa, porque es una palabra que existe."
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
            "value": "A entender el triángulo verde que Excel dibuja en una celda y a decidir si le haces caso."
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
            "value": "El taller añade una lista de piezas. En dos importes aparece un triángulo verde pequeño en una esquina. No es un error de fórmula: hay un número, y parece normal. ¿Qué quiere decir Excel?"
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
            "value": "Lee qué regla no se cumple antes de tocar la celda. Copiar la fórmula de arriba también puede borrar algo que estaba bien."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/detect-formula-errors-in-excel",
    "requiere": [
      "analisis-de-datos/excel/auditoria-y-rendimiento/definicion",
      "analisis-de-datos/excel/referencias/relativas",
      "analisis-de-datos/excel/limpieza-y-transformacion-de-datos/tipos-e-identificadores"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Porque son números almacenados como texto. No hay nada que corregir: un código no se suma, y como número perdería los ceros. Puedes dejar los triángulos o quitarlos con Omitir error."
          }
        ],
        "tipo": "texto"
      }
    ],
    "solucion": [
      {
        "datos": {
          "items": [
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "La de la uva, en D4: no sigue el patrón de las demás. Es una fórmula incoherente."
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
                    "value": "No. El descuento es verdad: 5 × 4 × 0.9 = 18. Si copiaras la fórmula de arriba, cobrarías 20."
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
                    "value": "No. 40 es un número como cualquier otro. Ese fallo lo encuentras tú, comparando con la lista de precios."
                  }
                ],
                "tipo": "texto"
              }
            ]
          ],
          "start": 1
        },
        "tipo": "lista"
      }
    ],
    "terminos": [
      "Comprobación de errores"
    ],
    "titulo": "Comprobación de errores"
  },
  "analisis-de-datos/excel/auditoria-y-rendimiento/definicion": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "El taller dice que los frenos llevaron 1 hora, no 2. Imagina, sin tocar la hoja, que cambias B2. ¿Qué mostrarían D2 y D8? Y si el importe de los frenos fuera un 40 escrito a mano, ¿qué mostrarían después de ese cambio?"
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
                "value": "Auditar"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (audit) una hoja es comprobar de dónde sale cada resultado. Se hacen dos preguntas a cada número:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "items": [
            [
              {
                "datos": [
                  {
                    "children": [
                      {
                        "type": "text",
                        "value": "¿Está escrito a mano o lo calcula una fórmula?"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " La celda no lo dice. Lo dice la barra de fórmulas."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "children": [
                      {
                        "type": "text",
                        "value": "¿Es lo que debería?"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " Un número escrito se compara con el papel del que se copió. En una fórmula se mira si usa las celdas correctas."
                  }
                ],
                "tipo": "texto"
              }
            ]
          ],
          "start": null
        },
        "tipo": "lista"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "El nombre de este grupo tiene otra palabra, rendimiento (performance): lo que tarda Excel en hacer las cuentas. Va al final del grupo, porque una hoja rápida con un total equivocado no sirve."
          }
        ],
        "tipo": "texto"
      }
    ],
    "ejemplos": [
      {
        "contenido": [
          {
            "datos": [
              {
                "type": "text",
                "value": "Primero escribe la factura tal como llegó."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Crea un libro en blanco (Archivo > Nuevo > Libro en blanco; en inglés, File > New > Blank workbook). Haz doble clic en la pestaña Hoja1 (Sheet1), escribe Factura y pulsa Entrar."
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
                        "value": "Guárdalo (Archivo > Guardar como; en inglés, File > Save As). Pulsa el botón para buscar una carpeta (Examinar, Browse) y elige la de tus documentos (Documentos, Documents). En el nombre del archivo escribe taller y pulsa el botón para guardar (Guardar, Save). Usarás taller.xlsx en casi todas las fichas de este grupo."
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
                        "value": "Escribe esta tabla empezando en A1. En B7 va 10%, con su signo."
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
              "descripcion": "Las tres primeras columnas de la factura, con sus títulos en la fila 1. Frenos, 2 horas a 20. Ruedas, 1 hora a 20. Pintura, 3 horas a 20. Cadena, 1 hora a 20. Después, suma, con las otras dos celdas vacías. Impuesto, 10% en la columna de horas. Total, sin nada más.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "trabajo",
                      "resaltada": false
                    },
                    {
                      "nombre": "horas",
                      "resaltada": false
                    },
                    {
                      "nombre": "precio",
                      "resaltada": false
                    }
                  ],
                  "filas": [
                    [
                      {
                        "resaltada": false,
                        "valor": "frenos"
                      },
                      {
                        "resaltada": false,
                        "valor": "2"
                      },
                      {
                        "resaltada": false,
                        "valor": "20"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "ruedas"
                      },
                      {
                        "resaltada": false,
                        "valor": "1"
                      },
                      {
                        "resaltada": false,
                        "valor": "20"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "pintura"
                      },
                      {
                        "resaltada": false,
                        "valor": "3"
                      },
                      {
                        "resaltada": false,
                        "valor": "20"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "cadena"
                      },
                      {
                        "resaltada": false,
                        "valor": "1"
                      },
                      {
                        "resaltada": false,
                        "valor": "20"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "suma"
                      },
                      {
                        "resaltada": false,
                        "valor": "(vacío)"
                      },
                      {
                        "resaltada": false,
                        "valor": "(vacío)"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "impuesto"
                      },
                      {
                        "resaltada": false,
                        "valor": "10%"
                      },
                      {
                        "resaltada": false,
                        "valor": "(vacío)"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "total"
                      },
                      {
                        "resaltada": false,
                        "valor": "(vacío)"
                      },
                      {
                        "resaltada": false,
                        "valor": "(vacío)"
                      }
                    ]
                  ],
                  "nombre": "Factura, columnas A, B y C"
                }
              ]
            },
            "tipo": "datos"
          },
          {
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Escribe la columna D. En D4 va un 50, sin fórmula, porque así llegó."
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
              "descripcion": "Lo que va en cada celda de la columna D. D1, importe. D2, =B2*C2. D3, =B3*C3. D4, 50. D5, =B5*C5. D6, =SUM(D2:D5). D7, =D6*B7. D8, =D6+D7.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "celda",
                      "resaltada": false
                    },
                    {
                      "nombre": "escribe",
                      "resaltada": false
                    }
                  ],
                  "filas": [
                    [
                      {
                        "resaltada": false,
                        "valor": "D1"
                      },
                      {
                        "resaltada": false,
                        "valor": "importe"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "D2"
                      },
                      {
                        "resaltada": false,
                        "valor": "=B2*C2"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "D3"
                      },
                      {
                        "resaltada": false,
                        "valor": "=B3*C3"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "D4"
                      },
                      {
                        "resaltada": false,
                        "valor": "50"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "D5"
                      },
                      {
                        "resaltada": false,
                        "valor": "=B5*C5"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "D6"
                      },
                      {
                        "resaltada": false,
                        "valor": "=SUM(D2:D5)"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "D7"
                      },
                      {
                        "resaltada": false,
                        "valor": "=D6*B7"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "D8"
                      },
                      {
                        "resaltada": false,
                        "valor": "=D6+D7"
                      }
                    ]
                  ],
                  "nombre": "Factura, columna D"
                }
              ]
            },
            "tipo": "datos"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Ahora revísala. Haz clic en D2 y mira la barra de fórmulas. Después haz lo mismo con D3, D4 y las demás, hasta D8. Al terminar, vuelve a D4."
              }
            ],
            "tipo": "texto"
          }
        ],
        "id": "analisis-de-datos/excel/auditoria-y-rendimiento/definicion/1",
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
              "descripcion": "La hoja Factura del libro taller.xlsx. Frenos, 2 horas a 20, importe 40. Ruedas, 1 a 20, 20. Pintura, 3 a 20, 50. Cadena, 1 a 20, 20. La suma es 130, el impuesto del 10% es 13 y el total es 143. D4 está seleccionada y la barra de fórmulas muestra 50, sin fórmula.",
              "hoja": {
                "columns": [
                  "A",
                  "B",
                  "C",
                  "D"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Factura",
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
                        "value": "trabajo"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
                        "selected": false,
                        "tabla": null,
                        "value": "horas"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C1",
                        "selected": false,
                        "tabla": null,
                        "value": "precio"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D1",
                        "selected": false,
                        "tabla": null,
                        "value": "importe"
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
                        "value": "frenos"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2",
                        "selected": false,
                        "tabla": null,
                        "value": "2"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C2",
                        "selected": false,
                        "tabla": null,
                        "value": "20"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D2",
                        "selected": false,
                        "tabla": null,
                        "value": "40"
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
                        "value": "ruedas"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": null,
                        "value": "1"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C3",
                        "selected": false,
                        "tabla": null,
                        "value": "20"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D3",
                        "selected": false,
                        "tabla": null,
                        "value": "20"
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
                        "value": "pintura"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
                        "selected": false,
                        "tabla": null,
                        "value": "3"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C4",
                        "selected": false,
                        "tabla": null,
                        "value": "20"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D4",
                        "selected": true,
                        "tabla": null,
                        "value": "50"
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
                        "value": "cadena"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B5",
                        "selected": false,
                        "tabla": null,
                        "value": "1"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C5",
                        "selected": false,
                        "tabla": null,
                        "value": "20"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D5",
                        "selected": false,
                        "tabla": null,
                        "value": "20"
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
                        "value": "suma"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B6",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C6",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D6",
                        "selected": false,
                        "tabla": null,
                        "value": "130"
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
                        "value": "impuesto"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B7",
                        "selected": false,
                        "tabla": null,
                        "value": "10%"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C7",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D7",
                        "selected": false,
                        "tabla": null,
                        "value": "13"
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
                        "value": "total"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B8",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C8",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D8",
                        "selected": false,
                        "tabla": null,
                        "value": "143"
                      }
                    ],
                    "fija": false,
                    "number": 8
                  }
                ],
                "selection": "D4",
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
                  "valor": "taller.xlsx - Excel"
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
                  "valor": "D4"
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
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "50"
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
                  "activa": "Factura",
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
                    "Factura"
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
                "value": "Todas las celdas de la columna tienen una fórmula, menos D4. Ahí hay un 50 escrito a mano. Son 3 horas a 20, o sea, 60."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Corrígelo: en D4 escribe "
              },
              {
                "type": "inlineCode",
                "value": "=B4*C4"
              },
              {
                "type": "text",
                "value": " y pulsa Entrar. La suma pasa a 140, el impuesto a 14 y el total a 154. Guarda el libro (Archivo > Guardar; en inglés, Save)."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Revisar una factura"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una amiga te pasa el presupuesto de su cumpleaños. Hiciste clic en cada importe y anotaste lo que decía la barra de fórmulas. Hazlo en papel."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "El presupuesto, con los títulos en la fila 1. Pizza, en la fila 2: 4 a 9. Jugo, en la fila 3: 6 a 2. Globos, en la fila 4: 10 a 1. Total, en la fila 5. Lo que dice la barra en la columna D: D2 es =B2*C2, D3 es 12, D4 es =B4*C3 y D5 es =SUM(D2:D4).",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "cosa",
                  "resaltada": false
                },
                {
                  "nombre": "cuántos",
                  "resaltada": false
                },
                {
                  "nombre": "precio",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "pizza"
                  },
                  {
                    "resaltada": false,
                    "valor": "4"
                  },
                  {
                    "resaltada": false,
                    "valor": "9"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "jugo"
                  },
                  {
                    "resaltada": false,
                    "valor": "6"
                  },
                  {
                    "resaltada": false,
                    "valor": "2"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "globos"
                  },
                  {
                    "resaltada": false,
                    "valor": "10"
                  },
                  {
                    "resaltada": false,
                    "valor": "1"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "total"
                  },
                  {
                    "resaltada": false,
                    "valor": "…"
                  },
                  {
                    "resaltada": false,
                    "valor": "…"
                  }
                ]
              ],
              "nombre": "cumpleaños, desde A1"
            },
            {
              "columnas": [
                {
                  "nombre": "celda",
                  "resaltada": false
                },
                {
                  "nombre": "barra de fórmulas",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "D2"
                  },
                  {
                    "resaltada": false,
                    "valor": "=B2*C2"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "D3"
                  },
                  {
                    "resaltada": false,
                    "valor": "12"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "D4"
                  },
                  {
                    "resaltada": false,
                    "valor": "=B4*C3"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "D5"
                  },
                  {
                    "resaltada": false,
                    "valor": "=SUM(D2:D4)"
                  }
                ]
              ],
              "nombre": "importes, columna D"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": {
          "items": [
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "¿Qué importe está escrito a mano? ¿Hoy está bien?"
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
                    "value": "¿Qué fórmula usa una celda que no debe? ¿Cuánto muestra y cuánto debería mostrar?"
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
                    "value": "¿Qué total muestra la hoja y cuál es el correcto?"
                  }
                ],
                "tipo": "texto"
              }
            ]
          ],
          "start": 1
        },
        "tipo": "lista"
      }
    ],
    "ensena": "auditoria",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Mirar solo que la suma cuadre. Con la factura tal como llegó, sumas 40 + 20 + 50 + 20 con una calculadora, te da 130, igual que D6, y das la factura por buena."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La suma está bien, pero uno de los números que suma está mal. Empieza por las líneas y deja el total para el final."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/auditoria-y-rendimiento/definicion",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En la cafetería te traen la cuenta. Dice que el total es 31, y repasas cada línea:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "La cuenta de la cafetería. 2 cafés a 3, dice 6 y es 6. 4 jugos a 4, dice 20 y es 16. 1 pastel a 5, dice 5 y es 5. Total, dice 31 y es 27. Está resaltada la línea de los jugos.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "línea",
                  "resaltada": false
                },
                {
                  "nombre": "dice",
                  "resaltada": false
                },
                {
                  "nombre": "es",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "2 cafés a 3"
                  },
                  {
                    "resaltada": false,
                    "valor": "6"
                  },
                  {
                    "resaltada": false,
                    "valor": "6"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "4 jugos a 4"
                  },
                  {
                    "resaltada": true,
                    "valor": "20"
                  },
                  {
                    "resaltada": true,
                    "valor": "16"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "1 pastel a 5"
                  },
                  {
                    "resaltada": false,
                    "valor": "5"
                  },
                  {
                    "resaltada": false,
                    "valor": "5"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "total"
                  },
                  {
                    "resaltada": false,
                    "valor": "31"
                  },
                  {
                    "resaltada": false,
                    "valor": "27"
                  }
                ]
              ],
              "nombre": "la cuenta"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "El total está bien sumado: 6 + 20 + 5 = 31. El error está antes, en los jugos. Si solo miras el total, no lo encuentras."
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
            "value": "A revisar una hoja número por número: cuáles están escritos a mano y cuáles se calculan."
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
            "value": "El taller de bicicletas te manda su factura en un libro de Excel. El total dice 143. Antes de pagar quieres saber de dónde sale ese número."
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
            "value": "Dos celdas pueden verse iguales y guardar cosas distintas."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/how-to-avoid-broken-formulas-in-excel",
    "requiere": [
      "analisis-de-datos/excel/formulas-y-operadores/definicion",
      "analisis-de-datos/excel/agregaciones/sum",
      "analisis-de-datos/excel/libro-hojas-y-celdas/gestion-de-hojas"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "D2 mostraría 20, y el total, 132: la suma es 120 y el impuesto, 12. Con un 40 escrito a mano mostrarían 40 y 154, como antes. Las horas dirían 1 y el importe seguiría cobrando 2."
          }
        ],
        "tipo": "texto"
      }
    ],
    "solucion": [
      {
        "datos": {
          "items": [
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "El del jugo. Hoy está bien, porque 6 × 2 = 12. El día que cambien los jugos o su precio, seguirá diciendo 12."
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
                    "value": "La de los globos: usa C3, el precio del jugo. Muestra 10 × 2 = 20 y debería mostrar 10 × 1 = 10."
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
                    "value": "Muestra 36 + 12 + 20 = 68. El correcto es 36 + 12 + 10 = 58."
                  }
                ],
                "tipo": "texto"
              }
            ]
          ],
          "start": 1
        },
        "tipo": "lista"
      }
    ],
    "terminos": [
      "auditar",
      "auditoría",
      "auditorías"
    ],
    "titulo": "Auditoría y rendimiento"
  },
  "analisis-de-datos/excel/auditoria-y-rendimiento/evaluar-formula-y-errores": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Con "
          },
          {
            "type": "inlineCode",
            "value": "=(D6+D7)/2"
          },
          {
            "type": "text",
            "value": ", Excel ya cambió D6 y D7 por sus valores. ¿Qué parte calcula después, "
          },
          {
            "type": "inlineCode",
            "value": "140+14"
          },
          {
            "type": "text",
            "value": " o "
          },
          {
            "type": "inlineCode",
            "value": "14/2"
          },
          {
            "type": "text",
            "value": "? ¿Qué queda por hacer?"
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
                "value": "Evaluar fórmula"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (Evaluate Formula) abre un cuadro que resuelve la fórmula de la celda seleccionada por partes, en el mismo orden en que lo hace Excel."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "items": [
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "La parte "
                  },
                  {
                    "children": [
                      {
                        "type": "text",
                        "value": "subrayada"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " es la siguiente que va a calcular."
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
                    "value": "Al pulsar el botón Evaluar (Evaluate), el resultado ocupa el lugar de esa parte."
                  }
                ],
                "tipo": "texto"
              }
            ]
          ],
          "start": null
        },
        "tipo": "lista"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "El cuadro solo mira. No cambia la fórmula ni la celda, y trabaja con una celda cada vez."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Está en la pestaña Fórmulas (Formulas), en el bloque Auditoría de fórmulas (Formula Auditing)."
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
                        "value": "Abre taller.xlsx en la hoja Factura. En A9 escribe mitad y en D9, esta fórmula. Pulsa Entrar: D9 muestra 147."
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
              "code": "=D6+D7/2",
              "language": "excel",
              "probar": false
            },
            "tipo": "codigo"
          },
          {
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Vuelve a seleccionar D9 y pulsa Evaluar fórmula, en la pestaña Fórmulas. El cuadro muestra la fórmula con D6 subrayada."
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
                        "value": "Pulsa Evaluar dos veces y párate a leer."
                      }
                    ],
                    "tipo": "texto"
                  }
                ]
              ],
              "start": 2
            },
            "tipo": "lista"
          }
        ],
        "id": "analisis-de-datos/excel/auditoria-y-rendimiento/evaluar-formula-y-errores/1",
        "resultado": [
          {
            "datos": {
              "app": {
                "acento": "#107c41",
                "columnas": "minmax(0, 1fr)",
                "id": "excel-evaluar-formula",
                "nombre": "Excel · Evaluar fórmula",
                "plantilla": "\"titulo\" \"referencia\" \"evaluacion\" \"botones\""
              },
              "descripcion": "El cuadro Evaluar fórmula después de pulsar Evaluar dos veces. La referencia es Factura!$D$9. En la evaluación se lee 140+14/2, y la parte subrayada es 14/2.",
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
                  "valor": "Evaluar fórmula"
                },
                {
                  "activa": null,
                  "area": "referencia",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la barra de título",
                  "elegido": null,
                  "en": "Reference",
                  "es": "Referencia",
                  "id": "referencia",
                  "prefijo": "Referencia:",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Factura!$D$9"
                },
                {
                  "activa": null,
                  "area": "evaluacion",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en el centro del cuadro",
                  "elegido": "14/2",
                  "en": "Evaluation",
                  "es": "Evaluación",
                  "id": "evaluacion",
                  "prefijo": "Evaluación:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "140+",
                    "14/2"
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
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Evaluar",
                    "Paso a paso para entrar",
                    "Paso a paso para salir",
                    "Cerrar"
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
                "value": "Lo que va a hacer ahora es 14/2: partir en dos solo el impuesto. Ese es el paso que falla. Tú querías partir la suma de los dos."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Estos son todos los pasos:"
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": {
              "descripcion": "Lo que muestra el cuadro. Sin pulsar, D6+D7/2. Con una pulsación, 140+D7/2. Con dos, resaltada, 140+14/2. Con tres, 140+7. Con cuatro, 147.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "pulsaciones",
                      "resaltada": false
                    },
                    {
                      "nombre": "se lee",
                      "resaltada": false
                    }
                  ],
                  "filas": [
                    [
                      {
                        "resaltada": false,
                        "valor": "0"
                      },
                      {
                        "resaltada": false,
                        "valor": "D6+D7/2"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "1"
                      },
                      {
                        "resaltada": false,
                        "valor": "140+D7/2"
                      }
                    ],
                    [
                      {
                        "resaltada": true,
                        "valor": "2"
                      },
                      {
                        "resaltada": true,
                        "valor": "140+14/2"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "3"
                      },
                      {
                        "resaltada": false,
                        "valor": "140+7"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "4"
                      },
                      {
                        "resaltada": false,
                        "valor": "147"
                      }
                    ]
                  ],
                  "nombre": "D9 paso a paso"
                }
              ]
            },
            "tipo": "datos"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "La división va antes que la suma. Hacen falta paréntesis para que se sume primero."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Cierra el cuadro con el botón Cerrar (Close). En D9 escribe "
              },
              {
                "type": "inlineCode",
                "value": "=(D6+D7)/2"
              },
              {
                "type": "text",
                "value": " y pulsa Entrar. Muestra 77, la mitad de 154. Guarda el libro."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Encontrar el paso que falla"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "El taller descuenta el 10% si el total pasa de 150. Tu total es 154 y escribes "
          },
          {
            "type": "inlineCode",
            "value": "=IF(D6>150,D8*0.9,D8)"
          },
          {
            "type": "text",
            "value": ". La celda muestra 154, sin descuento. Al evaluarla ves, entre otros, estos pasos. Hazlo en papel."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Los pasos de la fórmula. 1, IF(D6>150,D8*0.9,D8). 2, IF(140>150,D8*0.9,D8). 3, IF(FALSE,D8*0.9,D8). 4, 154.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "paso",
                  "resaltada": false
                },
                {
                  "nombre": "se lee",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "1"
                  },
                  {
                    "resaltada": false,
                    "valor": "IF(D6>150,D8*0.9,D8)"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "2"
                  },
                  {
                    "resaltada": false,
                    "valor": "IF(140>150,D8*0.9,D8)"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "3"
                  },
                  {
                    "resaltada": false,
                    "valor": "IF(FALSE,D8*0.9,D8)"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "4"
                  },
                  {
                    "resaltada": false,
                    "valor": "154"
                  }
                ]
              ],
              "nombre": "el descuento, paso a paso"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": {
          "items": [
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "¿En qué paso se ve un número que no esperabas?"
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
                    "value": "¿Cuál es el fallo?"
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
                    "value": "Escribe la fórmula correcta. ¿Cuánto da?"
                  }
                ],
                "tipo": "texto"
              }
            ]
          ],
          "start": 1
        },
        "tipo": "lista"
      }
    ],
    "ensena": "evaluar-formula",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Ver un error dentro del cuadro y ponerse a buscar un fallo que no existe. Supón que otra celda tiene "
          },
          {
            "type": "inlineCode",
            "value": "=IF(D6>100,D6*0.9,D6)"
          },
          {
            "type": "text",
            "value": ", un descuento para sumas de más de 100, y muestra 126, lo correcto. Al evaluarla puede aparecer "
          },
          {
            "type": "inlineCode",
            "value": "#N/A"
          },
          {
            "type": "text",
            "value": " en el lugar de la última parte."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La causa: como la condición se cumple, Excel no necesita esa última parte y no la calcula. Mira el resultado final. Si es bueno, ese "
          },
          {
            "type": "inlineCode",
            "value": "#N/A"
          },
          {
            "type": "text",
            "value": " no significa nada."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/auditoria-y-rendimiento/evaluar-formula-y-errores",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En un video, un mago hace desaparecer una moneda. A velocidad normal no ves cómo. Lo pasas imagen por imagen:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "El video imagen por imagen. En la 1 y en la 2, la moneda está en la mano izquierda. En la 3, resaltada, entra en la manga. En la 4 no se ve.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "imagen",
                  "resaltada": false
                },
                {
                  "nombre": "la moneda",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "1"
                  },
                  {
                    "resaltada": false,
                    "valor": "en la mano izquierda"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "2"
                  },
                  {
                    "resaltada": false,
                    "valor": "en la mano izquierda"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "3"
                  },
                  {
                    "resaltada": true,
                    "valor": "entra en la manga"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "4"
                  },
                  {
                    "resaltada": false,
                    "valor": "no se ve"
                  }
                ]
              ],
              "nombre": "el video"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "El truco está en la imagen 3. Con una fórmula pasa igual: miras cada paso hasta ver el que no esperabas."
          }
        ],
        "tipo": "texto"
      }
    ],
    "nota": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Si tu versión de Excel no tiene este botón, haz lo mismo a mano: escribe cada parte en una celda vacía. "
          },
          {
            "type": "inlineCode",
            "value": "=D7/2"
          },
          {
            "type": "text",
            "value": " da 7, y ahí ves lo que se está dividiendo."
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
            "value": "A ver cómo Excel resuelve una fórmula, parte por parte, para encontrar dónde se equivoca."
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
            "value": "El taller te deja pagar hoy la mitad de los 154. Escribes una fórmula con la suma, el impuesto y un 2 para dividir. Te da 147, casi todo. No hay ningún aviso de error. ¿Qué parte está mal?"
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
            "value": "Antes de cada pulsación, di en voz alta qué número esperas. El fallo está en el primero que no coincide."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/office/evaluar-una-f%C3%B3rmula-anidada-paso-a-paso-59a201ae-d1dc-4b15-8586-a70aa409b8a7",
    "requiere": [
      "analisis-de-datos/excel/auditoria-y-rendimiento/definicion",
      "analisis-de-datos/excel/formulas-y-operadores/precedencia-y-parentesis",
      "analisis-de-datos/excel/funciones-logicas/if"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "inlineCode",
            "value": "140+14"
          },
          {
            "type": "text",
            "value": ", porque está entre paréntesis. Da 154. Solo queda 154/2, que es 77."
          }
        ],
        "tipo": "texto"
      }
    ],
    "solucion": [
      {
        "datos": {
          "items": [
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "En el 2. Dice 140, y tu total es 154."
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
                    "value": "La condición compara D6, la suma sin impuesto, en vez de D8, el total."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "inlineCode",
                    "value": "=IF(D8>150,D8*0.9,D8)"
                  },
                  {
                    "type": "text",
                    "value": ". 154 es más que 150, así que da 154 × 0.9 = 138.6."
                  }
                ],
                "tipo": "texto"
              }
            ]
          ],
          "start": 1
        },
        "tipo": "lista"
      }
    ],
    "terminos": [
      "Evaluar fórmula"
    ],
    "titulo": "Evaluar fórmula"
  },
  "analisis-de-datos/excel/auditoria-y-rendimiento/funciones-volatiles": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Imagina que todavía no fijaste el sorteo y que E2 contiene "
          },
          {
            "type": "inlineCode",
            "value": "=INDEX(B2:B5,D2)"
          },
          {
            "type": "text",
            "value": ", que da el nombre que está en esa posición de la lista. INDEX no es volátil. ¿Puede cambiar E2 cuando escribes algo en otra celda?"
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
            "value": "Con cálculo automático, Excel solo vuelve a calcular las fórmulas que dependen de lo que cambiaste. Una "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "función volátil"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (volatile function) es la excepción: se calcula otra vez en cada cambio, aunque ese cambio no tenga que ver con ella. Y con ella, todas las fórmulas que la usan."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Son volátiles, entre otras:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "items": [
            [
              {
                "datos": [
                  {
                    "children": [
                      {
                        "type": "text",
                        "value": "RANDBETWEEN"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " (ALEATORIO.ENTRE), que da un número entero al azar entre dos límites, y RAND (ALEATORIO), que da un decimal al azar entre 0 y 1."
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
                    "value": "TODAY (HOY) y NOW (AHORA), la fecha y la hora."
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
                    "value": "OFFSET (DESREF) e INDIRECT (INDIRECTO), que buscan una celda por su posición o por su dirección."
                  }
                ],
                "tipo": "texto"
              }
            ]
          ],
          "start": null
        },
        "tipo": "lista"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La mayoría de las funciones no lo son. SUM, IF, XLOOKUP o INDEX esperan a que cambien sus datos."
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
                        "value": "Abre taller.xlsx, añade una hoja con el botón + (Nueva hoja) y llámala Sorteo. Escribe esta lista empezando en A1."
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
              "descripcion": "Los cuatro clientes del sorteo. 1, Ana. 2, Luis. 3, Eva. 4, Leo.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "número",
                      "resaltada": false
                    },
                    {
                      "nombre": "cliente",
                      "resaltada": false
                    }
                  ],
                  "filas": [
                    [
                      {
                        "resaltada": false,
                        "valor": "1"
                      },
                      {
                        "resaltada": false,
                        "valor": "Ana"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "2"
                      },
                      {
                        "resaltada": false,
                        "valor": "Luis"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "3"
                      },
                      {
                        "resaltada": false,
                        "valor": "Eva"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "4"
                      },
                      {
                        "resaltada": false,
                        "valor": "Leo"
                      }
                    ]
                  ],
                  "nombre": "Sorteo"
                }
              ]
            },
            "tipo": "datos"
          },
          {
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En D1 escribe gana y en D2, esta fórmula. Pulsa Entrar. El 1 y el 4 son los límites: el número más bajo y el más alto que pueden salir."
                      }
                    ],
                    "tipo": "texto"
                  }
                ]
              ],
              "start": 2
            },
            "tipo": "lista"
          },
          {
            "datos": {
              "code": "=RANDBETWEEN(1,4)",
              "language": "excel",
              "probar": false
            },
            "tipo": "codigo"
          },
          {
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Mira qué número sale. Después escribe listo en D4 y pulsa Entrar, sin dejar de mirar D2. El número cambia. Si sale el mismo, escribe otra palabra en D4: con cuatro números, a veces se repite."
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
                        "value": "Ahora fija el resultado. Selecciona D2 y pulsa Ctrl+C."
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
                        "value": "Sin moverte de D2, en la pestaña Inicio (Home), abre la flecha ▾ de Pegar (Paste) y elige Valores (Values). En Excel son iconos, y el nombre aparece al pasar el ratón por encima."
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
              "descripcion": "La pestaña Inicio elegida. Debajo, el botón Pegar con su lista abierta, con el nombre de cada icono. Valores está elegido.",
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
                  "resaltada": false,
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
                  "elegido": "Valores",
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
                        "value": "Pulsa Esc para quitar el borde que parpadea."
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
        "id": "analisis-de-datos/excel/auditoria-y-rendimiento/funciones-volatiles/1",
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
              "descripcion": "La hoja Sorteo. Los clientes son 1 Ana, 2 Luis, 3 Eva y 4 Leo. D2 está seleccionada y muestra 2. La barra de fórmulas dice 2, sin fórmula. En D4 dice listo.",
              "hoja": {
                "columns": [
                  "A",
                  "B",
                  "C",
                  "D"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Sorteo",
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
                        "value": "número"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
                        "selected": false,
                        "tabla": null,
                        "value": "cliente"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C1",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D1",
                        "selected": false,
                        "tabla": null,
                        "value": "gana"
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
                        "value": "1"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2",
                        "selected": false,
                        "tabla": null,
                        "value": "Ana"
                      },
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
                        "ref": "A3",
                        "selected": false,
                        "tabla": null,
                        "value": "2"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": null,
                        "value": "Luis"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C3",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D3",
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
                        "ref": "A4",
                        "selected": false,
                        "tabla": null,
                        "value": "3"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
                        "selected": false,
                        "tabla": null,
                        "value": "Eva"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C4",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D4",
                        "selected": false,
                        "tabla": null,
                        "value": "listo"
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
                        "value": "4"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B5",
                        "selected": false,
                        "tabla": null,
                        "value": "Leo"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C5",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D5",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 5
                  }
                ],
                "selection": "D2",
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
                  "valor": "taller.xlsx - Excel"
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
                  "valor": "D2"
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
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "2"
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
                  "activa": "Sorteo",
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
                    "Factura",
                    "Piezas",
                    "Sorteo"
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
                "value": "Aquí quedó un 2: ganó Luis. A ti puede salirte otro número. Lo importante está en la barra de fórmulas: ya no dice RANDBETWEEN, dice un número. Escribe lo que quieras en la hoja y no se moverá."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Borra la palabra de D4 y guarda el libro."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Hacer un sorteo y fijar el resultado"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una hoja tiene estas cinco fórmulas. Escribes tu nombre en Z1, una celda que ninguna usa. Hazlo en papel."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "F1 contiene =SUM(D2:D5). F2, =NOW(). F3, =INDIRECT(\"D8\"). F4, =F2+1. F5, =INDEX(D2:D5,2).",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "celda",
                  "resaltada": false
                },
                {
                  "nombre": "contiene",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "F1"
                  },
                  {
                    "resaltada": false,
                    "valor": "=SUM(D2:D5)"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "F2"
                  },
                  {
                    "resaltada": false,
                    "valor": "=NOW()"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "F3"
                  },
                  {
                    "resaltada": false,
                    "valor": "=INDIRECT(\"D8\")"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "F4"
                  },
                  {
                    "resaltada": false,
                    "valor": "=F2+1"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "F5"
                  },
                  {
                    "resaltada": false,
                    "valor": "=INDEX(D2:D5,2)"
                  }
                ]
              ],
              "nombre": "la hoja"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": {
          "items": [
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "¿Qué fórmulas vuelve a calcular Excel?"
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
                    "value": "De esas, ¿cuáles pueden mostrar algo distinto?"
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
                    "value": "¿Qué cambia si copias F2 y pegas su valor encima?"
                  }
                ],
                "tipo": "texto"
              }
            ]
          ],
          "start": 1
        },
        "tipo": "lista"
      }
    ],
    "ensena": "funcion-volatil",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Guardar el libro con la fórmula y dar el sorteo por hecho. Al día siguiente lo abres delante de los clientes y puede ganar otra persona."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La causa: al abrir el libro, Excel vuelve a calcular las funciones volátiles. Guardar conserva la fórmula, no el número que salió. Pega los valores antes de anunciar nada."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/auditoria-y-rendimiento/funciones-volatiles",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Hay un dado sobre una mesa que tiembla con cualquier toque:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Lo que pasa en la mesa. Lanzas el dado y dice 3. Ana deja un vaso y dice 1. Leo se apoya y dice 4.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "qué pasa",
                  "resaltada": false
                },
                {
                  "nombre": "el dado dice",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "lo lanzas"
                  },
                  {
                    "resaltada": false,
                    "valor": "3"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Ana deja un vaso"
                  },
                  {
                    "resaltada": false,
                    "valor": "1"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Leo se apoya"
                  },
                  {
                    "resaltada": false,
                    "valor": "4"
                  }
                ]
              ],
              "nombre": "la mesa"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Nadie volvió a lanzar el dado. Alguien tocó la mesa y eso bastó. Si quieres conservar el 3, anótalo en un papel."
          }
        ],
        "tipo": "texto"
      }
    ],
    "nota": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En un libro grande, miles de fórmulas con OFFSET o INDIRECT hacen lento cada cambio, porque Excel las repite todas. Para leer una posición de una lista, INDEX da lo mismo y solo se calcula cuando cambian sus datos."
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
            "value": "A saber qué funciones se calculan de nuevo con cualquier cambio, y a fijar su resultado."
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
            "value": "El taller sortea una revisión gratis entre cuatro clientes. Pides a Excel un número al azar y sale el 3, Eva. Escribes su nombre en otra celda para no olvidarlo y el número cambia a 1."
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
            "value": "Antes de anunciar o imprimir un número al azar, pega su valor."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Volver a calcular no siempre es cambiar."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://learn.microsoft.com/es-es/office/vba/excel/concepts/excel-performance/excel-improving-calculation-performance",
    "requiere": [
      "analisis-de-datos/excel/auditoria-y-rendimiento/calculo-automatico-y-manual",
      "analisis-de-datos/excel/edicion-y-pegado/pegado-especial",
      "analisis-de-datos/excel/fechas-y-horas/today-y-now",
      "analisis-de-datos/excel/formulas-reutilizables-y-matrices/offset-e-indirect"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Sí. E2 usa D2, y D2 se calcula de nuevo con cada cambio. Si sale otro número, E2 muestra otro nombre. INDEX no es volátil, pero depende de una celda con una función que sí lo es."
          }
        ],
        "tipo": "texto"
      }
    ],
    "solucion": [
      {
        "datos": {
          "items": [
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "F2 y F3, porque sus funciones son volátiles, y F4, porque usa F2."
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
                    "value": "F2 y F4, si ya pasó un minuto. F3 lee D8, que no ha cambiado, y muestra lo mismo."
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
                    "value": "F2 queda con la hora de ese momento, sin fórmula. F4 ya no depende de una función volátil, y las dos dejan de moverse."
                  }
                ],
                "tipo": "texto"
              }
            ]
          ],
          "start": 1
        },
        "tipo": "lista"
      }
    ],
    "terminos": [
      "función volátil",
      "funciones volátiles",
      "RANDBETWEEN",
      "ALEATORIO.ENTRE",
      "RAND",
      "ALEATORIO"
    ],
    "titulo": "Funciones volátiles"
  },
  "analisis-de-datos/excel/auditoria-y-rendimiento/mostrar-formulas": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Esta columna calcula unidades por precio, de la fila 2 a la 5. ¿Qué dos celdas revisarías y por qué?"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Lo que se lee en cada celda. D2, =B2*C2. D3, =B3*C3. D4, 75. D5, =B5*C4.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "celda",
                  "resaltada": false
                },
                {
                  "nombre": "se lee",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "D2"
                  },
                  {
                    "resaltada": false,
                    "valor": "=B2*C2"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "D3"
                  },
                  {
                    "resaltada": false,
                    "valor": "=B3*C3"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "D4"
                  },
                  {
                    "resaltada": false,
                    "valor": "75"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "D5"
                  },
                  {
                    "resaltada": false,
                    "valor": "=B5*C4"
                  }
                ]
              ],
              "nombre": "importes, a la vista"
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
            "children": [
              {
                "type": "text",
                "value": "Mostrar fórmulas"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (Show Formulas) es un botón que cambia lo que se ve en la hoja. Cada celda deja de mostrar su resultado y muestra lo que guarda: la fórmula, o el número tal como está guardado, sin su formato. Por eso un 10% se ve como 0.1."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Solo cambia la vista. Los datos y los resultados siguen ahí. Al pulsar el botón otra vez, vuelven los resultados."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Está en la pestaña Fórmulas (Formulas) de la cinta. Allí los botones van reunidos en bloques, y debajo de cada bloque está su nombre. El de este botón se llama Auditoría de fórmulas (Formula Auditing)."
          }
        ],
        "tipo": "texto"
      }
    ],
    "ejemplos": [
      {
        "contenido": [
          {
            "datos": [
              {
                "type": "text",
                "value": "Alguien cambió el impuesto sin avisar. Vas a hacer tú ese cambio, para practicar."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Abre taller.xlsx (Archivo > Abrir; en inglés, File > Open). En D7 de la hoja Factura escribe "
                      },
                      {
                        "type": "inlineCode",
                        "value": "=D6*5%"
                      },
                      {
                        "type": "text",
                        "value": " y pulsa Entrar. D7 muestra 7 y el total baja a 147. Nada en la hoja dice por qué."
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
                        "value": "Vuelve a seleccionar D7. En la pestaña Fórmulas, pulsa el botón Mostrar fórmulas."
                      }
                    ],
                    "tipo": "texto"
                  }
                ]
              ],
              "start": 1
            },
            "tipo": "lista"
          }
        ],
        "id": "analisis-de-datos/excel/auditoria-y-rendimiento/mostrar-formulas/1",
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
              "descripcion": "La hoja Factura con las fórmulas a la vista. En la columna D se leen =B2*C2, =B3*C3, =B4*C4, =B5*C5, =SUM(D2:D5), =D6*5% y =D6+D7. En B7 se lee 0.1 en vez de 10%. D7 está seleccionada.",
              "hoja": {
                "columns": [
                  "A",
                  "B",
                  "C",
                  "D"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Factura",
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
                        "value": "trabajo"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
                        "selected": false,
                        "tabla": null,
                        "value": "horas"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C1",
                        "selected": false,
                        "tabla": null,
                        "value": "precio"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D1",
                        "selected": false,
                        "tabla": null,
                        "value": "importe"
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
                        "value": "frenos"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2",
                        "selected": false,
                        "tabla": null,
                        "value": "2"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C2",
                        "selected": false,
                        "tabla": null,
                        "value": "20"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D2",
                        "selected": false,
                        "tabla": null,
                        "value": "=B2*C2"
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
                        "value": "ruedas"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": null,
                        "value": "1"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C3",
                        "selected": false,
                        "tabla": null,
                        "value": "20"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D3",
                        "selected": false,
                        "tabla": null,
                        "value": "=B3*C3"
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
                        "value": "pintura"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
                        "selected": false,
                        "tabla": null,
                        "value": "3"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C4",
                        "selected": false,
                        "tabla": null,
                        "value": "20"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D4",
                        "selected": false,
                        "tabla": null,
                        "value": "=B4*C4"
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
                        "value": "cadena"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B5",
                        "selected": false,
                        "tabla": null,
                        "value": "1"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C5",
                        "selected": false,
                        "tabla": null,
                        "value": "20"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D5",
                        "selected": false,
                        "tabla": null,
                        "value": "=B5*C5"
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
                        "value": "suma"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B6",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C6",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D6",
                        "selected": false,
                        "tabla": null,
                        "value": "=SUM(D2:D5)"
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
                        "value": "impuesto"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B7",
                        "selected": false,
                        "tabla": null,
                        "value": "0.1"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C7",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D7",
                        "selected": true,
                        "tabla": null,
                        "value": "=D6*5%"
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
                        "value": "total"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B8",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C8",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D8",
                        "selected": false,
                        "tabla": null,
                        "value": "=D6+D7"
                      }
                    ],
                    "fija": false,
                    "number": 8
                  }
                ],
                "selection": "D7",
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
                  "valor": "taller.xlsx - Excel"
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
                  "valor": "D7"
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
                  "valor": "=D6*5%"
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
                  "activa": "Factura",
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
                    "Factura"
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
                "value": "Lee la columna D de arriba abajo:"
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "De D2 a D5 todas hacen lo mismo, cada una con su fila."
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
                        "value": "D6 suma las cuatro."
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
                        "value": "D7 no nombra B7, la celda del impuesto. Alguien escribió 5% dentro de la fórmula. B7 dice 10% y no lo usa nadie."
                      }
                    ],
                    "tipo": "texto"
                  }
                ]
              ],
              "start": null
            },
            "tipo": "lista"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Arréglalo: en D7 escribe "
              },
              {
                "type": "inlineCode",
                "value": "=D6*B7"
              },
              {
                "type": "text",
                "value": " y pulsa Entrar. Después pulsa Mostrar fórmulas otra vez, para volver a los resultados. D7 muestra 14 y el total es 154. Guarda el libro."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Encontrar un número escondido"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Eva calculó la comida de una fiesta para 12 personas. Pulsaste Mostrar fórmulas y ves esto. Hazlo en papel."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "La hoja de la fiesta, con los títulos en la fila 1. Pasta, en la fila 2: precio 3 y 12 personas. Fruta, en la fila 3: precio 2 y 12 personas. Postre, en la fila 4: precio 4 y 12 personas. Suma, en la fila 5. Las fórmulas de la columna D: D2 es =B2*C2, D3 es =B3*C3, D4 es =B4*12 y D5 es =SUM(D2:D4).",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "plato",
                  "resaltada": false
                },
                {
                  "nombre": "precio",
                  "resaltada": false
                },
                {
                  "nombre": "personas",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "pasta"
                  },
                  {
                    "resaltada": false,
                    "valor": "3"
                  },
                  {
                    "resaltada": false,
                    "valor": "12"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "fruta"
                  },
                  {
                    "resaltada": false,
                    "valor": "2"
                  },
                  {
                    "resaltada": false,
                    "valor": "12"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "postre"
                  },
                  {
                    "resaltada": false,
                    "valor": "4"
                  },
                  {
                    "resaltada": false,
                    "valor": "12"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "suma"
                  },
                  {
                    "resaltada": false,
                    "valor": "…"
                  },
                  {
                    "resaltada": false,
                    "valor": "…"
                  }
                ]
              ],
              "nombre": "fiesta, desde A1"
            },
            {
              "columnas": [
                {
                  "nombre": "celda",
                  "resaltada": false
                },
                {
                  "nombre": "fórmula",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "D2"
                  },
                  {
                    "resaltada": false,
                    "valor": "=B2*C2"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "D3"
                  },
                  {
                    "resaltada": false,
                    "valor": "=B3*C3"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "D4"
                  },
                  {
                    "resaltada": false,
                    "valor": "=B4*12"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "D5"
                  },
                  {
                    "resaltada": false,
                    "valor": "=SUM(D2:D4)"
                  }
                ]
              ],
              "nombre": "totales, columna D"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": {
          "items": [
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "¿Qué fórmula tiene un número escondido? ¿Está mal el total de hoy?"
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
                    "value": "Al final van 15 personas. Eva escribe 15 en C2, C3 y C4. ¿Qué muestra cada total?"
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
                    "value": "¿Cuánto dinero le faltará si compra con esa hoja? ¿Cómo se corrige?"
                  }
                ],
                "tipo": "texto"
              }
            ]
          ],
          "start": 1
        },
        "tipo": "lista"
      }
    ],
    "ensena": "mostrar-formulas",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Creer que la hoja se estropeó. Abres un libro y en todas las celdas salen fórmulas en vez de resultados. No falta nada: alguien lo guardó con esta vista puesta. Pulsa Mostrar fórmulas y vuelven los números."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Si le pasa a una sola celda, la causa suele ser otra: tenía el formato Texto cuando escribiste la fórmula, y Excel la guardó como letras. Elige el formato normal (General, en la lista de formatos de número) y escribe la fórmula de nuevo."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/auditoria-y-rendimiento/mostrar-formulas",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Tres personas traen un flan a una fiesta. Los tres se ven iguales. Pides que cada una ponga su receta al lado:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Los tres flanes se ven iguales. Receta de Ana: leche, huevo y azúcar. Receta de Leo, resaltada: leche, huevo y sal. Receta de Eva: leche, huevo y azúcar.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "quién",
                  "resaltada": false
                },
                {
                  "nombre": "se ve",
                  "resaltada": false
                },
                {
                  "nombre": "receta",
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
                    "valor": "flan"
                  },
                  {
                    "resaltada": false,
                    "valor": "leche, huevo, azúcar"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Leo"
                  },
                  {
                    "resaltada": false,
                    "valor": "flan"
                  },
                  {
                    "resaltada": true,
                    "valor": "leche, huevo, sal"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Eva"
                  },
                  {
                    "resaltada": false,
                    "valor": "flan"
                  },
                  {
                    "resaltada": false,
                    "valor": "leche, huevo, azúcar"
                  }
                ]
              ],
              "nombre": "los flanes"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Con las recetas juntas no hace falta probarlos. La de Leo no se parece a las otras."
          }
        ],
        "tipo": "texto"
      }
    ],
    "nota": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Para dejar la fórmula de una sola celda a la vista, al lado de su resultado, usa FORMULATEXT (FORMULATEXTO). En una celda vacía, "
          },
          {
            "type": "inlineCode",
            "value": "=FORMULATEXT(D6)"
          },
          {
            "type": "text",
            "value": " muestra "
          },
          {
            "type": "inlineCode",
            "value": "=SUM(D2:D5)"
          },
          {
            "type": "text",
            "value": " como texto. Si la celda no tiene fórmula, da el error "
          },
          {
            "type": "inlineCode",
            "value": "#N/A"
          },
          {
            "type": "text",
            "value": ". Si lo pruebas en la factura, borra después esa celda."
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
            "value": "A ver todas las fórmulas de una hoja a la vez, cada una en su celda."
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
            "value": "En la factura del taller hiciste clic en siete celdas para leer la barra de fórmulas. En una hoja con 200 importes tardarías mucho, y es fácil saltarse justo la que está mal."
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
            "value": "Busca la celda que no se parece a sus vecinas."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Un número metido dentro de una fórmula no se ve en la hoja, y nadie se acuerda de cambiarlo."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/office/mostrar-u-ocultar-f%C3%B3rmulas-f7f5ab4e-bf24-4efc-8fc9-0c1b77a5356f",
    "requiere": [
      "analisis-de-datos/excel/auditoria-y-rendimiento/definicion",
      "analisis-de-datos/excel/metricas-de-negocio/porcentaje-y-ratio"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "D4, porque tiene un número escrito a mano donde las demás tienen una fórmula. D5, porque multiplica las unidades de la fila 5 por el precio de la fila 4. Las que siguen el patrón son D2 y D3."
          }
        ],
        "tipo": "texto"
      }
    ],
    "solucion": [
      {
        "datos": {
          "items": [
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "La del postre, D4. Hoy está bien, porque 4 × 12 = 48. Por eso nadie lo nota."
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
                    "value": "Pasta 45, fruta 30 y postre 48. El postre no se movió. La suma dice 123."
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
                    "value": "El postre para 15 cuesta 60, y la suma correcta es 135. Le faltarán 12. Se corrige con "
                  },
                  {
                    "type": "inlineCode",
                    "value": "=B4*C4"
                  },
                  {
                    "type": "text",
                    "value": "."
                  }
                ],
                "tipo": "texto"
              }
            ]
          ],
          "start": 1
        },
        "tipo": "lista"
      }
    ],
    "terminos": [
      "Mostrar fórmulas",
      "FORMULATEXT",
      "FORMULATEXTO"
    ],
    "titulo": "Mostrar fórmulas"
  },
  "analisis-de-datos/excel/auditoria-y-rendimiento/precedentes-y-dependientes": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Haces clic en B4, las horas de pintura, y pulsas Rastrear dependientes tres veces. ¿A qué celdas llegan las flechas con cada pulsación?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "definicion": [
      {
        "datos": {
          "items": [
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Los "
                  },
                  {
                    "children": [
                      {
                        "type": "text",
                        "value": "precedentes"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " (precedents) de una fórmula son las celdas que usa. De ahí viene el número."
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
                    "value": "Los "
                  },
                  {
                    "children": [
                      {
                        "type": "text",
                        "value": "dependientes"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " (dependents) de una celda son las fórmulas que la usan. Es lo que se moverá si la cambias."
                  }
                ],
                "tipo": "texto"
              }
            ]
          ],
          "start": null
        },
        "tipo": "lista"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Una celda puede ser las dos cosas. En la factura, D6 usa los importes y a su vez la usan el impuesto y el total."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "En la pestaña Fórmulas (Formulas), en el bloque Auditoría de fórmulas (Formula Auditing), hay tres botones:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "items": [
            [
              {
                "datos": [
                  {
                    "children": [
                      {
                        "type": "text",
                        "value": "Rastrear precedentes"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " (Trace Precedents) dibuja flechas azules desde las celdas usadas hasta la fórmula."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "children": [
                      {
                        "type": "text",
                        "value": "Rastrear dependientes"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " (Trace Dependents) las dibuja desde la celda hasta las fórmulas que la usan."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "children": [
                      {
                        "type": "text",
                        "value": "Quitar flechas"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " (Remove Arrows) las borra."
                  }
                ],
                "tipo": "texto"
              }
            ]
          ],
          "start": null
        },
        "tipo": "lista"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Cada vez que pulsas de nuevo uno de los dos primeros, las flechas avanzan un paso más."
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
                        "value": "Abre taller.xlsx en la hoja Factura y haz clic en D2, el importe de los frenos."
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
                        "value": "En la pestaña Fórmulas, pulsa Rastrear precedentes."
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
              "descripcion": "La hoja Factura. D2, el importe de los frenos, está seleccionada y muestra 40. Le llegan dos flechas, desde las 2 horas de B2 y desde el precio 20 de C2.",
              "hoja": {
                "columns": [
                  "A",
                  "B",
                  "C",
                  "D"
                ],
                "flechas": [
                  [
                    "B2",
                    "D2"
                  ],
                  [
                    "C2",
                    "D2"
                  ]
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Factura",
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
                        "value": "trabajo"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
                        "selected": false,
                        "tabla": null,
                        "value": "horas"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C1",
                        "selected": false,
                        "tabla": null,
                        "value": "precio"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D1",
                        "selected": false,
                        "tabla": null,
                        "value": "importe"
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
                        "value": "frenos"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2",
                        "selected": false,
                        "tabla": null,
                        "trazos": [
                          {
                            "eje": "fila",
                            "tramo": "inicio"
                          }
                        ],
                        "value": "2"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C2",
                        "selected": false,
                        "tabla": null,
                        "trazos": [
                          {
                            "eje": "fila",
                            "tramo": "paso"
                          },
                          {
                            "eje": "fila",
                            "tramo": "inicio"
                          }
                        ],
                        "value": "20"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D2",
                        "selected": true,
                        "tabla": null,
                        "trazos": [
                          {
                            "eje": "fila",
                            "tramo": "punta"
                          }
                        ],
                        "value": "40"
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
                        "value": "ruedas"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": null,
                        "value": "1"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C3",
                        "selected": false,
                        "tabla": null,
                        "value": "20"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D3",
                        "selected": false,
                        "tabla": null,
                        "value": "20"
                      }
                    ],
                    "fija": false,
                    "number": 3
                  }
                ],
                "selection": "D2",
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
                  "valor": "taller.xlsx - Excel"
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
                  "valor": "D2"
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
                  "valor": "=B2*C2"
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
                  "activa": "Factura",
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
                    "Factura"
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
                "value": "El punto marca dónde empieza cada flecha: B2, las horas, y C2, el precio. Los 40 salen de ahí. En Excel, las flechas de una misma fila se dibujan una encima de otra: verás una sola línea con dos puntos."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Pulsa Quitar flechas."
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
                        "value": "Haz clic en D6, la suma, y pulsa Rastrear dependientes."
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
        "id": "analisis-de-datos/excel/auditoria-y-rendimiento/precedentes-y-dependientes/1",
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
              "descripcion": "La hoja Factura. D6, la suma, está seleccionada y muestra 140. De ella salen dos flechas hacia abajo, una hasta el impuesto, en D7, y otra hasta el total, en D8.",
              "hoja": {
                "columns": [
                  "A",
                  "B",
                  "C",
                  "D"
                ],
                "flechas": [
                  [
                    "D6",
                    "D7"
                  ],
                  [
                    "D6",
                    "D8"
                  ]
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Factura",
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
                        "value": "trabajo"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
                        "selected": false,
                        "tabla": null,
                        "value": "horas"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C1",
                        "selected": false,
                        "tabla": null,
                        "value": "precio"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D1",
                        "selected": false,
                        "tabla": null,
                        "value": "importe"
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
                        "value": "frenos"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2",
                        "selected": false,
                        "tabla": null,
                        "value": "2"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C2",
                        "selected": false,
                        "tabla": null,
                        "value": "20"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D2",
                        "selected": false,
                        "tabla": null,
                        "value": "40"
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
                        "value": "ruedas"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": null,
                        "value": "1"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C3",
                        "selected": false,
                        "tabla": null,
                        "value": "20"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D3",
                        "selected": false,
                        "tabla": null,
                        "value": "20"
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
                        "value": "pintura"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
                        "selected": false,
                        "tabla": null,
                        "value": "3"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C4",
                        "selected": false,
                        "tabla": null,
                        "value": "20"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D4",
                        "selected": false,
                        "tabla": null,
                        "value": "60"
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
                        "value": "cadena"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B5",
                        "selected": false,
                        "tabla": null,
                        "value": "1"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C5",
                        "selected": false,
                        "tabla": null,
                        "value": "20"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D5",
                        "selected": false,
                        "tabla": null,
                        "value": "20"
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
                        "value": "suma"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B6",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C6",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D6",
                        "selected": true,
                        "tabla": null,
                        "trazos": [
                          {
                            "eje": "columna",
                            "tramo": "inicio"
                          }
                        ],
                        "value": "140"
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
                        "value": "impuesto"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B7",
                        "selected": false,
                        "tabla": null,
                        "value": "10%"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C7",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D7",
                        "selected": false,
                        "tabla": null,
                        "trazos": [
                          {
                            "eje": "columna",
                            "tramo": "punta"
                          },
                          {
                            "eje": "columna",
                            "tramo": "paso"
                          }
                        ],
                        "value": "14"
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
                        "value": "total"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B8",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C8",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D8",
                        "selected": false,
                        "tabla": null,
                        "trazos": [
                          {
                            "eje": "columna",
                            "tramo": "punta"
                          }
                        ],
                        "value": "154"
                      }
                    ],
                    "fija": false,
                    "number": 8
                  }
                ],
                "selection": "D6",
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
                  "valor": "taller.xlsx - Excel"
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
                  "valor": "D6"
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
                  "valor": "=SUM(D2:D5)"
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
                  "activa": "Factura",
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
                    "Factura"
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
                "value": "Dos fórmulas usan la suma: el impuesto (D7) y el total (D8). Si cambia D6, cambian las dos. Para terminar, pulsa Quitar flechas."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Rastrear importe"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una hoja calcula cuánto pesa la masa de un pan. Hazlo en papel."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "La hoja de la masa. B1, panes, contiene 4. B2, huevos, =B1*2. B3, harina en gramos, =B1*300. B4, peso de los huevos, =B2*60. B5, masa en gramos, =B3+B4.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "celda",
                  "resaltada": false
                },
                {
                  "nombre": "qué es",
                  "resaltada": false
                },
                {
                  "nombre": "contiene",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "B1"
                  },
                  {
                    "resaltada": false,
                    "valor": "panes"
                  },
                  {
                    "resaltada": false,
                    "valor": "4"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "B2"
                  },
                  {
                    "resaltada": false,
                    "valor": "huevos"
                  },
                  {
                    "resaltada": false,
                    "valor": "=B1*2"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "B3"
                  },
                  {
                    "resaltada": false,
                    "valor": "harina (g)"
                  },
                  {
                    "resaltada": false,
                    "valor": "=B1*300"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "B4"
                  },
                  {
                    "resaltada": false,
                    "valor": "peso huevos"
                  },
                  {
                    "resaltada": false,
                    "valor": "=B2*60"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "B5"
                  },
                  {
                    "resaltada": false,
                    "valor": "masa (g)"
                  },
                  {
                    "resaltada": false,
                    "valor": "=B3+B4"
                  }
                ]
              ],
              "nombre": "masa"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": {
          "items": [
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "¿Qué precedentes tiene B5, sin pasar por otras celdas?"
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
                    "value": "¿Qué dependientes tiene B1, sin pasar por otras celdas?"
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
                    "value": "Cambias B1. ¿Qué otras celdas cambian, contando todos los pasos?"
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
                    "value": "¿Cuánto muestra B5 con 4 panes? ¿Y con 1?"
                  }
                ],
                "tipo": "texto"
              }
            ]
          ],
          "start": 1
        },
        "tipo": "lista"
      }
    ],
    "ensena": "rastreo-de-celdas",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Borrar una celda porque Rastrear dependientes no dibuja ninguna flecha. Excel avisa de que ninguna fórmula la usa, la borras, y la semana siguiente alguien abre otro libro que la leía y encuentra un 0."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La causa: las flechas no llegan a los libros que están cerrados. Antes de borrar algo de un libro compartido, pregunta quién lo usa o abre también esos libros."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/auditoria-y-rendimiento/precedentes-y-dependientes",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "El agua de un pueblo sale de un manantial, llega a un depósito y de ahí va a la fuente de la plaza."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "El manantial llena el depósito y el depósito llena la fuente de la plaza.",
          "pasos": [
            {
              "entradas": [],
              "nodos": [
                {
                  "rotulo": "Manantial"
                }
              ]
            },
            {
              "entradas": [
                {
                  "desde": "Manantial",
                  "hasta": "Depósito",
                  "rotulo": "llena"
                }
              ],
              "nodos": [
                {
                  "rotulo": "Depósito"
                }
              ]
            },
            {
              "entradas": [
                {
                  "desde": "Depósito",
                  "hasta": "Fuente de la plaza",
                  "rotulo": "llena"
                }
              ],
              "nodos": [
                {
                  "rotulo": "Fuente de la plaza"
                }
              ]
            }
          ],
          "raices": [],
          "relaciones": [
            "Manantial → Depósito: llena",
            "Depósito → Fuente de la plaza: llena"
          ],
          "tipo": "flujo"
        },
        "tipo": "diagrama"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Estás en el depósito. Si el agua sale turbia, miras hacia arriba: el manantial. Si vas a cerrar el depósito, miras hacia abajo: la fuente se quedará seca."
          }
        ],
        "tipo": "texto"
      }
    ],
    "nota": [
      {
        "datos": {
          "items": [
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Una flecha negra con un dibujo de hoja quiere decir que la celda está en otra hoja u otro libro."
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
                    "value": "Una flecha roja sale de una celda con un error de fórmula."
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
                    "value": "Las flechas desaparecen si cambias la fórmula o insertas filas."
                  }
                ],
                "tipo": "texto"
              }
            ]
          ],
          "start": null
        },
        "tipo": "lista"
      }
    ],
    "objetivo": [
      {
        "datos": [
          {
            "type": "text",
            "value": "A dibujar flechas que muestran de qué celdas sale un número y qué celdas lo usan."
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
            "value": "En la factura del taller vas a cambiar la suma. ¿Qué otros números se moverán? Y si un importe parece raro, ¿de qué celdas viene? En ocho filas lo ves leyendo. En una hoja grande, no."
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
            "value": "Antes de cambiar una celda, mira a quién afecta. Cuando un número te extrañe, mira de quién viene."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Las flechas dicen con qué celdas se hizo la cuenta. No dicen si la cuenta es la correcta."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/office/mostrar-las-relaciones-entre-las-f%C3%B3rmulas-y-las-celdas-a59bef2b-3701-46bf-8ff1-d3518771d507",
    "requiere": [
      "analisis-de-datos/excel/auditoria-y-rendimiento/definicion",
      "analisis-de-datos/excel/referencias/definicion",
      "analisis-de-datos/excel/referencias/entre-hojas-y-libros"
    ],
    "respuesta": [
      {
        "datos": {
          "items": [
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "A D4, el importe de la pintura."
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
                    "value": "A D6, la suma, que usa D4."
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
                    "value": "A D7 y D8, el impuesto y el total, que usan D6."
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
        "datos": [
          {
            "type": "text",
            "value": "Así sabes qué se mueve si cambias esas horas: cuatro números."
          }
        ],
        "tipo": "texto"
      }
    ],
    "solucion": [
      {
        "datos": {
          "items": [
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "B3 y B4."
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
                    "value": "B2 y B3."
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
                    "value": "Cuatro: B2 y B3 la usan, B4 usa B2, y B5 usa B3 y B4."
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
                    "value": "Con 4 panes, 1200 de harina y 8 huevos que pesan 480: 1680. Con 1 pan, 300 + 120 = 420."
                  }
                ],
                "tipo": "texto"
              }
            ]
          ],
          "start": 1
        },
        "tipo": "lista"
      }
    ],
    "terminos": [
      "precedente",
      "precedentes",
      "dependiente",
      "dependientes",
      "Rastrear precedentes",
      "Rastrear dependientes",
      "Quitar flechas"
    ],
    "titulo": "Precedentes y dependientes"
  },
  "analisis-de-datos/excel/auditoria-y-rendimiento/rangos-acotados-y-funciones-volatiles": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Tienes 500 pedidos, de la fila 2 a la 501. Dos fórmulas con SUMPRODUCT los usan: una, con "
          },
          {
            "type": "inlineCode",
            "value": "C2:C10000"
          },
          {
            "type": "text",
            "value": ", y la otra, con "
          },
          {
            "type": "inlineCode",
            "value": "C2:C501"
          },
          {
            "type": "text",
            "value": ". ¿Cuántas celdas de más recorre la primera? El mes que viene habrá 600 pedidos. ¿Qué le pasará a la segunda?"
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
            "value": "Un "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "rango acotado"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " cubre los datos y nada más."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Lo contrario es la columna entera. Se escribe con la letra dos veces: "
          },
          {
            "type": "inlineCode",
            "value": "E:E"
          },
          {
            "type": "text",
            "value": " es toda la columna E, desde la fila 1 hasta la última de la hoja."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Hay dos maneras de acotar:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "items": [
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Escribir la primera y la última celda, como "
                  },
                  {
                    "type": "inlineCode",
                    "value": "E2:E9"
                  },
                  {
                    "type": "text",
                    "value": ". Si llegan más filas, hay que cambiar la fórmula."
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
                    "value": "Usar una columna de una tabla de Excel, como "
                  },
                  {
                    "type": "inlineCode",
                    "value": "tSales[quantity]"
                  },
                  {
                    "type": "text",
                    "value": ". La tabla crece con los datos, y el rango crece con ella."
                  }
                ],
                "tipo": "texto"
              }
            ]
          ],
          "start": null
        },
        "tipo": "lista"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "SUM y SUMIF se detienen en la última fila usada, así que con ellas la columna entera no pesa. SUMPRODUCT recorre todas las celdas que le des."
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
              "descripcion": "La tabla tSales. Sus datos van de la fila 2 a la 9. En la 2, quantity 2 y unit_price 100. En la 3, 1 y 300. En la 4, 2 y 300. En la 9, 2 y 50.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "fila",
                      "resaltada": false
                    },
                    {
                      "nombre": "quantity",
                      "resaltada": false
                    },
                    {
                      "nombre": "unit_price",
                      "resaltada": false
                    }
                  ],
                  "filas": [
                    [
                      {
                        "resaltada": false,
                        "valor": "2"
                      },
                      {
                        "resaltada": false,
                        "valor": "2"
                      },
                      {
                        "resaltada": false,
                        "valor": "100"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "3"
                      },
                      {
                        "resaltada": false,
                        "valor": "1"
                      },
                      {
                        "resaltada": false,
                        "valor": "300"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "4"
                      },
                      {
                        "resaltada": false,
                        "valor": "2"
                      },
                      {
                        "resaltada": false,
                        "valor": "300"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "…"
                      },
                      {
                        "resaltada": false,
                        "valor": "…"
                      },
                      {
                        "resaltada": false,
                        "valor": "…"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "9"
                      },
                      {
                        "resaltada": false,
                        "valor": "2"
                      },
                      {
                        "resaltada": false,
                        "valor": "50"
                      }
                    ]
                  ],
                  "nombre": "Sales, tabla tSales"
                }
              ]
            },
            "tipo": "datos"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "En tSales, quantity son las unidades de cada pedido y está en la columna E. ¿Cuántas celdas recorre SUMPRODUCT si le das la columna entera?"
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Abre ventas.xlsx en Scratch, la hoja de pruebas. Escribe A2551 en el cuadro de nombres y pulsa Entrar."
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
                        "value": "Escribe la primera fórmula en A2551 y la segunda en A2552. Pulsa Entrar después de cada una y vuelve a seleccionar A2552."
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
              "code": "=ROWS(Sales!E:E)\n=ROWS(tSales[quantity])",
              "exampleId": "analisis-de-datos/excel/auditoria-y-rendimiento/rangos-acotados-y-funciones-volatiles/1",
              "exampleTitle": "Contar las filas que recorre",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "ROWS (FILAS) cuenta las filas de un rango, tengan datos o no."
              }
            ],
            "tipo": "texto"
          }
        ],
        "id": "analisis-de-datos/excel/auditoria-y-rendimiento/rangos-acotados-y-funciones-volatiles/1",
        "resultado": [
          {
            "datos": {
              "code": "1048576\n8",
              "language": "text",
              "probar": false
            },
            "tipo": "codigo"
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
              "descripcion": "Excel en la hoja Scratch. A2551 muestra 1048576 y A2552, seleccionada, muestra 8. La barra de fórmulas contiene =ROWS(tSales[quantity]).",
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
                        "ref": "A2551",
                        "selected": false,
                        "tabla": null,
                        "value": "1048576"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2551",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2551
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A2552",
                        "selected": true,
                        "tabla": null,
                        "value": "8"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2552",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2552
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A2553",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2553",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2553
                  }
                ],
                "selection": "A2552",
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
                  "valor": "A2552"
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
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "=ROWS(tSales[quantity])"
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
                "value": "La columna entera tiene más de un millón de celdas. Los pedidos ocupan 8. Si SUMPRODUCT multiplica dos columnas enteras, hace más de un millón de multiplicaciones para llegar a un resultado que sale con 8."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Contar las filas que recorre"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Un club guarda sus 40 socios de la fila 2 a la 41. Para saber cuánto cobra, multiplica las cuotas (columna B) por los meses (columna C):"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "code": "=SUMPRODUCT(B2:B2000*C2:C2000)",
          "language": "excel",
          "probar": false
        },
        "tipo": "codigo"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Hazlo en papel."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "items": [
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "¿Cuántas multiplicaciones hace la fórmula? ¿Cuántas harían falta?"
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
                    "value": "El libro tiene 50 fórmulas como esa. ¿Cuántas multiplicaciones hace en total? ¿Cuántas haría con rangos acotados?"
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
                    "value": "La tesorera propone cambiar 2000 por 41. ¿Qué pasará cuando llegue otro socio? ¿Qué le recomiendas?"
                  }
                ],
                "tipo": "texto"
              }
            ]
          ],
          "start": 1
        },
        "tipo": "lista"
      }
    ],
    "ensena": "rango-acotado",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Multiplicar dos columnas enteras con el signo "
          },
          {
            "type": "inlineCode",
            "value": "*"
          },
          {
            "type": "text",
            "value": ":"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "code": "=SUMPRODUCT(Sales!E:E*Sales!F:F)",
          "language": "excel",
          "probar": false
        },
        "tipo": "codigo"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Muestra "
          },
          {
            "type": "inlineCode",
            "value": "#VALUE!"
          },
          {
            "type": "text",
            "value": ". La causa está en la fila 1: la columna entera incluye los títulos, y Excel intenta multiplicar la palabra quantity por la palabra unit_price."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Dale solo los datos, "
          },
          {
            "type": "inlineCode",
            "value": "=SUMPRODUCT(tSales[quantity]*tSales[unit_price])"
          },
          {
            "type": "text",
            "value": ", y muestra 2100."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/auditoria-y-rendimiento/rangos-acotados-y-funciones-volatiles",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Perdiste las llaves en tu habitación. Puedes buscarlas allí o en todo el edificio:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Dos maneras de buscar las llaves. En tu habitación hay 8 cajones y las encuentras. En todo el edificio hay 4000 cajones y también las encuentras.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "dónde",
                  "resaltada": false
                },
                {
                  "nombre": "cajones",
                  "resaltada": false
                },
                {
                  "nombre": "¿están?",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "tu habitación"
                  },
                  {
                    "resaltada": false,
                    "valor": "8"
                  },
                  {
                    "resaltada": false,
                    "valor": "sí"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "el edificio"
                  },
                  {
                    "resaltada": false,
                    "valor": "4000"
                  },
                  {
                    "resaltada": false,
                    "valor": "sí"
                  }
                ]
              ],
              "nombre": "las llaves"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "El resultado es el mismo. Lo que cambia es el trabajo. Y en el edificio hay otro problema: puedes volver con unas llaves que no son tuyas."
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
            "value": "A darle a cada fórmula las celdas que tienen datos y ninguna más."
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
            "value": "Un libro se queda pensando unos segundos cada vez que anotas un pedido. Tiene pocos datos. Pero sus fórmulas recorren columnas enteras, y casi todo lo que recorren está vacío."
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
            "value": "Si dudas entre un rango enorme «por si acaso» y uno justo, convierte los datos en tabla y no tendrás que elegir."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://learn.microsoft.com/es-es/office/vba/excel/concepts/excel-performance/excel-tips-for-optimizing-performance-obstructions",
    "requiere": [
      "analisis-de-datos/excel/auditoria-y-rendimiento/calculo-automatico-y-manual",
      "analisis-de-datos/excel/tablas-de-excel/referencias-estructuradas",
      "analisis-de-datos/excel/agregaciones-condicionales/sumproduct"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "La primera recorre 9999 celdas y solo 500 tienen datos: sobran 9499."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La segunda se quedará corta. Los 100 pedidos nuevos quedan fuera del cálculo y Excel no muestra ningún error. Con una tabla de Excel no pasa ninguna de las dos cosas."
          }
        ],
        "tipo": "texto"
      }
    ],
    "solucion": [
      {
        "datos": {
          "items": [
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "De la fila 2 a la 2000 hay 1999 filas, así que hace 1999. Harían falta 40."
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
                    "value": "50 × 1999 = 99950. Con rangos acotados, 50 × 40 = 2000."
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
                    "value": "El socio nuevo irá en la fila 42 y la fórmula no lo contará. Es mejor convertir los datos en una tabla de Excel y usar sus columnas."
                  }
                ],
                "tipo": "texto"
              }
            ]
          ],
          "start": 1
        },
        "tipo": "lista"
      }
    ],
    "terminos": [
      "rango acotado",
      "rangos acotados"
    ],
    "titulo": "Rangos acotados"
  },
  "analisis-de-datos/excel/auditoria-y-rendimiento/referencias-circulares": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Tres celdas contienen esto. ¿Hay una referencia circular? Empieza en B1 y sigue con el dedo de qué celda depende cada una."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "B1 contiene =C1*2. C1 contiene =D1+1. D1 contiene =B1.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "celda",
                  "resaltada": false
                },
                {
                  "nombre": "contiene",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "B1"
                  },
                  {
                    "resaltada": false,
                    "valor": "=C1*2"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "C1"
                  },
                  {
                    "resaltada": false,
                    "valor": "=D1+1"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "D1"
                  },
                  {
                    "resaltada": false,
                    "valor": "=B1"
                  }
                ]
              ],
              "nombre": "tres celdas"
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
            "value": "Una "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "referencia circular"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (circular reference) aparece cuando una fórmula necesita su propio resultado para calcularse. Puede pasar de dos maneras:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "items": [
            [
              {
                "datos": [
                  {
                    "children": [
                      {
                        "type": "text",
                        "value": "Directa:"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " la fórmula usa la celda donde está escrita, sola o dentro de un rango."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "children": [
                      {
                        "type": "text",
                        "value": "Indirecta:"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " pasa por otras celdas y vuelve. A1 usa B1, y B1 usa A1."
                  }
                ],
                "tipo": "texto"
              }
            ]
          ],
          "start": null
        },
        "tipo": "lista"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Excel no puede terminar esa cuenta. Avisa, y la celda muestra 0 o el último valor que tenía calculado."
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
                        "value": "Abre taller.xlsx en la hoja Factura. En D6 escribe esta fórmula, con un 6 al final en vez de un 5, y pulsa Entrar."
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
              "code": "=SUM(D2:D6)",
              "language": "excel",
              "probar": false
            },
            "tipo": "codigo"
          },
          {
            "datos": {
              "app": {
                "acento": "#107c41",
                "columnas": "minmax(0, 1fr)",
                "id": "excel-aviso",
                "nombre": "Excel · aviso",
                "plantilla": "\"titulo\" \"mensaje\" \"botones\""
              },
              "descripcion": "Un aviso de Excel. Dice que hay una o más referencias circulares, y sigue. Abajo tiene los botones Aceptar y Ayuda.",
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
                  "valor": "Microsoft Excel"
                },
                {
                  "activa": null,
                  "area": "mensaje",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en el centro del aviso",
                  "elegido": null,
                  "en": "Message",
                  "es": "Mensaje",
                  "id": "mensaje",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "Hay una o más referencias circulares…"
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
                    "Aceptar",
                    "Ayuda"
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
                        "value": "Pulsa Aceptar (OK) y vuelve a seleccionar D6."
                      }
                    ],
                    "tipo": "texto"
                  }
                ]
              ],
              "start": 2
            },
            "tipo": "lista"
          }
        ],
        "id": "analisis-de-datos/excel/auditoria-y-rendimiento/referencias-circulares/1",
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
              "descripcion": "La hoja Factura hasta la suma. D6 está seleccionada y muestra 0. Su fórmula es =SUM(D2:D6). Abajo, la barra de estado dice Referencias circulares: D6.",
              "hoja": {
                "columns": [
                  "A",
                  "B",
                  "C",
                  "D"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Factura",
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
                        "value": "trabajo"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
                        "selected": false,
                        "tabla": null,
                        "value": "horas"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C1",
                        "selected": false,
                        "tabla": null,
                        "value": "precio"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D1",
                        "selected": false,
                        "tabla": null,
                        "value": "importe"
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
                        "value": "frenos"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2",
                        "selected": false,
                        "tabla": null,
                        "value": "2"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C2",
                        "selected": false,
                        "tabla": null,
                        "value": "20"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D2",
                        "selected": false,
                        "tabla": null,
                        "value": "40"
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
                        "value": "ruedas"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": null,
                        "value": "1"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C3",
                        "selected": false,
                        "tabla": null,
                        "value": "20"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D3",
                        "selected": false,
                        "tabla": null,
                        "value": "20"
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
                        "value": "pintura"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
                        "selected": false,
                        "tabla": null,
                        "value": "3"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C4",
                        "selected": false,
                        "tabla": null,
                        "value": "20"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D4",
                        "selected": false,
                        "tabla": null,
                        "value": "60"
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
                        "value": "cadena"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B5",
                        "selected": false,
                        "tabla": null,
                        "value": "1"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C5",
                        "selected": false,
                        "tabla": null,
                        "value": "20"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D5",
                        "selected": false,
                        "tabla": null,
                        "value": "20"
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
                        "value": "suma"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B6",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C6",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "D6",
                        "selected": true,
                        "tabla": null,
                        "value": "0"
                      }
                    ],
                    "fija": false,
                    "number": 6
                  }
                ],
                "selection": "D6",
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
                  "valor": "taller.xlsx - Excel"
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
                  "valor": "D6"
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
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "=SUM(D2:D6)"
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
                  "activa": "Factura",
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
                    "Factura",
                    "Piezas"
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
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "Referencias circulares: D6"
                }
              ]
            },
            "tipo": "interfaz"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "La fórmula está en D6 y suma de D2 a D6. Para saber cuánto vale D6 necesita saber cuánto vale D6."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Los importes están bien. El 0 no es el total de nada: es lo que Excel muestra cuando no puede calcular. El impuesto y el total salen de D6, así que tampoco sirven."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "La barra de estado (Status Bar), la franja del borde inferior de la ventana, dice qué celda es."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Arréglalo: en D6 escribe "
              },
              {
                "type": "inlineCode",
                "value": "=SUM(D2:D5)"
              },
              {
                "type": "text",
                "value": " y pulsa Entrar. Vuelve el 140, y el mensaje de abajo desaparece. Guarda el libro."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Encontrar el círculo"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una tienda paga a su encargada un bono del 10% de la ganancia. La ganancia es lo que queda después de restar los gastos y también el bono. Hazlo en papel."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "La hoja de la tienda. B1, ventas, 1000. B2, gastos, 600. B3, bono, =B4*10%. B4, ganancia, =B1-B2-B3.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "celda",
                  "resaltada": false
                },
                {
                  "nombre": "qué es",
                  "resaltada": false
                },
                {
                  "nombre": "contiene",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "B1"
                  },
                  {
                    "resaltada": false,
                    "valor": "ventas"
                  },
                  {
                    "resaltada": false,
                    "valor": "1000"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "B2"
                  },
                  {
                    "resaltada": false,
                    "valor": "gastos"
                  },
                  {
                    "resaltada": false,
                    "valor": "600"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "B3"
                  },
                  {
                    "resaltada": false,
                    "valor": "bono"
                  },
                  {
                    "resaltada": false,
                    "valor": "=B4*10%"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "B4"
                  },
                  {
                    "resaltada": false,
                    "valor": "ganancia"
                  },
                  {
                    "resaltada": false,
                    "valor": "=B1-B2-B3"
                  }
                ]
              ],
              "nombre": "la tienda"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": {
          "items": [
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "¿Qué dos celdas forman el círculo?"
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
                    "value": "La dueña aclara que el bono se calcula sobre lo que queda antes de pagarlo. ¿Qué escribes en B3?"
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
                    "value": "¿Cuánto muestran entonces B3 y B4?"
                  }
                ],
                "tipo": "texto"
              }
            ]
          ],
          "start": 1
        },
        "tipo": "lista"
      }
    ],
    "ensena": "referencia-circular",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Cerrar el aviso y seguir trabajando. Excel suele avisar solo la primera vez. Si después haces otra referencia circular, puede no decir nada: ves un 0 en una celda y un total demasiado bajo."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Cuando un resultado sea 0 y no lo esperes, mira la barra de estado. Si el fallo está en otra hoja, ahí dice «Referencias circulares», sin la celda. Para ir a ella, abre la flecha que está al lado del botón Comprobación de errores, en la pestaña Fórmulas (Formulas), entra en Referencias circulares (Circular References) y haz clic en la celda que aparece ahí."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/auditoria-y-rendimiento/referencias-circulares",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Buscas una palabra en un diccionario mal hecho:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Dos palabras del diccionario. En raudo dice: busca veloz. En veloz dice: busca raudo.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "palabra",
                  "resaltada": false
                },
                {
                  "nombre": "qué dice",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "raudo"
                  },
                  {
                    "resaltada": false,
                    "valor": "busca «veloz»"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "veloz"
                  },
                  {
                    "resaltada": false,
                    "valor": "busca «raudo»"
                  }
                ]
              ],
              "nombre": "diccionario"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Cada palabra te manda a la otra. Puedes dar vueltas todo el día y nunca sabrás qué significan. Para salir, una de las dos tiene que decir algo por sí misma."
          }
        ],
        "tipo": "texto"
      }
    ],
    "nota": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Algunos modelos de ingeniería o de finanzas dan vueltas a propósito hasta acercarse a un resultado. Para eso existe el cálculo iterativo (iterative calculation), que está apagado. Con él encendido, Excel deja de avisar, así que no lo uses para librarte del mensaje."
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
            "value": "A reconocer una fórmula que se necesita a sí misma y a arreglarla."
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
            "value": "Escribes la suma de la factura y Excel abre un aviso que no habías visto nunca. Lo cierras. Donde esperabas 140 hay un 0."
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
            "value": "El total va fuera de las celdas que suma."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Sigue el camino de la fórmula: si vuelves a la celda de la que saliste, hay un círculo."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/Excel/remove-or-allow-a-circular-reference-in-excel",
    "requiere": [
      "analisis-de-datos/excel/auditoria-y-rendimiento/definicion",
      "analisis-de-datos/excel/auditoria-y-rendimiento/precedentes-y-dependientes",
      "analisis-de-datos/excel/auditoria-y-rendimiento/comprobacion-de-errores"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Sí, indirecta. B1 necesita C1, C1 necesita D1 y D1 necesita B1. Se arregla cuando una de las tres deja de depender de las otras. Por ejemplo, si D1 guarda un 4, C1 da 5 y B1, 10."
          }
        ],
        "tipo": "texto"
      }
    ],
    "solucion": [
      {
        "datos": {
          "items": [
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "B3 y B4. El bono necesita la ganancia, y la ganancia necesita el bono."
                  }
                ],
                "tipo": "texto"
              }
            ],
            [
              {
                "datos": [
                  {
                    "type": "inlineCode",
                    "value": "=(B1-B2)*10%"
                  },
                  {
                    "type": "text",
                    "value": ". Ya no usa B4, y el círculo se rompe."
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
                    "value": "B3 muestra 40 y B4, 360."
                  }
                ],
                "tipo": "texto"
              }
            ]
          ],
          "start": 1
        },
        "tipo": "lista"
      }
    ],
    "terminos": [
      "referencia circular",
      "referencias circulares"
    ],
    "titulo": "Referencias circulares"
  }
};

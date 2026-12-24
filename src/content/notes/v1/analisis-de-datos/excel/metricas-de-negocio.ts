// Generado por npm run content:generate. Edita las fuentes Markdown.
import type {Note} from '../../../../authoring/contracts.ts';
export const notes: Record<string, Note> = {
  "analisis-de-datos/excel/metricas-de-negocio/acumulado-y-comparacion-con-anterior": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Te mandan una foto de la hoja en la que solo se ve el acumulado de enero a junio: 500, 1200, 1850, 2650, 3550 y 4650. ¿Cuánto se vendió en mayo?"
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
                "value": "total acumulado"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (running total) es la suma de un dato y de todos los que están antes. El de la última fila es la suma de toda la lista."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "En Excel se hace con SUM (SUMA) y un rango que crece. El principio se fija con $ para que no se mueva. El final no lleva $, así que baja una fila en cada copia:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "En C2 el rango va de B2 a B2. En C3 va de B2 a B3. En C4 va de B2 a B4. El principio es siempre B2.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "celda",
                  "resaltada": false
                },
                {
                  "nombre": "fórmula",
                  "resaltada": false
                },
                {
                  "nombre": "suma",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "C2"
                  },
                  {
                    "resaltada": false,
                    "valor": "=SUM($B$2:B2)"
                  },
                  {
                    "resaltada": false,
                    "valor": "1 mes"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "C3"
                  },
                  {
                    "resaltada": false,
                    "valor": "=SUM($B$2:B3)"
                  },
                  {
                    "resaltada": false,
                    "valor": "2 meses"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "C4"
                  },
                  {
                    "resaltada": false,
                    "valor": "=SUM($B$2:B4)"
                  },
                  {
                    "resaltada": false,
                    "valor": "3 meses"
                  }
                ]
              ],
              "nombre": "la misma fórmula, copiada"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Las filas tienen que ir en orden, de la fecha más antigua a la más nueva."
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
                        "value": "Pulsa el botón + (Nueva hoja), a la derecha de las pestañas. En la hoja nueva escribe esta tabla. Las ventas de enero y febrero son las de la hoja de metas (Targets); las otras cuatro son inventadas."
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
              "columns": [
                "A",
                "B",
                "C"
              ],
              "count": 1,
              "description": "Una hoja con tres columnas desde A1, mes, ventas y acumulado. Las ventas de enero a junio son 500, 700, 650, 800, 900 y 1100. La columna acumulado está vacía y C2 está seleccionada.",
              "frozen": 0,
              "rows": [
                {
                  "cells": [
                    {
                      "ref": "A1",
                      "selected": false,
                      "value": "mes"
                    },
                    {
                      "ref": "B1",
                      "selected": false,
                      "value": "ventas"
                    },
                    {
                      "ref": "C1",
                      "selected": false,
                      "value": "acumulado"
                    }
                  ],
                  "fija": false,
                  "number": 1
                },
                {
                  "cells": [
                    {
                      "ref": "A2",
                      "selected": false,
                      "value": "enero"
                    },
                    {
                      "ref": "B2",
                      "selected": false,
                      "value": "500"
                    },
                    {
                      "ref": "C2",
                      "selected": true,
                      "value": ""
                    }
                  ],
                  "fija": false,
                  "number": 2
                },
                {
                  "cells": [
                    {
                      "ref": "A3",
                      "selected": false,
                      "value": "febrero"
                    },
                    {
                      "ref": "B3",
                      "selected": false,
                      "value": "700"
                    },
                    {
                      "ref": "C3",
                      "selected": false,
                      "value": ""
                    }
                  ],
                  "fija": false,
                  "number": 3
                },
                {
                  "cells": [
                    {
                      "ref": "A4",
                      "selected": false,
                      "value": "marzo"
                    },
                    {
                      "ref": "B4",
                      "selected": false,
                      "value": "650"
                    },
                    {
                      "ref": "C4",
                      "selected": false,
                      "value": ""
                    }
                  ],
                  "fija": false,
                  "number": 4
                },
                {
                  "cells": [
                    {
                      "ref": "A5",
                      "selected": false,
                      "value": "abril"
                    },
                    {
                      "ref": "B5",
                      "selected": false,
                      "value": "800"
                    },
                    {
                      "ref": "C5",
                      "selected": false,
                      "value": ""
                    }
                  ],
                  "fija": false,
                  "number": 5
                },
                {
                  "cells": [
                    {
                      "ref": "A6",
                      "selected": false,
                      "value": "mayo"
                    },
                    {
                      "ref": "B6",
                      "selected": false,
                      "value": "900"
                    },
                    {
                      "ref": "C6",
                      "selected": false,
                      "value": ""
                    }
                  ],
                  "fija": false,
                  "number": 6
                },
                {
                  "cells": [
                    {
                      "ref": "A7",
                      "selected": false,
                      "value": "junio"
                    },
                    {
                      "ref": "B7",
                      "selected": false,
                      "value": "1100"
                    },
                    {
                      "ref": "C7",
                      "selected": false,
                      "value": ""
                    }
                  ],
                  "fija": false,
                  "number": 7
                }
              ],
              "selection": "C2",
              "sheet": "Hoja1"
            },
            "tipo": "hoja"
          },
          {
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En C2 escribe "
                      },
                      {
                        "type": "inlineCode",
                        "value": "=SUM($B$2:B2)"
                      },
                      {
                        "type": "text",
                        "value": " y pulsa Entrar. Sale 500, porque todavía hay un solo mes."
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
                        "value": "Vuelve a seleccionar C2. Arrastra el controlador de relleno, el cuadrito de su esquina, hasta C7:"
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
              "descripcion": "C2, seleccionada, muestra 500, y la barra de fórmulas contiene =SUM($B$2:B2). En la esquina inferior derecha de C2 está el cuadrito del controlador de relleno.",
              "hoja": {
                "columns": [
                  "A",
                  "B",
                  "C"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Hoja1",
                "propuesta": null,
                "relleno": "C2",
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
                        "value": "mes"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
                        "selected": false,
                        "tabla": null,
                        "value": "ventas"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C1",
                        "selected": false,
                        "tabla": null,
                        "value": "acumulado"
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
                        "value": "enero"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2",
                        "selected": false,
                        "tabla": null,
                        "value": "500"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C2",
                        "selected": true,
                        "tabla": null,
                        "value": "500"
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
                        "value": "febrero"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": null,
                        "value": "700"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C3",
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
                        "value": "marzo"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
                        "selected": false,
                        "tabla": null,
                        "value": "650"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C4",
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
                        "ref": "A5",
                        "selected": false,
                        "tabla": null,
                        "value": "abril"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B5",
                        "selected": false,
                        "tabla": null,
                        "value": "800"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C5",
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
                        "ref": "A6",
                        "selected": false,
                        "tabla": null,
                        "value": "mayo"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B6",
                        "selected": false,
                        "tabla": null,
                        "value": "900"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C6",
                        "selected": false,
                        "tabla": null,
                        "value": ""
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
                        "value": "junio"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B7",
                        "selected": false,
                        "tabla": null,
                        "value": "1100"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C7",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 7
                  }
                ],
                "selection": "C2",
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
                  "valor": "C2"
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
                  "valor": "=SUM($B$2:B2)"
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
                  "activa": "Hoja1",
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
                    "Targets",
                    "Scratch",
                    "Hoja1"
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
        "id": "analisis-de-datos/excel/metricas-de-negocio/acumulado-y-comparacion-con-anterior/1",
        "resultado": [
          {
            "datos": {
              "columns": [
                "A",
                "B",
                "C"
              ],
              "count": 6,
              "description": "La columna acumulado, desde C2, muestra 500, 1200, 1850, 2650, 3550 y 4650.",
              "frozen": 0,
              "rows": [
                {
                  "cells": [
                    {
                      "ref": "A1",
                      "selected": false,
                      "value": "mes"
                    },
                    {
                      "ref": "B1",
                      "selected": false,
                      "value": "ventas"
                    },
                    {
                      "ref": "C1",
                      "selected": false,
                      "value": "acumulado"
                    }
                  ],
                  "fija": false,
                  "number": 1
                },
                {
                  "cells": [
                    {
                      "ref": "A2",
                      "selected": false,
                      "value": "enero"
                    },
                    {
                      "ref": "B2",
                      "selected": false,
                      "value": "500"
                    },
                    {
                      "ref": "C2",
                      "selected": true,
                      "value": "500"
                    }
                  ],
                  "fija": false,
                  "number": 2
                },
                {
                  "cells": [
                    {
                      "ref": "A3",
                      "selected": false,
                      "value": "febrero"
                    },
                    {
                      "ref": "B3",
                      "selected": false,
                      "value": "700"
                    },
                    {
                      "ref": "C3",
                      "selected": true,
                      "value": "1200"
                    }
                  ],
                  "fija": false,
                  "number": 3
                },
                {
                  "cells": [
                    {
                      "ref": "A4",
                      "selected": false,
                      "value": "marzo"
                    },
                    {
                      "ref": "B4",
                      "selected": false,
                      "value": "650"
                    },
                    {
                      "ref": "C4",
                      "selected": true,
                      "value": "1850"
                    }
                  ],
                  "fija": false,
                  "number": 4
                },
                {
                  "cells": [
                    {
                      "ref": "A5",
                      "selected": false,
                      "value": "abril"
                    },
                    {
                      "ref": "B5",
                      "selected": false,
                      "value": "800"
                    },
                    {
                      "ref": "C5",
                      "selected": true,
                      "value": "2650"
                    }
                  ],
                  "fija": false,
                  "number": 5
                },
                {
                  "cells": [
                    {
                      "ref": "A6",
                      "selected": false,
                      "value": "mayo"
                    },
                    {
                      "ref": "B6",
                      "selected": false,
                      "value": "900"
                    },
                    {
                      "ref": "C6",
                      "selected": true,
                      "value": "3550"
                    }
                  ],
                  "fija": false,
                  "number": 6
                },
                {
                  "cells": [
                    {
                      "ref": "A7",
                      "selected": false,
                      "value": "junio"
                    },
                    {
                      "ref": "B7",
                      "selected": false,
                      "value": "1100"
                    },
                    {
                      "ref": "C7",
                      "selected": true,
                      "value": "4650"
                    }
                  ],
                  "fija": false,
                  "number": 7
                }
              ],
              "selection": "C2:C7",
              "sheet": "Hoja1"
            },
            "tipo": "hoja"
          },
          {
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En abril llevabas 2650 y en mayo, 3550. Pasaste de 3000 en mayo."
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
                        "value": "Junio muestra 4650, la suma de los seis meses."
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
        "titulo": "Cuánto llevas cada mes"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En la misma hoja, desde E1, escribe los movimientos de una cuenta que empieza en 0: entran 100, salen 30, entran 20 y salen 50. Lo que sale se escribe en negativo. Pon de títulos movimiento y saldo."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Qué fórmula escribes en F2, junto al primer movimiento? ¿Qué sale en las cuatro filas y qué significa la última?"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Al acabar, borra la hoja nueva: haz clic con el botón derecho en su pestaña, elige eliminar (Delete) y confirma."
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "total-acumulado",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Olvidar los $. Con "
          },
          {
            "type": "inlineCode",
            "value": "=SUM(B2:B2)"
          },
          {
            "type": "text",
            "value": ", la copia de C3 es "
          },
          {
            "type": "inlineCode",
            "value": "=SUM(B3:B3)"
          },
          {
            "type": "text",
            "value": ": el principio también bajó. Cada fila muestra solo su mes, 500, 700, 650… Si la columna sale igual que la de ventas, faltan los $."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/metricas-de-negocio/acumulado-y-comparacion-con-anterior",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Un coche nuevo tiene un contador de kilómetros. No dice cuántos hiciste hoy: dice todos los que llevas."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "El lunes hace 5 kilómetros y el contador marca 5. El martes hace 3 y marca 8. El miércoles hace 4 y marca 12.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "día",
                  "resaltada": false
                },
                {
                  "nombre": "hace",
                  "resaltada": false
                },
                {
                  "nombre": "contador",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "lunes"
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
                    "valor": "martes"
                  },
                  {
                    "resaltada": false,
                    "valor": "3"
                  },
                  {
                    "resaltada": false,
                    "valor": "8"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "miércoles"
                  },
                  {
                    "resaltada": false,
                    "valor": "4"
                  },
                  {
                    "resaltada": false,
                    "valor": "12"
                  }
                ]
              ],
              "nombre": "el coche nuevo"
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
            "value": "Puede salir un triángulo verde en la esquina de algunas celdas. Excel avisa de que la fórmula no usa todos los números de al lado. Aquí es lo que buscas, así que no hagas caso."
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
            "value": "A sumar cada mes con todos los anteriores, para ver cuánto llevas."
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
            "value": "Quieres vender 3000 en el primer semestre. Tienes las ventas de cada mes, pero mirándolas una a una no se ve cuándo llegaste a 3000. Necesitas saber cuánto llevabas al final de cada mes."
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
            "value": "Un acumulado solo baja si algún dato es negativo."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/office/calcular-un-total-acumulado-en-excel-1359bf89-180b-4771-b5b4-c6f6558549c5",
    "requiere": [
      "analisis-de-datos/excel/referencias/absolutas"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "900: 3550 − 2650. Lo que llevabas en mayo menos lo que llevabas en abril es lo que vendiste en mayo."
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
            "value": "En F2, "
          },
          {
            "type": "inlineCode",
            "value": "=SUM($E$2:E2)"
          },
          {
            "type": "text",
            "value": ", y la copias hasta F5:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "columns": [
            "E",
            "F"
          ],
          "count": 4,
          "description": "La tabla desde E1. Los movimientos son 100, −30, 20 y −50. El saldo muestra 100, 70, 90 y 40.",
          "frozen": 0,
          "rows": [
            {
              "cells": [
                {
                  "ref": "E1",
                  "selected": false,
                  "value": "movimiento"
                },
                {
                  "ref": "F1",
                  "selected": false,
                  "value": "saldo"
                }
              ],
              "fija": false,
              "number": 1
            },
            {
              "cells": [
                {
                  "ref": "E2",
                  "selected": false,
                  "value": "100"
                },
                {
                  "ref": "F2",
                  "selected": true,
                  "value": "100"
                }
              ],
              "fija": false,
              "number": 2
            },
            {
              "cells": [
                {
                  "ref": "E3",
                  "selected": false,
                  "value": "-30"
                },
                {
                  "ref": "F3",
                  "selected": true,
                  "value": "70"
                }
              ],
              "fija": false,
              "number": 3
            },
            {
              "cells": [
                {
                  "ref": "E4",
                  "selected": false,
                  "value": "20"
                },
                {
                  "ref": "F4",
                  "selected": true,
                  "value": "90"
                }
              ],
              "fija": false,
              "number": 4
            },
            {
              "cells": [
                {
                  "ref": "E5",
                  "selected": false,
                  "value": "-50"
                },
                {
                  "ref": "F5",
                  "selected": true,
                  "value": "40"
                }
              ],
              "fija": false,
              "number": 5
            }
          ],
          "selection": "F2:F5",
          "sheet": "Hoja1"
        },
        "tipo": "hoja"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "El último saldo, 40, es el dinero que queda en la cuenta."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "total acumulado",
      "totales acumulados"
    ],
    "titulo": "Acumulado"
  },
  "analisis-de-datos/excel/metricas-de-negocio/clientes-unicos": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Cambias la condición por "
          },
          {
            "type": "inlineCode",
            "value": "tSales[channel]=\"Online\""
          },
          {
            "type": "text",
            "value": ", los pedidos por internet. ¿Qué códigos deja FILTER? ¿Cuántos clientes únicos salen?"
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
            "value": "Los "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "clientes únicos"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (unique customers) son las personas distintas que hay en unos datos. Se cuentan en tres pasos:"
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
                    "value": "FILTER (FILTRAR) deja solo las filas que interesan."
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
                    "value": "UNIQUE (UNICOS) quita los repetidos."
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
                    "value": "ROWS (FILAS) cuenta lo que queda."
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
            "value": "Usa el código de cada cliente, no su nombre. Dos personas pueden llamarse igual, pero su código es distinto."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Ojo con las celdas vacías: UNIQUE las trata como un valor más, y el recuento sale con uno de sobra. Se quitan en el primer paso, con una condición sobre la misma columna: que sea distinta de vacío. Eso se escribe "
          },
          {
            "type": "inlineCode",
            "value": "<>\"\""
          },
          {
            "type": "text",
            "value": ", con dos comillas seguidas."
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
                        "value": "En la hoja de ventas (Sales), mira el código de cliente (customer_id) y el estado (status). Los completados dicen completed:"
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
              "descripcion": "Los ocho pedidos con el código del cliente, el estado y el canal (channel). Están resaltados los seis completados, de los clientes C1, C2, C3, C2, C1 y C3.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "customer_id",
                      "resaltada": false
                    },
                    {
                      "nombre": "status",
                      "resaltada": false
                    },
                    {
                      "nombre": "channel",
                      "resaltada": false
                    }
                  ],
                  "filas": [
                    [
                      {
                        "resaltada": true,
                        "valor": "C1"
                      },
                      {
                        "resaltada": true,
                        "valor": "completed"
                      },
                      {
                        "resaltada": true,
                        "valor": "Online"
                      }
                    ],
                    [
                      {
                        "resaltada": true,
                        "valor": "C2"
                      },
                      {
                        "resaltada": true,
                        "valor": "completed"
                      },
                      {
                        "resaltada": true,
                        "valor": "Store"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "C1"
                      },
                      {
                        "resaltada": false,
                        "valor": "cancelled"
                      },
                      {
                        "resaltada": false,
                        "valor": "Online"
                      }
                    ],
                    [
                      {
                        "resaltada": true,
                        "valor": "C3"
                      },
                      {
                        "resaltada": true,
                        "valor": "completed"
                      },
                      {
                        "resaltada": true,
                        "valor": "Online"
                      }
                    ],
                    [
                      {
                        "resaltada": true,
                        "valor": "C2"
                      },
                      {
                        "resaltada": true,
                        "valor": "completed"
                      },
                      {
                        "resaltada": true,
                        "valor": "Store"
                      }
                    ],
                    [
                      {
                        "resaltada": true,
                        "valor": "C1"
                      },
                      {
                        "resaltada": true,
                        "valor": "completed"
                      },
                      {
                        "resaltada": true,
                        "valor": "Online"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "C4"
                      },
                      {
                        "resaltada": false,
                        "valor": "pending"
                      },
                      {
                        "resaltada": false,
                        "valor": "Store"
                      }
                    ],
                    [
                      {
                        "resaltada": true,
                        "valor": "C3"
                      },
                      {
                        "resaltada": true,
                        "valor": "completed"
                      },
                      {
                        "resaltada": true,
                        "valor": "Online"
                      }
                    ]
                  ],
                  "nombre": "Sales"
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
                        "value": "En A2231 de Scratch, la hoja de pruebas, escribe la fórmula y pulsa Entrar."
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
              "code": "=ROWS(UNIQUE(FILTER(tSales[customer_id],tSales[status]=\"completed\")))",
              "exampleId": "analisis-de-datos/excel/metricas-de-negocio/clientes-unicos/1",
              "exampleTitle": "Clientes con pedidos completados",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/metricas-de-negocio/clientes-unicos/1",
        "resultado": [
          {
            "datos": {
              "code": "3",
              "language": "text",
              "probar": false
            },
            "tipo": "codigo"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Vuelve a seleccionar A2231 para ver su fórmula en la barra:"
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
              "descripcion": "Excel en la hoja Scratch. A2231, seleccionada, muestra 3. La barra de fórmulas contiene ROWS, UNIQUE y FILTER, una dentro de otra.",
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
                        "ref": "A2231",
                        "selected": true,
                        "tabla": null,
                        "value": "3"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2231",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2231
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A2232",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2232",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2232
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A2233",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2233",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2233
                  }
                ],
                "selection": "A2231",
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
                  "valor": "A2231"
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
                  "valor": "=ROWS(UNIQUE(FILTER(tSales[customer_id],tSales[status]=\"completed\")))"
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
                "value": "La fórmula se lee de dentro hacia fuera:"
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
                        "value": "FILTER deja seis códigos: C1, C2, C3, C2, C1 y C3."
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
                        "value": "UNIQUE los reduce a C1, C2 y C3."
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
                        "value": "ROWS cuenta 3."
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
                "value": "C4 no entra, porque su único pedido está pendiente."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Clientes con pedidos completados"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "La hoja de clientes (Customers) guarda el país (country) de cinco personas. Falta el de C4:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Los cinco clientes y su país. C1, C2 y C5 tienen Mexico, C3 tiene Spain y la celda de C4 está vacía.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "customer_id",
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
                    "valor": "C1"
                  },
                  {
                    "resaltada": false,
                    "valor": "Mexico"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "C2"
                  },
                  {
                    "resaltada": false,
                    "valor": "Mexico"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "C3"
                  },
                  {
                    "resaltada": false,
                    "valor": "Spain"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "C4"
                  },
                  {
                    "resaltada": false,
                    "valor": ""
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "C5"
                  },
                  {
                    "resaltada": false,
                    "valor": "Mexico"
                  }
                ]
              ],
              "nombre": "tCustomers"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "¿En cuántos países distintos hay clientes? Escribe la fórmula con "
          },
          {
            "type": "inlineCode",
            "value": "tCustomers[country]"
          },
          {
            "type": "text",
            "value": "."
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "clientes-unicos",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Sumar los clientes únicos de cada mes. En la tabla, las dos primeras filas resaltadas son de enero, de C1 y C2: son 2 clientes. Las otras cuatro son de febrero, de C1, C2 y C3: son 3. La suma da 5, pero solo hay 3 clientes. C1 y C2 compraron los dos meses y se contaron dos veces. Para varios meses, junta primero todas las filas y cuenta después."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/metricas-de-negocio/clientes-unicos",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Un gimnasio apunta a cada persona que entra. Al final del día la lista tiene cuatro entradas. Pero son dos personas."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "La lista de entradas tiene cuatro filas, Rosa, Iván, Rosa y Rosa. Al quitar los nombres repetidos quedan dos personas, Rosa e Iván.",
          "operacion": "quitar los nombres repetidos",
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "entrada",
                  "resaltada": false
                },
                {
                  "nombre": "persona",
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
                    "valor": "Rosa"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "2"
                  },
                  {
                    "resaltada": false,
                    "valor": "Iván"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "3"
                  },
                  {
                    "resaltada": false,
                    "valor": "Rosa"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "4"
                  },
                  {
                    "resaltada": false,
                    "valor": "Rosa"
                  }
                ]
              ],
              "nombre": "entradas de hoy"
            },
            {
              "columnas": [
                {
                  "nombre": "persona",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "Rosa"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Iván"
                  }
                ]
              ],
              "nombre": "personas distintas"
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
            "value": "Si ninguna fila cumple la condición, la fórmula muestra "
          },
          {
            "type": "inlineCode",
            "value": "#CALC!"
          },
          {
            "type": "text",
            "value": ". Para ver un 0, métela entera dentro de IFERROR (SI.ERROR), con 0 como segundo argumento."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "FILTER y UNIQUE están en Microsoft 365 y en Excel 2021 o posterior."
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
            "value": "A contar cuántas personas compraron, aunque algunas compraran varias veces."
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
            "value": "Hay seis pedidos completados. ¿Compraron seis personas? No tiene por qué: quien compra tres veces aparece en tres filas. Si cuentas filas, cuentas compras."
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
            "value": "Antes de contar, decide si quieres saber cuántas compras hubo o cuántas personas las hicieron."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/count-unique-values-among-duplicates",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "FILTER deja C1, C1, C3, C1 y C3. Son 2 clientes únicos, C1 y C3."
          }
        ],
        "tipo": "texto"
      }
    ],
    "solucion": [
      {
        "datos": [
          {
            "type": "inlineCode",
            "value": "=ROWS(UNIQUE(FILTER(tCustomers[country],tCustomers[country]<>\"\")))"
          },
          {
            "type": "text",
            "value": " da 2: Mexico y Spain."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Sin quitar la celda vacía, "
          },
          {
            "type": "inlineCode",
            "value": "=ROWS(UNIQUE(tCustomers[country]))"
          },
          {
            "type": "text",
            "value": " da 3."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "clientes únicos",
      "cliente único"
    ],
    "titulo": "Clientes únicos"
  },
  "analisis-de-datos/excel/metricas-de-negocio/comparar-con-la-fila-anterior": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Te mandan la misma lista, pero alguien se olvidó de escribir marzo. ¿Qué cambio sale en la fila de abril? ¿Avisa Excel de que falta un mes?"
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
            "value": "Comparar con la fila anterior es calcular cuánto cambió cada dato desde el de la fila de arriba. Con una resta sale en cantidad. Para verlo en porcentaje se usa la variación porcentual: dato ÷ dato de arriba − 1."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Escribes la fórmula una vez y la copias hacia abajo. Sus referencias son relativas, así que en cada copia bajan una fila."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La lista tiene que cumplir dos condiciones:"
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
                    "value": "Las filas van en orden, de la fecha más antigua a la más nueva."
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
                    "value": "No falta ninguna fecha."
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
            "value": "La primera fila se queda sin fórmula."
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
                        "value": "Pulsa el botón + (Nueva hoja), a la derecha de las pestañas. En la hoja nueva escribe esta tabla. Las ventas de enero y febrero son las de la hoja de metas (Targets); las otras cuatro son inventadas."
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
              "columns": [
                "A",
                "B",
                "C"
              ],
              "count": 1,
              "description": "Una hoja con tres columnas desde A1, mes, ventas y cambio. Las ventas de enero a junio son 500, 700, 650, 800, 900 y 1100. La columna cambio está vacía y C3 está seleccionada.",
              "frozen": 0,
              "rows": [
                {
                  "cells": [
                    {
                      "ref": "A1",
                      "selected": false,
                      "value": "mes"
                    },
                    {
                      "ref": "B1",
                      "selected": false,
                      "value": "ventas"
                    },
                    {
                      "ref": "C1",
                      "selected": false,
                      "value": "cambio"
                    }
                  ],
                  "fija": false,
                  "number": 1
                },
                {
                  "cells": [
                    {
                      "ref": "A2",
                      "selected": false,
                      "value": "enero"
                    },
                    {
                      "ref": "B2",
                      "selected": false,
                      "value": "500"
                    },
                    {
                      "ref": "C2",
                      "selected": false,
                      "value": ""
                    }
                  ],
                  "fija": false,
                  "number": 2
                },
                {
                  "cells": [
                    {
                      "ref": "A3",
                      "selected": false,
                      "value": "febrero"
                    },
                    {
                      "ref": "B3",
                      "selected": false,
                      "value": "700"
                    },
                    {
                      "ref": "C3",
                      "selected": true,
                      "value": ""
                    }
                  ],
                  "fija": false,
                  "number": 3
                },
                {
                  "cells": [
                    {
                      "ref": "A4",
                      "selected": false,
                      "value": "marzo"
                    },
                    {
                      "ref": "B4",
                      "selected": false,
                      "value": "650"
                    },
                    {
                      "ref": "C4",
                      "selected": false,
                      "value": ""
                    }
                  ],
                  "fija": false,
                  "number": 4
                },
                {
                  "cells": [
                    {
                      "ref": "A5",
                      "selected": false,
                      "value": "abril"
                    },
                    {
                      "ref": "B5",
                      "selected": false,
                      "value": "800"
                    },
                    {
                      "ref": "C5",
                      "selected": false,
                      "value": ""
                    }
                  ],
                  "fija": false,
                  "number": 5
                },
                {
                  "cells": [
                    {
                      "ref": "A6",
                      "selected": false,
                      "value": "mayo"
                    },
                    {
                      "ref": "B6",
                      "selected": false,
                      "value": "900"
                    },
                    {
                      "ref": "C6",
                      "selected": false,
                      "value": ""
                    }
                  ],
                  "fija": false,
                  "number": 6
                },
                {
                  "cells": [
                    {
                      "ref": "A7",
                      "selected": false,
                      "value": "junio"
                    },
                    {
                      "ref": "B7",
                      "selected": false,
                      "value": "1100"
                    },
                    {
                      "ref": "C7",
                      "selected": false,
                      "value": ""
                    }
                  ],
                  "fija": false,
                  "number": 7
                }
              ],
              "selection": "C3",
              "sheet": "Hoja1"
            },
            "tipo": "hoja"
          },
          {
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Deja C2 vacía. En C3 escribe "
                      },
                      {
                        "type": "inlineCode",
                        "value": "=B3-B2"
                      },
                      {
                        "type": "text",
                        "value": " y pulsa Entrar. Sale 200: febrero menos enero."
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
                        "value": "Vuelve a seleccionar C3. Arrastra el controlador de relleno, el cuadrito de su esquina, hasta C7:"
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
              "descripcion": "C3, seleccionada, muestra 200, y la barra de fórmulas contiene =B3-B2. En la esquina inferior derecha de C3 está el cuadrito del controlador de relleno.",
              "hoja": {
                "columns": [
                  "A",
                  "B",
                  "C"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Hoja1",
                "propuesta": null,
                "relleno": "C3",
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
                        "value": "mes"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
                        "selected": false,
                        "tabla": null,
                        "value": "ventas"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C1",
                        "selected": false,
                        "tabla": null,
                        "value": "cambio"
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
                        "value": "enero"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2",
                        "selected": false,
                        "tabla": null,
                        "value": "500"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C2",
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
                        "ref": "A3",
                        "selected": false,
                        "tabla": null,
                        "value": "febrero"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": null,
                        "value": "700"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C3",
                        "selected": true,
                        "tabla": null,
                        "value": "200"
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
                        "value": "marzo"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
                        "selected": false,
                        "tabla": null,
                        "value": "650"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C4",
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
                        "ref": "A5",
                        "selected": false,
                        "tabla": null,
                        "value": "abril"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B5",
                        "selected": false,
                        "tabla": null,
                        "value": "800"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C5",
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
                        "ref": "A6",
                        "selected": false,
                        "tabla": null,
                        "value": "mayo"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B6",
                        "selected": false,
                        "tabla": null,
                        "value": "900"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C6",
                        "selected": false,
                        "tabla": null,
                        "value": ""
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
                        "value": "junio"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B7",
                        "selected": false,
                        "tabla": null,
                        "value": "1100"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C7",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 7
                  }
                ],
                "selection": "C3",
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
                  "valor": "C3"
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
                  "valor": "=B3-B2"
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
                  "activa": "Hoja1",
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
                    "Targets",
                    "Scratch",
                    "Hoja1"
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
        "id": "analisis-de-datos/excel/metricas-de-negocio/comparar-con-la-fila-anterior/1",
        "resultado": [
          {
            "datos": {
              "columns": [
                "A",
                "B",
                "C"
              ],
              "count": 5,
              "description": "La columna cambio, desde C3, muestra 200, −50, 150, 100 y 200. C2, la de enero, sigue vacía.",
              "frozen": 0,
              "rows": [
                {
                  "cells": [
                    {
                      "ref": "A1",
                      "selected": false,
                      "value": "mes"
                    },
                    {
                      "ref": "B1",
                      "selected": false,
                      "value": "ventas"
                    },
                    {
                      "ref": "C1",
                      "selected": false,
                      "value": "cambio"
                    }
                  ],
                  "fija": false,
                  "number": 1
                },
                {
                  "cells": [
                    {
                      "ref": "A2",
                      "selected": false,
                      "value": "enero"
                    },
                    {
                      "ref": "B2",
                      "selected": false,
                      "value": "500"
                    },
                    {
                      "ref": "C2",
                      "selected": false,
                      "value": ""
                    }
                  ],
                  "fija": false,
                  "number": 2
                },
                {
                  "cells": [
                    {
                      "ref": "A3",
                      "selected": false,
                      "value": "febrero"
                    },
                    {
                      "ref": "B3",
                      "selected": false,
                      "value": "700"
                    },
                    {
                      "ref": "C3",
                      "selected": true,
                      "value": "200"
                    }
                  ],
                  "fija": false,
                  "number": 3
                },
                {
                  "cells": [
                    {
                      "ref": "A4",
                      "selected": false,
                      "value": "marzo"
                    },
                    {
                      "ref": "B4",
                      "selected": false,
                      "value": "650"
                    },
                    {
                      "ref": "C4",
                      "selected": true,
                      "value": "-50"
                    }
                  ],
                  "fija": false,
                  "number": 4
                },
                {
                  "cells": [
                    {
                      "ref": "A5",
                      "selected": false,
                      "value": "abril"
                    },
                    {
                      "ref": "B5",
                      "selected": false,
                      "value": "800"
                    },
                    {
                      "ref": "C5",
                      "selected": true,
                      "value": "150"
                    }
                  ],
                  "fija": false,
                  "number": 5
                },
                {
                  "cells": [
                    {
                      "ref": "A6",
                      "selected": false,
                      "value": "mayo"
                    },
                    {
                      "ref": "B6",
                      "selected": false,
                      "value": "900"
                    },
                    {
                      "ref": "C6",
                      "selected": true,
                      "value": "100"
                    }
                  ],
                  "fija": false,
                  "number": 6
                },
                {
                  "cells": [
                    {
                      "ref": "A7",
                      "selected": false,
                      "value": "junio"
                    },
                    {
                      "ref": "B7",
                      "selected": false,
                      "value": "1100"
                    },
                    {
                      "ref": "C7",
                      "selected": true,
                      "value": "200"
                    }
                  ],
                  "fija": false,
                  "number": 7
                }
              ],
              "selection": "C3:C7",
              "sheet": "Hoja1"
            },
            "tipo": "hoja"
          },
          {
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Marzo es el único mes que baja: 650 − 700 = −50."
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
                        "value": "En C7, la copia es "
                      },
                      {
                        "type": "inlineCode",
                        "value": "=B7-B6"
                      },
                      {
                        "type": "text",
                        "value": ": junio menos mayo."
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
        "titulo": "El cambio de cada mes"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En la misma hoja, desde E1, escribe las personas que entraron cada día en una tienda: lunes 40, martes 50, miércoles 45 y jueves 90. Pon de títulos día, personas y cambio."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Quieres la variación porcentual de cada día respecto al anterior. ¿Qué fórmula escribes en G3, la fila del martes? ¿Qué sale en los tres días?"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Al acabar, borra la hoja nueva: haz clic con el botón derecho en su pestaña, elige eliminar (Delete) y confirma."
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "comparacion-con-anterior",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Escribir la fórmula también en la primera fila. En C2 sería "
          },
          {
            "type": "inlineCode",
            "value": "=B2-B1"
          },
          {
            "type": "text",
            "value": ", y B1 guarda el título ventas. Excel no puede restar un texto y muestra "
          },
          {
            "type": "inlineCode",
            "value": "#VALUE!"
          },
          {
            "type": "text",
            "value": "."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/metricas-de-negocio/comparar-con-la-fila-anterior",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una familia marca en la pared la altura de su hija cada vez que cumple años. Para saber cuánto creció, miden desde la marca anterior."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Con 5 años mide 110 centímetros y no hay marca anterior. Con 6 años mide 116, así que creció 6. Con 7 años mide 121, así que creció 5.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "años",
                  "resaltada": false
                },
                {
                  "nombre": "altura",
                  "resaltada": false
                },
                {
                  "nombre": "creció",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "5"
                  },
                  {
                    "resaltada": false,
                    "valor": "110"
                  },
                  {
                    "resaltada": false,
                    "valor": "no se sabe"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "6"
                  },
                  {
                    "resaltada": false,
                    "valor": "116"
                  },
                  {
                    "resaltada": false,
                    "valor": "6"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "7"
                  },
                  {
                    "resaltada": false,
                    "valor": "121"
                  },
                  {
                    "resaltada": false,
                    "valor": "5"
                  }
                ]
              ],
              "nombre": "marcas en la pared"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La primera marca no tiene ninguna anterior. Ahí no se puede decir cuánto creció."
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
            "value": "A calcular el cambio de todos los meses de una lista con una sola fórmula."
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
            "value": "Tienes las ventas de seis meses, una debajo de otra. Quieres ver qué meses subieron y qué meses bajaron. No quieres escribir una resta distinta para cada uno."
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
            "value": "Antes de creer los cambios, repasa las fechas de arriba abajo."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/office/cambiar-entre-referencias-relativas-absolutas-y-mixtas-dfec08cd-ae65-4f56-839e-5f0d8d0baca9",
    "requiere": [
      "analisis-de-datos/excel/referencias/relativas",
      "analisis-de-datos/excel/metricas-de-negocio/crecimiento-y-variacion"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Sale 100: 800 de abril menos 700 de febrero, que ahora es la fila de arriba. Excel no avisa. Ese 100 junta el cambio de dos meses."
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
            "value": "En G3, "
          },
          {
            "type": "inlineCode",
            "value": "=F3/F2-1"
          },
          {
            "type": "text",
            "value": ". La copias hasta G5 y pulsas el botón %:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "columns": [
            "E",
            "F",
            "G"
          ],
          "count": 3,
          "description": "La tabla desde E1. El martes, con 50 personas, muestra 25%. El miércoles, con 45, muestra −10%. El jueves, con 90, muestra 100%. El lunes no tiene cambio.",
          "frozen": 0,
          "rows": [
            {
              "cells": [
                {
                  "ref": "E1",
                  "selected": false,
                  "value": "día"
                },
                {
                  "ref": "F1",
                  "selected": false,
                  "value": "personas"
                },
                {
                  "ref": "G1",
                  "selected": false,
                  "value": "cambio"
                }
              ],
              "fija": false,
              "number": 1
            },
            {
              "cells": [
                {
                  "ref": "E2",
                  "selected": false,
                  "value": "lunes"
                },
                {
                  "ref": "F2",
                  "selected": false,
                  "value": "40"
                },
                {
                  "ref": "G2",
                  "selected": false,
                  "value": ""
                }
              ],
              "fija": false,
              "number": 2
            },
            {
              "cells": [
                {
                  "ref": "E3",
                  "selected": false,
                  "value": "martes"
                },
                {
                  "ref": "F3",
                  "selected": false,
                  "value": "50"
                },
                {
                  "ref": "G3",
                  "selected": true,
                  "value": "25%"
                }
              ],
              "fija": false,
              "number": 3
            },
            {
              "cells": [
                {
                  "ref": "E4",
                  "selected": false,
                  "value": "miércoles"
                },
                {
                  "ref": "F4",
                  "selected": false,
                  "value": "45"
                },
                {
                  "ref": "G4",
                  "selected": true,
                  "value": "-10%"
                }
              ],
              "fija": false,
              "number": 4
            },
            {
              "cells": [
                {
                  "ref": "E5",
                  "selected": false,
                  "value": "jueves"
                },
                {
                  "ref": "F5",
                  "selected": false,
                  "value": "90"
                },
                {
                  "ref": "G5",
                  "selected": true,
                  "value": "100%"
                }
              ],
              "fija": false,
              "number": 5
            }
          ],
          "selection": "G3:G5",
          "sheet": "Hoja1"
        },
        "tipo": "hoja"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "El jueves entró el doble de gente que el miércoles: es un 100 % más."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "comparar con la fila anterior",
      "compara con la fila anterior"
    ],
    "titulo": "Comparar con la fila anterior"
  },
  "analisis-de-datos/excel/metricas-de-negocio/conversion-y-retencion": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En marzo compran Ana, Sara y una persona nueva. ¿Qué retención tiene en marzo el grupo de enero? ¿Y el grupo de febrero, con sus cinco personas?"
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
            "value": "La "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "retención"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (retention) es la parte de un grupo de clientes que vuelve en un periodo posterior, como el mes siguiente. Se calcula en tres pasos:"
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
                    "value": "Apunta quiénes forman el grupo. Ya no se añade a nadie."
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
                    "value": "Cuenta cuántos de ellos aparecen en el otro periodo."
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
                    "value": "Divide entre el tamaño del grupo."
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
            "value": "Un grupo así se llama "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "cohorte"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (cohort): personas que tienen algo en común, como haber comprado en enero."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Los nuevos no entran en la cuenta, porque no estaban en el grupo. Por eso el resultado nunca pasa del 100 %."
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
                        "value": "Pulsa el botón + (Nueva hoja), a la derecha de las pestañas. En la hoja nueva escribe quién compró cada mes. Son datos inventados."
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
              "columns": [
                "A",
                "B",
                "C"
              ],
              "count": 1,
              "description": "Una hoja con tres columnas desde A1, enero, febrero y vuelve. En enero compraron Ana, Luis, Marta y Leo, en A2:A5. En febrero compraron Luis, Eva, Ana, Sara y Marta, en B2:B6. La columna vuelve está vacía. A8 dice retención y B8 está vacía.",
              "frozen": 0,
              "rows": [
                {
                  "cells": [
                    {
                      "ref": "A1",
                      "selected": false,
                      "value": "enero"
                    },
                    {
                      "ref": "B1",
                      "selected": false,
                      "value": "febrero"
                    },
                    {
                      "ref": "C1",
                      "selected": false,
                      "value": "vuelve"
                    }
                  ],
                  "fija": false,
                  "number": 1
                },
                {
                  "cells": [
                    {
                      "ref": "A2",
                      "selected": false,
                      "value": "Ana"
                    },
                    {
                      "ref": "B2",
                      "selected": false,
                      "value": "Luis"
                    },
                    {
                      "ref": "C2",
                      "selected": true,
                      "value": ""
                    }
                  ],
                  "fija": false,
                  "number": 2
                },
                {
                  "cells": [
                    {
                      "ref": "A3",
                      "selected": false,
                      "value": "Luis"
                    },
                    {
                      "ref": "B3",
                      "selected": false,
                      "value": "Eva"
                    },
                    {
                      "ref": "C3",
                      "selected": false,
                      "value": ""
                    }
                  ],
                  "fija": false,
                  "number": 3
                },
                {
                  "cells": [
                    {
                      "ref": "A4",
                      "selected": false,
                      "value": "Marta"
                    },
                    {
                      "ref": "B4",
                      "selected": false,
                      "value": "Ana"
                    },
                    {
                      "ref": "C4",
                      "selected": false,
                      "value": ""
                    }
                  ],
                  "fija": false,
                  "number": 4
                },
                {
                  "cells": [
                    {
                      "ref": "A5",
                      "selected": false,
                      "value": "Leo"
                    },
                    {
                      "ref": "B5",
                      "selected": false,
                      "value": "Sara"
                    },
                    {
                      "ref": "C5",
                      "selected": false,
                      "value": ""
                    }
                  ],
                  "fija": false,
                  "number": 5
                },
                {
                  "cells": [
                    {
                      "ref": "A6",
                      "selected": false,
                      "value": ""
                    },
                    {
                      "ref": "B6",
                      "selected": false,
                      "value": "Marta"
                    },
                    {
                      "ref": "C6",
                      "selected": false,
                      "value": ""
                    }
                  ],
                  "fija": false,
                  "number": 6
                },
                {
                  "cells": [
                    {
                      "ref": "A7",
                      "selected": false,
                      "value": ""
                    },
                    {
                      "ref": "B7",
                      "selected": false,
                      "value": ""
                    },
                    {
                      "ref": "C7",
                      "selected": false,
                      "value": ""
                    }
                  ],
                  "fija": false,
                  "number": 7
                },
                {
                  "cells": [
                    {
                      "ref": "A8",
                      "selected": false,
                      "value": "retención"
                    },
                    {
                      "ref": "B8",
                      "selected": false,
                      "value": ""
                    },
                    {
                      "ref": "C8",
                      "selected": false,
                      "value": ""
                    }
                  ],
                  "fija": false,
                  "number": 8
                }
              ],
              "selection": "C2",
              "sheet": "Hoja1"
            },
            "tipo": "hoja"
          },
          {
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En C2 escribe "
                      },
                      {
                        "type": "inlineCode",
                        "value": "=COUNTIF($B$2:$B$6,A2)>0"
                      },
                      {
                        "type": "text",
                        "value": " y pulsa Entrar. COUNTIF (CONTAR.SI) cuenta cuántas veces está el nombre de A2 en la lista de febrero. Con >0 preguntas si está alguna vez: sale TRUE (VERDADERO) o FALSE (FALSO)."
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
                        "value": "Vuelve a seleccionar C2 y arrastra el controlador de relleno, el cuadrito de su esquina, hasta C5. Los $ sujetan la lista de febrero entera: en cada copia solo baja A2."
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
                        "value": "En B8 escribe "
                      },
                      {
                        "type": "inlineCode",
                        "value": "=COUNTIF(C2:C5,TRUE)/COUNTA(A2:A5)"
                      },
                      {
                        "type": "text",
                        "value": " y pulsa Entrar. Antes de la barra (/) cuenta cuántos vuelven. Después, COUNTA (CONTARA) cuenta los nombres del grupo de enero."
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
                        "value": "Selecciona B8 y pulsa el botón % de la cinta (pestaña Inicio, Home)."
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
        "id": "analisis-de-datos/excel/metricas-de-negocio/conversion-y-retencion/1",
        "resultado": [
          {
            "datos": {
              "columns": [
                "A",
                "B",
                "C"
              ],
              "count": 1,
              "description": "La columna vuelve muestra TRUE para Ana, Luis y Marta y FALSE para Leo. B8, seleccionada, muestra 75%.",
              "frozen": 0,
              "rows": [
                {
                  "cells": [
                    {
                      "ref": "A1",
                      "selected": false,
                      "value": "enero"
                    },
                    {
                      "ref": "B1",
                      "selected": false,
                      "value": "febrero"
                    },
                    {
                      "ref": "C1",
                      "selected": false,
                      "value": "vuelve"
                    }
                  ],
                  "fija": false,
                  "number": 1
                },
                {
                  "cells": [
                    {
                      "ref": "A2",
                      "selected": false,
                      "value": "Ana"
                    },
                    {
                      "ref": "B2",
                      "selected": false,
                      "value": "Luis"
                    },
                    {
                      "ref": "C2",
                      "selected": false,
                      "value": "TRUE"
                    }
                  ],
                  "fija": false,
                  "number": 2
                },
                {
                  "cells": [
                    {
                      "ref": "A3",
                      "selected": false,
                      "value": "Luis"
                    },
                    {
                      "ref": "B3",
                      "selected": false,
                      "value": "Eva"
                    },
                    {
                      "ref": "C3",
                      "selected": false,
                      "value": "TRUE"
                    }
                  ],
                  "fija": false,
                  "number": 3
                },
                {
                  "cells": [
                    {
                      "ref": "A4",
                      "selected": false,
                      "value": "Marta"
                    },
                    {
                      "ref": "B4",
                      "selected": false,
                      "value": "Ana"
                    },
                    {
                      "ref": "C4",
                      "selected": false,
                      "value": "TRUE"
                    }
                  ],
                  "fija": false,
                  "number": 4
                },
                {
                  "cells": [
                    {
                      "ref": "A5",
                      "selected": false,
                      "value": "Leo"
                    },
                    {
                      "ref": "B5",
                      "selected": false,
                      "value": "Sara"
                    },
                    {
                      "ref": "C5",
                      "selected": false,
                      "value": "FALSE"
                    }
                  ],
                  "fija": false,
                  "number": 5
                },
                {
                  "cells": [
                    {
                      "ref": "A6",
                      "selected": false,
                      "value": ""
                    },
                    {
                      "ref": "B6",
                      "selected": false,
                      "value": "Marta"
                    },
                    {
                      "ref": "C6",
                      "selected": false,
                      "value": ""
                    }
                  ],
                  "fija": false,
                  "number": 6
                },
                {
                  "cells": [
                    {
                      "ref": "A7",
                      "selected": false,
                      "value": ""
                    },
                    {
                      "ref": "B7",
                      "selected": false,
                      "value": ""
                    },
                    {
                      "ref": "C7",
                      "selected": false,
                      "value": ""
                    }
                  ],
                  "fija": false,
                  "number": 7
                },
                {
                  "cells": [
                    {
                      "ref": "A8",
                      "selected": false,
                      "value": "retención"
                    },
                    {
                      "ref": "B8",
                      "selected": true,
                      "value": "75%"
                    },
                    {
                      "ref": "C8",
                      "selected": false,
                      "value": ""
                    }
                  ],
                  "fija": false,
                  "number": 8
                }
              ],
              "selection": "B8",
              "sheet": "Hoja1"
            },
            "tipo": "hoja"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "De los 4 de enero vuelven 3: Ana, Luis y Marta. Es el 75 %. Eva y Sara son nuevas, así que no cuentan."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "De enero a febrero"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Un gimnasio empezó el año con 25 socios. En diciembre tiene 24, y 9 de ellos se apuntaron a lo largo del año. ¿Cuántos de los 25 primeros siguen? ¿Cuál es la retención? ¿Cuántos de los primeros se fueron?"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Al acabar, borra la hoja nueva: haz clic con el botón derecho en su pestaña, elige eliminar (Delete) y confirma."
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "retencion",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Dividir los totales de los dos meses. 5 ÷ 4 = 125 %, y no puede volver más gente de la que había. Ese número mezcla a los que vuelven con los nuevos, y no enseña que Leo se fue."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/metricas-de-negocio/conversion-y-retencion",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una clase de baile empieza con 10 alumnos. Un mes después tiene 12. Siguen 7 de los primeros y han entrado 5 nuevos."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Empezaron 10 alumnos y siguen 7 de ellos. Han entrado 5 nuevos, así que ahora son 12.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "grupo",
                  "resaltada": false
                },
                {
                  "nombre": "alumnos",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "empezaron"
                  },
                  {
                    "resaltada": false,
                    "valor": "10"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "de esos siguen"
                  },
                  {
                    "resaltada": false,
                    "valor": "7"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "han entrado"
                  },
                  {
                    "resaltada": false,
                    "valor": "5"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "ahora son"
                  },
                  {
                    "resaltada": false,
                    "valor": "12"
                  }
                ]
              ],
              "nombre": "clase de baile"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La clase ha crecido, pero 3 de los primeros se marcharon. Siguen 7 de 10, el 70 %."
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
            "value": "Con tus datos, usa el código de cada cliente en lugar del nombre. Puede haber dos personas que se llamen Ana."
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
            "value": "A medir qué parte de tus clientes vuelve a comprar."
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
            "value": "En enero compraron 4 personas y en febrero, 5. Parece que va bien. Pero pueden ser los mismos que vuelven contentos, o gente nueva que tapa a los que se fueron. Con los totales no se sabe."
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
            "value": "Primero se cierra la lista de quiénes son. Después se mira quién sigue."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://learn.microsoft.com/es-es/azure/azure-monitor/app/usage-retention",
    "requiere": [
      "analisis-de-datos/excel/referencias/absolutas",
      "analisis-de-datos/excel/metricas-de-negocio/porcentaje-y-ratio"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Del grupo de enero solo vuelve Ana: 1 ÷ 4 = 25 %."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Del grupo de febrero vuelven Ana y Sara: 2 ÷ 5 = 40 %. La persona nueva no cuenta en ninguno."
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
            "value": "Siguen 15 de los primeros: 24 − 9 = 15. La retención es 15 ÷ 25 = 60 %. Se fueron 10."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Los totales, 25 y 24, casi no cambiaron, y escondían que se había ido el 40 %."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "retención",
      "cohorte",
      "cohortes"
    ],
    "titulo": "Retención"
  },
  "analisis-de-datos/excel/metricas-de-negocio/crecimiento-y-variacion": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Las ventas bajan de 700 a 350. Al mes siguiente vuelven a 700. ¿Qué variación porcentual hay en cada paso?"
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
            "value": "Hay dos formas de contar un cambio:"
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
                    "value": "La "
                  },
                  {
                    "children": [
                      {
                        "type": "text",
                        "value": "variación absoluta"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " es el número nuevo menos el anterior. Se mide en lo mismo que ellos: dinero, pedidos, centímetros."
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
                    "value": "La "
                  },
                  {
                    "children": [
                      {
                        "type": "text",
                        "value": "variación porcentual"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " es ese cambio dividido entre el número anterior. Dice cuánto cambió por cada 100 que había."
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
            "value": "Si el resultado es positivo se llama "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "crecimiento"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (growth). Si es negativo, es una caída."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La variación porcentual tiene una forma más corta: nuevo ÷ anterior − 1. Con la planta pequeña, 15 ÷ 10 = 1.5. El 1 es toda la altura que ya tenía, los 10 centímetros. El 0.5 es lo que creció: media altura más, el 50 %."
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
                        "value": "Abre la hoja de metas (Targets). La columna month es el mes, target es la meta y actual, que en inglés significa «real», es lo que se vendió. Enero está en C2 y febrero, en C3:"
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
              "columns": [
                "A",
                "B",
                "C"
              ],
              "count": 2,
              "description": "La hoja Targets. En la columna C, C2 guarda 500, las ventas de enero, y C3 guarda 700, las de febrero.",
              "frozen": 0,
              "rows": [
                {
                  "cells": [
                    {
                      "ref": "A1",
                      "selected": false,
                      "value": "month"
                    },
                    {
                      "ref": "B1",
                      "selected": false,
                      "value": "target"
                    },
                    {
                      "ref": "C1",
                      "selected": false,
                      "value": "actual"
                    }
                  ],
                  "fija": false,
                  "number": 1
                },
                {
                  "cells": [
                    {
                      "ref": "A2",
                      "selected": false,
                      "value": "2026-01-01"
                    },
                    {
                      "ref": "B2",
                      "selected": false,
                      "value": "600"
                    },
                    {
                      "ref": "C2",
                      "selected": true,
                      "value": "500"
                    }
                  ],
                  "fija": false,
                  "number": 2
                },
                {
                  "cells": [
                    {
                      "ref": "A3",
                      "selected": false,
                      "value": "2026-02-01"
                    },
                    {
                      "ref": "B3",
                      "selected": false,
                      "value": "650"
                    },
                    {
                      "ref": "C3",
                      "selected": true,
                      "value": "700"
                    }
                  ],
                  "fija": false,
                  "number": 3
                }
              ],
              "selection": "C2:C3",
              "sheet": "Targets"
            },
            "tipo": "hoja"
          },
          {
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En Scratch, la hoja de pruebas, escribe la primera fórmula en A2201 y la segunda en A2202. Pulsa Entrar después de cada una. La primera resta. La segunda es la forma corta del porcentaje."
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
              "code": "=Targets!C3-Targets!C2\n=Targets!C3/Targets!C2-1",
              "exampleId": "analisis-de-datos/excel/metricas-de-negocio/crecimiento-y-variacion/1",
              "exampleTitle": "Crecimiento de febrero",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/metricas-de-negocio/crecimiento-y-variacion/1",
        "resultado": [
          {
            "datos": {
              "code": "200\n0.4",
              "language": "text",
              "probar": false
            },
            "tipo": "codigo"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Selecciona A2202 y pulsa el botón % de la cinta (pestaña Inicio, Home) para leer el 0.4 como porcentaje:"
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
              "descripcion": "Excel en la hoja Scratch. A2201 muestra 200 y A2202, seleccionada, muestra 40%. La barra de fórmulas contiene =Targets!C3/Targets!C2-1.",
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
                        "ref": "A2201",
                        "selected": false,
                        "tabla": null,
                        "value": "200"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2201",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2201
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A2202",
                        "selected": true,
                        "tabla": null,
                        "value": "40%"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2202",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2202
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A2203",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2203",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2203
                  }
                ],
                "selection": "A2202",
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
                  "valor": "A2202"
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
                  "valor": "=Targets!C3/Targets!C2-1"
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
                "value": "Febrero vendió 200 más que enero. Es un crecimiento del 40 %: 700 ÷ 500 = 1.4, y al quitar el 1 queda 0.4."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Crecimiento de febrero"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Un gimnasio tiene 80 socios en enero, 100 en febrero y 90 en marzo. ¿Qué variación porcentual hay de enero a febrero, de febrero a marzo y de enero a marzo? ¿La tercera es la suma de las otras dos?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "variacion",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Olvidar los paréntesis al restar primero. "
          },
          {
            "type": "inlineCode",
            "value": "=Targets!C3-Targets!C2/Targets!C2"
          },
          {
            "type": "text",
            "value": " da 699: Excel divide antes de restar, así que calcula 700 − 1. Con paréntesis, "
          },
          {
            "type": "inlineCode",
            "value": "=(Targets!C3-Targets!C2)/Targets!C2"
          },
          {
            "type": "text",
            "value": " da 0.4, igual que la forma corta."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/metricas-de-negocio/crecimiento-y-variacion",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Dos plantas crecen 5 centímetros. La pequeña medía 10: ha crecido la mitad de su altura. La grande medía 100, y casi no se nota."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "botones": [],
          "categorias": [
            "planta pequeña",
            "planta grande"
          ],
          "descripcion": "Dos parejas de columnas. La planta pequeña pasa de 10 a 15. La grande pasa de 100 a 105, y sus dos columnas se ven casi iguales.",
          "ejes": {},
          "etiquetas": [
            "valor"
          ],
          "horizontal": false,
          "partes": [],
          "porcentaje": false,
          "series": [
            {
              "nombre": "antes",
              "valores": [
                10,
                100
              ]
            },
            {
              "nombre": "ahora",
              "valores": [
                15,
                105
              ]
            }
          ],
          "tipo": "columnas",
          "titulo": "Altura en centímetros"
        },
        "tipo": "grafica"
      }
    ],
    "nota": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Si el número anterior es 0, no hay variación porcentual y la fórmula da un error ("
          },
          {
            "type": "inlineCode",
            "value": "#DIV/0!"
          },
          {
            "type": "text",
            "value": "). En ese caso cuenta el cambio en cantidad, como «de 0 a 30 pedidos»."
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
            "value": "A medir cuánto cambió un número, en cantidad y en porcentaje."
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
            "value": "Un producto pasó de 100 a 200 ventas. Otro pasó de 10000 a 10100. Los dos venden 100 más. Pero el primero vende el doble y el segundo, casi lo mismo que antes. Decir «100 más» no basta."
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
            "value": "El porcentaje mira hacia atrás: compara con lo que había, no con lo que hay."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/calculate-percentages",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Primero, −50 %: 350 ÷ 700 − 1 = −0.5. Después, +100 %: 700 ÷ 350 − 1 = 1."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "El cambio es de 350 las dos veces, pero se divide entre un número distinto."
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
                    "value": "De enero a febrero: 100 ÷ 80 − 1 = 0.25, +25 %."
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
                    "value": "De febrero a marzo: 90 ÷ 100 − 1 = −0.1, −10 %."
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
                    "value": "De enero a marzo: 90 ÷ 80 − 1 = 0.125, +12.5 %."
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
            "value": "No es la suma, que sería 15 %. El 25 % se calculó sobre 80 socios y el 10 %, sobre 100."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "variación absoluta",
      "variación porcentual",
      "crecimiento"
    ],
    "titulo": "Crecimiento y variación"
  },
  "analisis-de-datos/excel/metricas-de-negocio/cumplimiento-de-meta": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En enero la meta era 600 y se vendió 500. ¿Qué cumplimiento y qué diferencia salen? ¿Y si juntas los dos meses?"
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
                "value": "cumplimiento de meta"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " es el resultado real dividido entre la meta. Un 100 % significa llegar justo. El resultado no es una parte de la meta, así que puede pasar del 100 %."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Para saber la distancia, resta: resultado real − meta. Si sale positivo, te pasaste. Si sale negativo, te faltó."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Pasarse no siempre es bueno. Vender más de lo previsto suele ser buena noticia; gastar más, no. Di siempre cuál de los dos casos es."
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
                        "value": "En la hoja de metas (Targets), la columna B, target, guarda la meta de cada mes. La columna C, actual, guarda lo que se vendió. Febrero está en la fila 3:"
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
              "columns": [
                "A",
                "B",
                "C"
              ],
              "count": 2,
              "description": "La hoja Targets. En la fila 3, febrero, B3 guarda la meta, 650, y C3 guarda la venta real, 700. En la fila 2, enero, la meta es 600 y la venta, 500.",
              "frozen": 0,
              "rows": [
                {
                  "cells": [
                    {
                      "ref": "A1",
                      "selected": false,
                      "value": "month"
                    },
                    {
                      "ref": "B1",
                      "selected": false,
                      "value": "target"
                    },
                    {
                      "ref": "C1",
                      "selected": false,
                      "value": "actual"
                    }
                  ],
                  "fija": false,
                  "number": 1
                },
                {
                  "cells": [
                    {
                      "ref": "A2",
                      "selected": false,
                      "value": "2026-01-01"
                    },
                    {
                      "ref": "B2",
                      "selected": false,
                      "value": "600"
                    },
                    {
                      "ref": "C2",
                      "selected": false,
                      "value": "500"
                    }
                  ],
                  "fija": false,
                  "number": 2
                },
                {
                  "cells": [
                    {
                      "ref": "A3",
                      "selected": false,
                      "value": "2026-02-01"
                    },
                    {
                      "ref": "B3",
                      "selected": true,
                      "value": "650"
                    },
                    {
                      "ref": "C3",
                      "selected": true,
                      "value": "700"
                    }
                  ],
                  "fija": false,
                  "number": 3
                }
              ],
              "selection": "B3:C3",
              "sheet": "Targets"
            },
            "tipo": "hoja"
          },
          {
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En Scratch, la hoja de pruebas, escribe la primera fórmula en A2221 y la segunda en A2222. Pulsa Entrar después de cada una. La primera es lo real entre la meta. La segunda es lo real menos la meta."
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
              "code": "=Targets!C3/Targets!B3\n=Targets!C3-Targets!B3",
              "exampleId": "analisis-de-datos/excel/metricas-de-negocio/cumplimiento-de-meta/1",
              "exampleTitle": "La meta de febrero",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/metricas-de-negocio/cumplimiento-de-meta/1",
        "resultado": [
          {
            "datos": {
              "code": "1.076923077\n50",
              "language": "text",
              "probar": false
            },
            "tipo": "codigo"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "En la celda verás menos decimales si la columna es estrecha. Selecciona A2221 y pulsa el botón % de la cinta (pestaña Inicio, Home):"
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
              "descripcion": "Excel en la hoja Scratch. A2221, seleccionada, muestra 108%, y A2222 muestra 50. La barra de fórmulas contiene =Targets!C3/Targets!B3.",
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
                        "ref": "A2221",
                        "selected": true,
                        "tabla": null,
                        "value": "108%"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2221",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2221
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A2222",
                        "selected": false,
                        "tabla": null,
                        "value": "50"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2222",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2222
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A2223",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2223",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2223
                  }
                ],
                "selection": "A2221",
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
                  "valor": "A2221"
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
                  "valor": "=Targets!C3/Targets!B3"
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
                "value": "Febrero cumplió el 108 % de su meta: vendió 50 más de lo previsto. Son ventas, así que es buena noticia."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "La meta de febrero"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Esta semana querías correr 20 kilómetros y corriste 25. También querías usar el teléfono 10 horas como mucho, y lo usaste 12. Calcula el cumplimiento y la diferencia de cada meta. ¿Las dos salieron bien?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "cumplimiento",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Dividir al revés. "
          },
          {
            "type": "inlineCode",
            "value": "=Targets!B3/Targets!C3"
          },
          {
            "type": "text",
            "value": " da 0.93, un 93 %. Parece que febrero no llegó, cuando vendió de más. La meta va siempre detrás de la barra (/)."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/metricas-de-negocio/cumplimiento-de-meta",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Quieres ahorrar 200 para una bici y ya tienes 150. Llevas 150 de 200, el 75 %. Te faltan 50."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "botones": [],
          "categorias": [
            "meta",
            "ahorrado"
          ],
          "descripcion": "Dos barras tumbadas. La de lo ahorrado llega a 150 y la de la meta, a 200. A la primera le falta un cuarto para alcanzar a la segunda.",
          "ejes": {},
          "etiquetas": [
            "valor"
          ],
          "horizontal": true,
          "partes": [],
          "porcentaje": false,
          "series": [
            {
              "nombre": "dinero",
              "valores": [
                200,
                150
              ]
            }
          ],
          "tipo": "columnas",
          "titulo": "Ahorro para la bici"
        },
        "tipo": "grafica"
      }
    ],
    "objetivo": [
      {
        "datos": [
          {
            "type": "text",
            "value": "A decir si un resultado llegó a su meta, y por cuánto."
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
            "value": "En febrero vendiste 700. ¿Está bien? Con ese número solo no se sabe. Si querías vender 650, sí. Si querías vender 1000, te quedaste lejos."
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
            "value": "Antes de medir, decide si pasarte sería bueno o malo."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://learn.microsoft.com/es-es/dynamics365/business-central/finance-powerbi-kpis",
    "requiere": [
      "analisis-de-datos/excel/metricas-de-negocio/porcentaje-y-ratio"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Enero cumplió el 83 %: 500 ÷ 600 = 0.83. Le faltaron 100: 500 − 600 = −100."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Entre los dos meses se vendió 1200 y la meta era 1250. El cumplimiento es 1200 ÷ 1250 = 0.96, el 96 %, y faltaron 50. Lo que sobró en febrero no tapa lo que faltó en enero."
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
                    "value": "Correr: 25 ÷ 20 = 1.25, el 125 %. Son 5 kilómetros de más. Salió bien."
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
                    "value": "Teléfono: 12 ÷ 10 = 1.2, el 120 %. Son 2 horas de más. Salió mal, porque la meta era no pasarse."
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
    "terminos": [
      "cumplimiento de meta",
      "cumplimiento de la meta"
    ],
    "titulo": "Cumplimiento de meta"
  },
  "analisis-de-datos/excel/metricas-de-negocio/definicion": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Otra métrica se llama «pedidos completados de febrero» y se mide en número de pedidos. Mira la tabla de arriba. ¿Cuánto vale? ¿Qué pedido de febrero queda fuera?"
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
            "value": "Una "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "métrica"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " es un número que dice cómo va algo, como un negocio, y que se calcula siempre de la misma manera. Para que todos obtengan el mismo resultado, escribe cuatro cosas:"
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
                    "value": "Qué se suma o se cuenta: importes, pedidos, clientes."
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
                    "value": "Qué filas entran: por ejemplo, solo los pedidos completados."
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
                    "value": "De qué fechas."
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
                    "value": "En qué se mide: dinero, número de pedidos, porcentaje."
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
                        "value": "Escribe la métrica con sus cuatro partes:"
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
              "descripcion": "Las cuatro partes de la métrica. Se suman los importes de los pedidos completados, de todas las fechas de la hoja, y el resultado es dinero.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "parte",
                      "resaltada": false
                    },
                    {
                      "nombre": "decisión",
                      "resaltada": false
                    }
                  ],
                  "filas": [
                    [
                      {
                        "resaltada": false,
                        "valor": "qué se suma"
                      },
                      {
                        "resaltada": false,
                        "valor": "los importes"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "qué filas"
                      },
                      {
                        "resaltada": false,
                        "valor": "pedidos completados"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "qué fechas"
                      },
                      {
                        "resaltada": false,
                        "valor": "todas"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "se mide en"
                      },
                      {
                        "resaltada": false,
                        "valor": "dinero"
                      }
                    ]
                  ],
                  "nombre": "ventas completadas"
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
                        "value": "En la hoja de ventas (Sales), busca los pedidos que entran. La columna status dice el estado: completed es completado, cancelled es cancelado y pending es pendiente. El importe está en amount."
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
              "descripcion": "Los ocho pedidos con su fecha (order_date), su estado y su importe. Están resaltados los seis completados. El tercero está cancelado y el séptimo, pendiente.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "order_date",
                      "resaltada": false
                    },
                    {
                      "nombre": "status",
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
                        "valor": "2026-01-05"
                      },
                      {
                        "resaltada": true,
                        "valor": "completed"
                      },
                      {
                        "resaltada": true,
                        "valor": "200"
                      }
                    ],
                    [
                      {
                        "resaltada": true,
                        "valor": "2026-01-10"
                      },
                      {
                        "resaltada": true,
                        "valor": "completed"
                      },
                      {
                        "resaltada": true,
                        "valor": "300"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "2026-01-20"
                      },
                      {
                        "resaltada": false,
                        "valor": "cancelled"
                      },
                      {
                        "resaltada": false,
                        "valor": "600"
                      }
                    ],
                    [
                      {
                        "resaltada": true,
                        "valor": "2026-02-02"
                      },
                      {
                        "resaltada": true,
                        "valor": "completed"
                      },
                      {
                        "resaltada": true,
                        "valor": "300"
                      }
                    ],
                    [
                      {
                        "resaltada": true,
                        "valor": "2026-02-05"
                      },
                      {
                        "resaltada": true,
                        "valor": "completed"
                      },
                      {
                        "resaltada": true,
                        "valor": "100"
                      }
                    ],
                    [
                      {
                        "resaltada": true,
                        "valor": "2026-02-05"
                      },
                      {
                        "resaltada": true,
                        "valor": "completed"
                      },
                      {
                        "resaltada": true,
                        "valor": "200"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "2026-02-10"
                      },
                      {
                        "resaltada": false,
                        "valor": "pending"
                      },
                      {
                        "resaltada": false,
                        "valor": "300"
                      }
                    ],
                    [
                      {
                        "resaltada": true,
                        "valor": "2026-02-15"
                      },
                      {
                        "resaltada": true,
                        "valor": "completed"
                      },
                      {
                        "resaltada": true,
                        "valor": "100"
                      }
                    ]
                  ],
                  "nombre": "Sales"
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
                        "value": "Abre Scratch, la hoja de pruebas. Para llegar a A2171, escríbelo en el cuadro de nombres y pulsa Entrar."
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
                        "value": "Escribe la fórmula y pulsa Entrar. SUMIFS (SUMAR.SI.CONJUNTO) suma los importes de las filas cuyo estado es completed. También sirve con una sola condición."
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
              "code": "=SUMIFS(tSales[amount],tSales[status],\"completed\")",
              "exampleId": "analisis-de-datos/excel/metricas-de-negocio/definicion/1",
              "exampleTitle": "Ventas completadas",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/metricas-de-negocio/definicion/1",
        "resultado": [
          {
            "datos": {
              "code": "1200",
              "language": "text",
              "probar": false
            },
            "tipo": "codigo"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Vuelve a seleccionar A2171 para ver su fórmula en la barra:"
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
              "descripcion": "Excel en la hoja Scratch. A2171, seleccionada, muestra 1200. La barra de fórmulas contiene =SUMIFS(tSales[amount],tSales[status],\"completed\").",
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
                        "ref": "A2171",
                        "selected": true,
                        "tabla": null,
                        "value": "1200"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2171",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2171
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A2172",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2172",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2172
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A2173",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2173",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2173
                  }
                ],
                "selection": "A2171",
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
                  "valor": "A2171"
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
                  "valor": "=SUMIFS(tSales[amount],tSales[status],\"completed\")"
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
                "value": "Los ocho pedidos suman 2100. Quedan fuera los 600 del cancelado y los 300 del pendiente: 2100 − 600 − 300 = 1200."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Ventas completadas"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una tienda anota lo que pasa con sus paquetes:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Cinco paquetes. Cuatro están entregados, el 28 de febrero, el 3 y el 9 de marzo y el 1 de abril. El del 5 de marzo está devuelto.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "día",
                  "resaltada": false
                },
                {
                  "nombre": "estado",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "28 de febrero"
                  },
                  {
                    "resaltada": false,
                    "valor": "entregado"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "3 de marzo"
                  },
                  {
                    "resaltada": false,
                    "valor": "entregado"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "5 de marzo"
                  },
                  {
                    "resaltada": false,
                    "valor": "devuelto"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "9 de marzo"
                  },
                  {
                    "resaltada": false,
                    "valor": "entregado"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "1 de abril"
                  },
                  {
                    "resaltada": false,
                    "valor": "entregado"
                  }
                ]
              ],
              "nombre": "paquetes"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La métrica es «paquetes entregados en marzo». ¿Cuánto vale? ¿Cuánto saldría si alguien se olvida de mirar la fecha? ¿Y si se olvida del estado?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "metrica",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Decir solo «ventas» y sumar toda la columna. "
          },
          {
            "type": "inlineCode",
            "value": "=SUM(tSales[amount])"
          },
          {
            "type": "text",
            "value": " da 2100, con un pedido cancelado y otro pendiente dentro. Excel no avisa, porque la suma está bien hecha. El problema es que nadie dijo qué filas entraban."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/metricas-de-negocio/definicion",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Cuánto mide Iván? Con zapatos, 173 centímetros. Descalzo, 170. Los dos números están bien medidos, pero contestan a preguntas distintas. Si quieres comparar a dos personas, mídelas igual: las dos descalzas."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "La misma persona mide 173 centímetros con zapatos y 170 descalza.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "cómo se mide",
                  "resaltada": false
                },
                {
                  "nombre": "centímetros",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "con zapatos"
                  },
                  {
                    "resaltada": false,
                    "valor": "173"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "descalzo"
                  },
                  {
                    "resaltada": false,
                    "valor": "170"
                  }
                ]
              ],
              "nombre": "altura de Iván"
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
            "value": "Una métrica que se vigila porque mide un objetivo importante se llama indicador clave (key performance indicator, KPI)."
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
            "value": "A dejar escrito qué cuenta un número antes de calcularlo."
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
            "value": "En una reunión, una persona dice que se vendió 2100 y otra dice que 1200. Las dos usaron la misma hoja y las dos sumaron bien. Una sumó todos los pedidos. La otra, solo los que se completaron."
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
            "value": "Si dos personas traen números distintos, compara primero sus definiciones y después sus cuentas."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/key-performance-indicators-kpis-in-power-pivot",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Vale 4. En febrero hay cinco pedidos, y el del día 10 queda fuera porque está pendiente."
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
            "value": "Vale 2: los del 3 y el 9 de marzo. Sin mirar la fecha saldrían 4, todos los entregados. Sin mirar el estado saldrían 3, todos los de marzo, con el devuelto dentro."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "métrica",
      "métricas"
    ],
    "titulo": "Métricas de negocio"
  },
  "analisis-de-datos/excel/metricas-de-negocio/margen-y-rentabilidad": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Haces una rebaja y cobras 400 por los mismos productos, que te siguen costando 350. Antes de calcular, ¿crees que el margen baja un poco o mucho? ¿Cuánto vale?"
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
            "value": "Hacen falta dos números. Los ingresos son el dinero que cobras por vender. El coste directo es lo que pagaste por eso mismo que vendiste."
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
                    "value": "El "
                  },
                  {
                    "children": [
                      {
                        "type": "text",
                        "value": "beneficio bruto"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " (gross profit) es ingresos − coste directo. Es una cantidad de dinero."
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
                    "value": "El "
                  },
                  {
                    "children": [
                      {
                        "type": "text",
                        "value": "margen bruto"
                      }
                    ],
                    "type": "strong"
                  },
                  {
                    "type": "text",
                    "value": " (gross margin) es ese beneficio dividido entre los ingresos. Es un porcentaje, y dice cuánto te queda de cada 100 que cobras."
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
            "value": "«Bruto» avisa de que aún faltan gastos por restar, como el alquiler, los sueldos y los impuestos."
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
                        "value": "Los ingresos son 500, las ventas de enero. Están en C2 de la hoja de metas (Targets). El libro no guarda lo que costaron los productos, así que usa un coste inventado de 350."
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
                        "value": "En A2271 de Scratch, la hoja de pruebas, escribe la fórmula y pulsa Entrar. LET guarda los dos números con su nombre y termina con la cuenta."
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
              "code": "=LET(ingreso,Targets!C2,coste,350,(ingreso-coste)/ingreso)",
              "exampleId": "analisis-de-datos/excel/metricas-de-negocio/margen-y-rentabilidad/1",
              "exampleTitle": "El margen de enero",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/metricas-de-negocio/margen-y-rentabilidad/1",
        "resultado": [
          {
            "datos": {
              "code": "0.3",
              "language": "text",
              "probar": false
            },
            "tipo": "codigo"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Vuelve a seleccionar A2271 y pulsa el botón % de la cinta (pestaña Inicio, Home):"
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
              "descripcion": "Excel en la hoja Scratch. A2271, seleccionada, muestra 30%. La barra de fórmulas contiene =LET(ingreso,Targets!C2,coste,350,(ingreso-coste)/ingreso).",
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
                        "ref": "A2271",
                        "selected": true,
                        "tabla": null,
                        "value": "30%"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2271",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2271
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A2272",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2272",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2272
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A2273",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2273",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2273
                  }
                ],
                "selection": "A2271",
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
                  "valor": "A2271"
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
                  "valor": "=LET(ingreso,Targets!C2,coste,350,(ingreso-coste)/ingreso)"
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
                "value": "El beneficio bruto es 500 − 350 = 150, y 150 ÷ 500 = 0.3. De cada 100 que cobras te quedan 30."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "El margen de enero"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una panadería cobra 200 por el pan, que le cuesta 120. Cobra 100 por las tartas, que le cuestan 40. Calcula cuánto dinero le deja cada producto y qué margen tiene. ¿Gana el mismo en las dos cuentas?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "margen-bruto",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Dividir entre el coste. 150 ÷ 350 = 0.43, y ese 43 % no es el margen: dice cuánto añadiste a lo que te costó."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "El fallo se paga al poner precios. Quieres un margen del 30 % y le sumas un 30 % al coste: 350 + 105 = 455. Pero 105 ÷ 455 = 0.23, y tu margen es del 23 %."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Si te tiene que quedar el 30 %, el coste es el otro 70 % del precio: 350 ÷ 0.7 = 500."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/metricas-de-negocio/margen-y-rentabilidad",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Vendes un sándwich a 5. El pan y el relleno te costaron 3. Te quedan 2."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "botones": [],
          "categorias": [
            "Ingredientes",
            "Te quedan"
          ],
          "descripcion": "Un círculo que representa los 5 cobrados. Los ingredientes ocupan 3 partes y lo que te queda ocupa 2.",
          "ejes": {},
          "etiquetas": [
            "nombre",
            "valor"
          ],
          "partes": [],
          "series": [
            {
              "nombre": "Valor",
              "valores": [
                3,
                2
              ]
            }
          ],
          "tipo": "circular",
          "titulo": "Los 5 que cobras por un sándwich"
        },
        "tipo": "grafica"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "De cada 5 que cobras te quedan 2: el 40 %."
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
            "value": "La hoja de productos (Products) guarda el precio al que vende la tienda. No lo uses como coste: el coste es lo que la tienda pagó."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "LET está en Microsoft 365, Excel 2021 y Excel 2024."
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
            "value": "A calcular cuánto te queda de lo que cobras, después de pagar lo que vendiste."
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
            "value": "En enero vendiste 500. ¿Eso es lo que ganaste? No, porque antes tuviste que comprar esos productos. Si te costaron 490, casi no ganaste nada."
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
            "value": "Vender mucho y ganar poco es posible. Mira siempre los dos números."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://learn.microsoft.com/es-es/dynamics365/business-central/finance-powerbi-kpis",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Baja mucho, al 12.5 %: (400 − 350) ÷ 400 = 50 ÷ 400. La rebaja fue de 100, y salió entera de los 150 que te quedaban."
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
                    "value": "Pan: 200 − 120 = 80. Margen: 80 ÷ 200 = 40 %."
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
                    "value": "Tartas: 100 − 40 = 60. Margen: 60 ÷ 100 = 60 %."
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
            "value": "No gana el mismo. El pan deja más dinero, porque vende el doble. Las tartas tienen más margen: de cada 100 que cobra por ellas le quedan 60, y por el pan, 40."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "margen bruto",
      "beneficio bruto"
    ],
    "titulo": "Margen bruto"
  },
  "analisis-de-datos/excel/metricas-de-negocio/media-ponderada": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "El pedido 102 pasa de 1 a 10 unidades, con el mismo precio de 300. ¿Qué le pasa a la media ponderada? ¿Y a la media normal de los precios? No hace falta que calcules los números."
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
            "value": "En una "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "media ponderada"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (weighted average) cada número cuenta según su peso, que dice cuántas veces vale. En la compra, el peso de cada precio es su cantidad de cuadernos. Se calcula así:"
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
                    "value": "Multiplica cada número por su peso: 4 × 1 = 4 y 2 × 3 = 6."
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
                    "value": "Suma esos resultados: 4 + 6 = 10."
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
                    "value": "Divide entre la suma de los pesos: 10 ÷ (1 + 3) = 2.50."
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
            "value": "En Excel, SUMPRODUCT (SUMAPRODUCTO) hace los dos primeros pasos a la vez."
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
                        "value": "En la hoja de ventas (Sales), mira la cantidad de unidades (quantity) y el precio de cada una (unit_price). El peso de cada precio es su cantidad."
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
              "descripcion": "Los ocho pedidos con su número (order_id), sus unidades y su precio. En total hay 8 unidades a 50, 5 unidades a 100 y 4 unidades a 300.",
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
                        "valor": "101"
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
                        "valor": "102"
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
                        "valor": "103"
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
                        "valor": "104"
                      },
                      {
                        "resaltada": false,
                        "valor": "3"
                      },
                      {
                        "resaltada": false,
                        "valor": "100"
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
                      },
                      {
                        "resaltada": false,
                        "valor": "50"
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
                      },
                      {
                        "resaltada": false,
                        "valor": "50"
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
                        "valor": "2"
                      },
                      {
                        "resaltada": false,
                        "valor": "50"
                      }
                    ]
                  ],
                  "nombre": "Sales"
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
                        "value": "En A2241 de Scratch, la hoja de pruebas, escribe la fórmula y pulsa Entrar. Entran los ocho pedidos, sea cual sea su estado."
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
              "code": "=SUMPRODUCT(tSales[quantity],tSales[unit_price])/SUM(tSales[quantity])",
              "exampleId": "analisis-de-datos/excel/metricas-de-negocio/media-ponderada/1",
              "exampleTitle": "Precio medio de una unidad",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/metricas-de-negocio/media-ponderada/1",
        "resultado": [
          {
            "datos": {
              "code": "123.529411765",
              "language": "text",
              "probar": false
            },
            "tipo": "codigo"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Vuelve a seleccionar A2241. La celda muestra los decimales que caben:"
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
              "descripcion": "Excel en la hoja Scratch. A2241, seleccionada, muestra 123.529412, con menos decimales porque no caben más. La barra de fórmulas contiene SUMPRODUCT dividida entre SUM.",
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
                        "ref": "A2241",
                        "selected": true,
                        "tabla": null,
                        "value": "123.529412"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2241",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2241
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A2242",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2242",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2242
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A2243",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2243",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2243
                  }
                ],
                "selection": "A2241",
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
                  "valor": "A2241"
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
                  "valor": "=SUMPRODUCT(tSales[quantity],tSales[unit_price])/SUM(tSales[quantity])"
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
                "value": "Es 2100 ÷ 17: el dinero de todos los pedidos entre las 17 unidades. Cada unidad pedida sale, de media, a 123.53."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "La media normal de los ocho precios, "
              },
              {
                "type": "inlineCode",
                "value": "=AVERAGE(tSales[unit_price])"
              },
              {
                "type": "text",
                "value": ", da 156.25. Sale más alta porque cuenta igual un pedido de 1 unidad a 300 que otro de 4 unidades a 50."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Precio medio de una unidad"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En un curso, el examen cuenta 3 veces y el trabajo, 1 vez. Sacas un 6 en el examen y un 10 en el trabajo. ¿Cuál es tu nota final? ¿Es más alta o más baja que la media normal de 6 y 10?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "media-ponderada",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Hacer la media de dos medias. En enero cada pedido completado valió 250 de media y en febrero, 175. La media de 250 y 175 es 212.50, pero la de los seis pedidos es 200. En enero hubo 2 pedidos y en febrero 4, así que febrero tiene que pesar el doble: (250 × 2 + 175 × 4) ÷ 6 = 200."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/metricas-de-negocio/media-ponderada",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Escribe el precio de cada cuaderno en su propia fila. Ahora la media sale bien: 4 + 2 + 2 + 2 = 10, y 10 ÷ 4 = 2.50."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "La compra tiene dos filas, 1 cuaderno a 4 y 3 cuadernos a 2. Con un cuaderno por fila, los precios son 4, 2, 2 y 2.",
          "operacion": "escribir cada cuaderno en su fila",
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "precio",
                  "resaltada": false
                },
                {
                  "nombre": "cuadernos",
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
                    "valor": "1"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "2"
                  },
                  {
                    "resaltada": false,
                    "valor": "3"
                  }
                ]
              ],
              "nombre": "la compra"
            },
            {
              "columnas": [
                {
                  "nombre": "cuaderno",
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
                    "valor": "1"
                  },
                  {
                    "resaltada": false,
                    "valor": "4"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "2"
                  },
                  {
                    "resaltada": false,
                    "valor": "2"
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
                  }
                ]
              ],
              "nombre": "uno por fila"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "El precio 2 aparece tres veces porque hay tres cuadernos con ese precio."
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
            "value": "A calcular una media en la que unos números cuentan más que otros."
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
            "value": "Compras 1 cuaderno a 4 y 3 cuadernos a 2. ¿Cuánto te costó cada cuaderno, de media? La media de 4 y 2 es 3. Pero pagaste 10 por 4 cuadernos, así que salen a 2.50. La media normal no sabe que compraste más de los baratos."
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
            "value": "Antes de hacer una media, piensa si todas las filas merecen contar lo mismo."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/office/calcular-el-promedio-de-un-grupo-de-n%C3%BAmeros-e158ef61-421c-4839-8290-34d7b1e68283",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "La ponderada sube, porque ahora hay más unidades caras. Pasa de 123.53 a 184.62."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La normal no cambia, porque los ocho precios son los mismos."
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
            "value": "Es 7: (6 × 3 + 10 × 1) ÷ (3 + 1) = 28 ÷ 4. La media normal es 8. La final es más baja, porque el examen, donde sacaste menos, pesa más."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "media ponderada",
      "medias ponderadas"
    ],
    "titulo": "Media ponderada"
  },
  "analisis-de-datos/excel/metricas-de-negocio/porcentaje-y-ratio": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Hay 3 pedidos en tienda y 5 por internet. Alguien divide 3 ÷ 5 = 0.6 y dice que el 60 % de los pedidos son en tienda. ¿Tiene razón?"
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
                "value": "ratio"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " es la división de una cantidad entre otra para compararlas. Se lee de dos formas:"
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
                    "value": "Si la primera es una parte de la segunda, el resultado va de 0 a 1 y se lee como porcentaje. A menudo se llama tasa, como la tasa de cancelación."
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
                    "value": "Si son dos grupos distintos, el resultado puede pasar de 1. Se lee «por cada uno», como los vasos por limón."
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
            "value": "La segunda cantidad no puede ser cero. Si lo es, la fórmula da un error ("
          },
          {
            "type": "inlineCode",
            "value": "#DIV/0!"
          },
          {
            "type": "text",
            "value": ")."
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
                        "value": "En la hoja de ventas (Sales), el estado (status) de un pedido cancelado es cancelled. Hay uno entre ocho:"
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
              "descripcion": "Los ocho pedidos con su número (order_id), su estado y su canal (channel). Está resaltado el 103, el único cancelado. Cinco son de Online, por internet, y tres de Store, en tienda.",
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
                    },
                    {
                      "nombre": "channel",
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
                      },
                      {
                        "resaltada": false,
                        "valor": "Online"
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
                      },
                      {
                        "resaltada": false,
                        "valor": "Store"
                      }
                    ],
                    [
                      {
                        "resaltada": true,
                        "valor": "103"
                      },
                      {
                        "resaltada": true,
                        "valor": "cancelled"
                      },
                      {
                        "resaltada": true,
                        "valor": "Online"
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
                      },
                      {
                        "resaltada": false,
                        "valor": "Online"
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
                      },
                      {
                        "resaltada": false,
                        "valor": "Store"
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
                      },
                      {
                        "resaltada": false,
                        "valor": "Online"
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
                      },
                      {
                        "resaltada": false,
                        "valor": "Store"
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
                      },
                      {
                        "resaltada": false,
                        "valor": "Online"
                      }
                    ]
                  ],
                  "nombre": "Sales"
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
                        "value": "En A2191 de Scratch, la hoja de pruebas, escribe la fórmula y pulsa Entrar. COUNTIFS (CONTAR.SI.CONJUNTO) cuenta los cancelados. COUNT (CONTAR) cuenta todos los números de pedido."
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
              "code": "=COUNTIFS(tSales[status],\"cancelled\")/COUNT(tSales[order_id])",
              "exampleId": "analisis-de-datos/excel/metricas-de-negocio/porcentaje-y-ratio/1",
              "exampleTitle": "Tasa de cancelación",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/metricas-de-negocio/porcentaje-y-ratio/1",
        "resultado": [
          {
            "datos": {
              "code": "0.125",
              "language": "text",
              "probar": false
            },
            "tipo": "codigo"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "El cancelado es uno de los ocho, así que es una parte: 1 ÷ 8 = 0.125. Para leerlo como porcentaje:"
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
                        "value": "Selecciona A2191. En la pestaña Inicio (Home) de la cinta, pulsa el botón %:"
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
              "descripcion": "La pestaña Inicio elegida en la cinta. Debajo, resaltado, el botón del porcentaje.",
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
                  "valor": "%"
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
                        "value": "Se ve 13%, porque Excel redondea lo que muestra. Cerca de ese botón está el de aumentar decimales (Increase Decimal). Si dejas el ratón encima de un botón, aparece su nombre. Púlsalo una vez y se ve 12.5%."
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
              "descripcion": "Excel en la hoja Scratch. A2191, seleccionada, muestra 12.5%. La barra de fórmulas contiene los pedidos cancelados divididos entre todos los pedidos.",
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
                        "ref": "A2191",
                        "selected": true,
                        "tabla": null,
                        "value": "12.5%"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2191",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2191
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A2192",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2192",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2192
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A2193",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2193",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2193
                  }
                ],
                "selection": "A2191",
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
                  "valor": "A2191"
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
                  "valor": "=COUNTIFS(tSales[status],\"cancelled\")/COUNT(tSales[order_id])"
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
                "value": "Se canceló 1 de cada 8 pedidos, el 12.5 %."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Tasa de cancelación"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "A una clase van 24 alumnos y 2 maestros. Hoy faltan 6 alumnos. Calcula qué parte de los alumnos falta y cuántos alumnos hay por maestro cuando vienen todos. ¿Cuál se lee como porcentaje?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "ratio",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Ver 0.125 y apuntar 0.125 %. El signo % ya quiere decir «de cada 100», y 0.125 son 12.5 de cada 100. Un 0.125 % sería 1 pedido cancelado de cada 800, cien veces menos."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/metricas-de-negocio/porcentaje-y-ratio",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Juegas 4 partidos y ganas 3. Con 3 limones haces 6 vasos de limonada. Las dos cosas se comparan dividiendo, pero no se leen igual:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Tres partidos ganados entre cuatro jugados es 0.75 y se lee el 75 %. Seis vasos entre tres limones es 2 y se lee dos por limón.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "división",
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
                    "valor": "3 ganados ÷ 4 jugados"
                  },
                  {
                    "resaltada": false,
                    "valor": "el 75 %"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "6 vasos ÷ 3 limones"
                  },
                  {
                    "resaltada": false,
                    "valor": "2 por limón"
                  }
                ]
              ],
              "nombre": "dos divisiones"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Los partidos ganados están dentro de los jugados: son una parte. Los vasos no son una parte de los limones."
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
            "value": "También se usa el porcentaje para comparar con un punto de partida, como el mes anterior o una meta. Ahí el resultado sí puede pasar del 100 %. Lo verás en fichas siguientes."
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
            "value": "A comparar dos cantidades con una división y a saber cuándo se lee como porcentaje."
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
            "value": "Una tienda canceló 3 pedidos este mes y otra canceló 8. Parece que la segunda trabaja peor. Pero la primera tuvo solo 10 pedidos, y la segunda tuvo 100. Para compararlas hay que tener en cuenta los dos números."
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
            "value": "Lee la división en voz alta con «de cada 100». Si la frase suena rara, no es un porcentaje."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/calculate-percentages",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "No. Los 3 de tienda no están dentro de los 5 de internet: son dos grupos distintos. Ese 0.6 dice que hay 0.6 pedidos en tienda por cada uno por internet."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "El porcentaje se calcula sobre todos los pedidos: 3 ÷ 8 = 0.375, el 37.5 %."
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
            "value": "Falta el 25 %: 6 ÷ 24 = 0.25. Se lee como porcentaje porque los que faltan son una parte de los 24."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Hay 12 alumnos por maestro: 24 ÷ 2 = 12. Alumnos y maestros son dos grupos distintos, así que no es un porcentaje."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "ratio",
      "ratios"
    ],
    "titulo": "Porcentaje y ratio"
  },
  "analisis-de-datos/excel/metricas-de-negocio/tasa-de-conversion": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Haces el pago más fácil. Siguen entrando 200 personas y 40 eligen algo, pero ahora compran 20. ¿Qué dos porcentajes cambian y cuánto valen?"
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
            "value": "La "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "tasa de conversión"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (conversion rate) es la parte de un grupo que da un paso. Se dividen las personas que lo dieron entre las que podían darlo."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Cuando hay varios pasos seguidos, se calcula de dos maneras:"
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
                    "value": "Sobre el paso anterior: dice en qué paso se pierde una parte mayor de la gente."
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
                    "value": "Sobre el primer paso: dice cuántos de los que empezaron llegan hasta ahí."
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
            "value": "Por eso, junto a cada tasa hay que decir sobre qué grupo se calculó."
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
                        "value": "Pulsa el botón + (Nueva hoja), a la derecha de las pestañas. En la hoja nueva escribe esta tabla, con datos inventados. «Eligen algo» son las personas que ponen algo en su cesta de la compra."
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
              "columns": [
                "A",
                "B",
                "C"
              ],
              "count": 1,
              "description": "Una hoja con tres columnas desde A1, paso, personas y tasa. Entran 200 personas, eligen algo 40 y compran 10. La última fila se llama en total. La columna tasa está vacía.",
              "frozen": 0,
              "rows": [
                {
                  "cells": [
                    {
                      "ref": "A1",
                      "selected": false,
                      "value": "paso"
                    },
                    {
                      "ref": "B1",
                      "selected": false,
                      "value": "personas"
                    },
                    {
                      "ref": "C1",
                      "selected": false,
                      "value": "tasa"
                    }
                  ],
                  "fija": false,
                  "number": 1
                },
                {
                  "cells": [
                    {
                      "ref": "A2",
                      "selected": false,
                      "value": "entran"
                    },
                    {
                      "ref": "B2",
                      "selected": false,
                      "value": "200"
                    },
                    {
                      "ref": "C2",
                      "selected": false,
                      "value": ""
                    }
                  ],
                  "fija": false,
                  "number": 2
                },
                {
                  "cells": [
                    {
                      "ref": "A3",
                      "selected": false,
                      "value": "eligen algo"
                    },
                    {
                      "ref": "B3",
                      "selected": false,
                      "value": "40"
                    },
                    {
                      "ref": "C3",
                      "selected": true,
                      "value": ""
                    }
                  ],
                  "fija": false,
                  "number": 3
                },
                {
                  "cells": [
                    {
                      "ref": "A4",
                      "selected": false,
                      "value": "compran"
                    },
                    {
                      "ref": "B4",
                      "selected": false,
                      "value": "10"
                    },
                    {
                      "ref": "C4",
                      "selected": false,
                      "value": ""
                    }
                  ],
                  "fija": false,
                  "number": 4
                },
                {
                  "cells": [
                    {
                      "ref": "A5",
                      "selected": false,
                      "value": "en total"
                    },
                    {
                      "ref": "B5",
                      "selected": false,
                      "value": ""
                    },
                    {
                      "ref": "C5",
                      "selected": false,
                      "value": ""
                    }
                  ],
                  "fija": false,
                  "number": 5
                }
              ],
              "selection": "C3",
              "sheet": "Hoja1"
            },
            "tipo": "hoja"
          },
          {
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "En C3 escribe "
                      },
                      {
                        "type": "inlineCode",
                        "value": "=B3/B2"
                      },
                      {
                        "type": "text",
                        "value": ", las personas de este paso entre las del anterior, y pulsa Entrar. Sale 0.2."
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
                        "value": "Vuelve a seleccionar C3 y arrastra el controlador de relleno, el cuadrito de su esquina, hasta C4. La copia es "
                      },
                      {
                        "type": "inlineCode",
                        "value": "=B4/B3"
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
                        "value": "En C5 escribe "
                      },
                      {
                        "type": "inlineCode",
                        "value": "=B4/B2"
                      },
                      {
                        "type": "text",
                        "value": ", las del último paso entre las del primero, y pulsa Entrar."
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
                        "value": "Selecciona C3:C5 y pulsa el botón % de la cinta (pestaña Inicio, Home)."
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
        "id": "analisis-de-datos/excel/metricas-de-negocio/tasa-de-conversion/1",
        "resultado": [
          {
            "datos": {
              "columns": [
                "A",
                "B",
                "C"
              ],
              "count": 3,
              "description": "La columna tasa muestra 20% en eligen algo, 25% en compran y 5% en total. Son 40 de 200 personas, 10 de 40 y 10 de 200.",
              "frozen": 0,
              "rows": [
                {
                  "cells": [
                    {
                      "ref": "A1",
                      "selected": false,
                      "value": "paso"
                    },
                    {
                      "ref": "B1",
                      "selected": false,
                      "value": "personas"
                    },
                    {
                      "ref": "C1",
                      "selected": false,
                      "value": "tasa"
                    }
                  ],
                  "fija": false,
                  "number": 1
                },
                {
                  "cells": [
                    {
                      "ref": "A2",
                      "selected": false,
                      "value": "entran"
                    },
                    {
                      "ref": "B2",
                      "selected": false,
                      "value": "200"
                    },
                    {
                      "ref": "C2",
                      "selected": false,
                      "value": ""
                    }
                  ],
                  "fija": false,
                  "number": 2
                },
                {
                  "cells": [
                    {
                      "ref": "A3",
                      "selected": false,
                      "value": "eligen algo"
                    },
                    {
                      "ref": "B3",
                      "selected": false,
                      "value": "40"
                    },
                    {
                      "ref": "C3",
                      "selected": true,
                      "value": "20%"
                    }
                  ],
                  "fija": false,
                  "number": 3
                },
                {
                  "cells": [
                    {
                      "ref": "A4",
                      "selected": false,
                      "value": "compran"
                    },
                    {
                      "ref": "B4",
                      "selected": false,
                      "value": "10"
                    },
                    {
                      "ref": "C4",
                      "selected": true,
                      "value": "25%"
                    }
                  ],
                  "fija": false,
                  "number": 4
                },
                {
                  "cells": [
                    {
                      "ref": "A5",
                      "selected": false,
                      "value": "en total"
                    },
                    {
                      "ref": "B5",
                      "selected": false,
                      "value": ""
                    },
                    {
                      "ref": "C5",
                      "selected": true,
                      "value": "5%"
                    }
                  ],
                  "fija": false,
                  "number": 5
                }
              ],
              "selection": "C3:C5",
              "sheet": "Hoja1"
            },
            "tipo": "hoja"
          },
          {
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "De cada 100 personas que entran, eligen algo 20."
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
                        "value": "De cada 100 que eligen algo, compran 25."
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
                        "value": "De cada 100 que entran, compran 5."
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
                "value": "Donde más gente se pierde es entre entrar y elegir algo: se van 160 personas de 200. Es un buen sitio para empezar a mejorar."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "De entrar a comprar"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una empresa busca personal. 500 personas leen el anuncio, 200 se apuntan, 20 hacen la entrevista y 15 consiguen el trabajo. Calcula la tasa de cada paso sobre el anterior y la del último sobre el primero. ¿Qué paso deja pasar a una parte menor de la gente? ¿Es también el que pierde a más personas?"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Puedes hacerlo en la misma hoja: deja una fila vacía y empieza en A7. Al acabar, borra la hoja nueva: haz clic con el botón derecho en su pestaña, elige eliminar (Delete) y confirma."
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "tasa-de-conversion",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Dividir entre visitas en lugar de personas, sin decirlo. Esas 200 personas entraron varias veces y sumaron 800 visitas. Las 10 compras son el 5 % de las personas, pero el 1.25 % de las visitas: 10 ÷ 800. Si un mes usas una cuenta y al siguiente la otra, parecerá que las compras se hundieron, y solo cambió el divisor."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/metricas-de-negocio/tasa-de-conversion",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Organizas un partido. Avisas a 20 amigos, contestan 10 y vienen 5. En cada paso se queda la mitad."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "De 20 amigos avisados contestan 10, la mitad. De esos 10 vienen 5, otra vez la mitad.",
          "pasos": [
            {
              "entradas": [],
              "nodos": [
                {
                  "rotulo": "Avisas a 20"
                }
              ]
            },
            {
              "entradas": [
                {
                  "desde": "Avisas a 20",
                  "hasta": "Contestan 10",
                  "rotulo": "50 %"
                }
              ],
              "nodos": [
                {
                  "rotulo": "Contestan 10"
                }
              ]
            },
            {
              "entradas": [
                {
                  "desde": "Contestan 10",
                  "hasta": "Vienen 5",
                  "rotulo": "50 %"
                }
              ],
              "nodos": [
                {
                  "rotulo": "Vienen 5"
                }
              ]
            }
          ],
          "raices": [],
          "relaciones": [
            "Avisas a 20 → Contestan 10: 50 %",
            "Contestan 10 → Vienen 5: 50 %"
          ],
          "tipo": "flujo"
        },
        "tipo": "diagrama"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "De los 20 del principio vinieron 5, el 25 %."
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
            "value": "A medir qué parte de las personas pasa de un paso al siguiente."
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
            "value": "200 personas entran en tu tienda por internet y solo 10 compran. Quieres vender más, pero no sabes por dónde empezar. Primero necesitas ver en qué paso se va la gente."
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
            "value": "Cuando te den una tasa, pregunta primero: ¿de qué grupo?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://learn.microsoft.com/es-es/power-bi/visuals/power-bi-visualization-funnel-charts",
    "requiere": [
      "analisis-de-datos/excel/metricas-de-negocio/porcentaje-y-ratio"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "El de compran sube a 20 ÷ 40 = 50 %. El de en total sube a 20 ÷ 200 = 10 %. El de eligen algo sigue en 20 %."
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
                    "value": "Apuntarse: 200 ÷ 500 = 40 %."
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
                    "value": "Hacer la entrevista: 20 ÷ 200 = 10 %."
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
                    "value": "Conseguir el trabajo: 15 ÷ 20 = 75 %."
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
                    "value": "Del anuncio al trabajo: 15 ÷ 500 = 3 %."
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
            "value": "El paso que deja pasar a una parte menor es la entrevista, con un 10 %. El que pierde a más personas es el primero: se van 300, frente a las 180 que se quedan sin entrevista."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "tasa de conversión",
      "tasas de conversión"
    ],
    "titulo": "Conversión"
  },
  "analisis-de-datos/excel/metricas-de-negocio/volumen-y-ticket-promedio": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En enero hubo 2 pedidos completados, que suman 500. En febrero hubo 4, que suman 700. ¿Qué mes tiene el ticket promedio más alto? Entonces, ¿por qué se vendió más en febrero?"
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
                "value": "ticket promedio"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (average order value) es la suma de los importes dividida entre el número de pedidos. «Ticket» es el recibo de una compra."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Las dos partes de la división tienen que salir de las mismas filas. Si sumas solo los pedidos completados, cuenta solo los completados."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "El número de pedidos también se llama volumen de pedidos."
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
                        "value": "En la hoja de ventas (Sales), mira el estado (status) y el importe (amount). Los completados dicen completed:"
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
              "descripcion": "Los ocho pedidos con su número (order_id), su estado y su importe. Están resaltados los seis completados, con importes 200, 300, 300, 100, 200 y 100.",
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
                        "valor": "101"
                      },
                      {
                        "resaltada": true,
                        "valor": "completed"
                      },
                      {
                        "resaltada": true,
                        "valor": "200"
                      }
                    ],
                    [
                      {
                        "resaltada": true,
                        "valor": "102"
                      },
                      {
                        "resaltada": true,
                        "valor": "completed"
                      },
                      {
                        "resaltada": true,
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
                        "valor": "cancelled"
                      },
                      {
                        "resaltada": false,
                        "valor": "600"
                      }
                    ],
                    [
                      {
                        "resaltada": true,
                        "valor": "104"
                      },
                      {
                        "resaltada": true,
                        "valor": "completed"
                      },
                      {
                        "resaltada": true,
                        "valor": "300"
                      }
                    ],
                    [
                      {
                        "resaltada": true,
                        "valor": "105"
                      },
                      {
                        "resaltada": true,
                        "valor": "completed"
                      },
                      {
                        "resaltada": true,
                        "valor": "100"
                      }
                    ],
                    [
                      {
                        "resaltada": true,
                        "valor": "106"
                      },
                      {
                        "resaltada": true,
                        "valor": "completed"
                      },
                      {
                        "resaltada": true,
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
                        "valor": "pending"
                      },
                      {
                        "resaltada": false,
                        "valor": "300"
                      }
                    ],
                    [
                      {
                        "resaltada": true,
                        "valor": "108"
                      },
                      {
                        "resaltada": true,
                        "valor": "completed"
                      },
                      {
                        "resaltada": true,
                        "valor": "100"
                      }
                    ]
                  ],
                  "nombre": "Sales"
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
                        "value": "En A2181 de Scratch, la hoja de pruebas, escribe la fórmula y pulsa Entrar. Antes de la barra (/), SUMIFS (SUMAR.SI.CONJUNTO) suma los importes completados. Después, COUNTIFS (CONTAR.SI.CONJUNTO) cuenta esos mismos pedidos."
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
              "code": "=SUMIFS(tSales[amount],tSales[status],\"completed\")/COUNTIFS(tSales[status],\"completed\")",
              "exampleId": "analisis-de-datos/excel/metricas-de-negocio/volumen-y-ticket-promedio/1",
              "exampleTitle": "Ticket promedio de los pedidos completados",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/metricas-de-negocio/volumen-y-ticket-promedio/1",
        "resultado": [
          {
            "datos": {
              "code": "200",
              "language": "text",
              "probar": false
            },
            "tipo": "codigo"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Vuelve a seleccionar A2181 para ver su fórmula en la barra:"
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
              "descripcion": "Excel en la hoja Scratch. A2181, seleccionada, muestra 200. La barra de fórmulas contiene la suma de los importes completados dividida entre el número de pedidos completados.",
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
                        "ref": "A2181",
                        "selected": true,
                        "tabla": null,
                        "value": "200"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2181",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2181
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A2182",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2182",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2182
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A2183",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2183",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 2183
                  }
                ],
                "selection": "A2181",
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
                  "valor": "A2181"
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
                  "valor": "=SUMIFS(tSales[amount],tSales[status],\"completed\")/COUNTIFS(tSales[status],\"completed\")"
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
                "value": "Los seis pedidos completados suman 1200, y 1200 ÷ 6 = 200. Es una media: hay pedidos de 100, de 200 y de 300."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Con los ocho pedidos de la hoja saldría 262.5. Por eso hay que decir cuáles entran."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Ticket promedio de los pedidos completados"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una cafetería hace 30 tickets el lunes y cobra 150. El martes hace 20 tickets y cobra 200. Calcula el ticket promedio de cada día y el de los dos días juntos. ¿El de los dos días es la mitad del camino entre los otros dos?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "ticket-promedio",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Sumar unos pedidos y contar otros. Esta fórmula suma los completados, pero cuenta los ocho:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "inlineCode",
            "value": "=SUMIFS(tSales[amount],tSales[status],\"completed\")/COUNT(tSales[order_id])"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Da 150, porque reparte los 1200 entre dos pedidos de más, que no aportaron nada a la suma."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/metricas-de-negocio/volumen-y-ticket-promedio",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En un puesto de fruta, tres personas pagan 10, 20 y 60. En total son 90. Si las tres hubieran pagado lo mismo, serían 30 cada una."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Rosa pagó 10, Iván 20 y Noa 60, en total 90. Repartido a partes iguales, son 30 por persona y el total sigue siendo 90.",
          "operacion": "repartir 90 entre 3",
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "persona",
                  "resaltada": false
                },
                {
                  "nombre": "importe",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "Rosa"
                  },
                  {
                    "resaltada": false,
                    "valor": "10"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Iván"
                  },
                  {
                    "resaltada": false,
                    "valor": "20"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Noa"
                  },
                  {
                    "resaltada": false,
                    "valor": "60"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "total"
                  },
                  {
                    "resaltada": false,
                    "valor": "90"
                  }
                ]
              ],
              "nombre": "lo que pagó cada una"
            },
            {
              "columnas": [
                {
                  "nombre": "persona",
                  "resaltada": false
                },
                {
                  "nombre": "importe",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "Rosa"
                  },
                  {
                    "resaltada": false,
                    "valor": "30"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Iván"
                  },
                  {
                    "resaltada": false,
                    "valor": "30"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Noa"
                  },
                  {
                    "resaltada": false,
                    "valor": "30"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "total"
                  },
                  {
                    "resaltada": false,
                    "valor": "90"
                  }
                ]
              ],
              "nombre": "a partes iguales"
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
            "value": "En Sales cada pedido ocupa una fila. En otras hojas ocupa varias, una por producto. Ahí, contar filas da más pedidos de los que hubo: cuenta los números de pedido sin repetirlos."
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
            "value": "A calcular cuánto vale, de media, cada pedido."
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
            "value": "En febrero vendiste más que en enero. Puede ser porque hubo más pedidos o porque cada pedido fue más grande. El total de ventas no te dice cuál de las dos cosas pasó."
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
            "value": "Cuando suban las ventas, mira dos números: cuántos pedidos hubo y cuánto vale cada uno."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://learn.microsoft.com/en-us/clarity/brand-agents/dashboard/agent-performance-metrics",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Enero: 500 ÷ 2 = 250. En febrero es 700 ÷ 4 = 175. En febrero se vendió más porque hubo el doble de pedidos, aunque cada uno fue más pequeño."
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
            "value": "El lunes es 150 ÷ 30 = 5 y el martes, 200 ÷ 20 = 10. Los dos días juntos son 350 ÷ 50 = 7."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "No es la mitad del camino, que sería 7.5. Se queda más cerca del lunes, porque ese día hubo más tickets."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "ticket promedio"
    ],
    "titulo": "Ticket promedio"
  }
};

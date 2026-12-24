// Generado por npm run content:generate. Edita las fuentes Markdown.
import type {Note} from '../../../../authoring/contracts.ts';
export const notes: Record<string, Note> = {
  "analisis-de-datos/excel/busquedas-clasicas/busqueda-bidimensional": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Si buscas product_name en lugar de price y dejas P2, ¿qué parte cambia?"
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
                "value": "búsqueda bidimensional"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " elige dos posiciones. Un MATCH encuentra el código en la lista vertical y otro MATCH localiza el título en la fila superior. INDEX devuelve el dato del cruce en el rango que contiene los productos."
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
              "descripcion": "De A a D se leen código, nombre, categoría y precio. El título price queda resaltado. Electronics indica la categoría electrónica del monitor.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "columna",
                      "resaltada": false
                    },
                    {
                      "nombre": "título",
                      "resaltada": false
                    },
                    {
                      "nombre": "significado",
                      "resaltada": false
                    }
                  ],
                  "filas": [
                    [
                      {
                        "resaltada": false,
                        "valor": "A"
                      },
                      {
                        "resaltada": false,
                        "valor": "product_id"
                      },
                      {
                        "resaltada": false,
                        "valor": "código"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "B"
                      },
                      {
                        "resaltada": false,
                        "valor": "product_name"
                      },
                      {
                        "resaltada": false,
                        "valor": "nombre"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "C"
                      },
                      {
                        "resaltada": false,
                        "valor": "category"
                      },
                      {
                        "resaltada": false,
                        "valor": "categoría"
                      }
                    ],
                    [
                      {
                        "resaltada": true,
                        "valor": "D"
                      },
                      {
                        "resaltada": true,
                        "valor": "price"
                      },
                      {
                        "resaltada": true,
                        "valor": "precio"
                      }
                    ]
                  ],
                  "nombre": "encabezados de Products"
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
                        "value": "En Products, los datos están en A2:D4. Los encabezados de A1:D1 son product_id (código), product_name (nombre), category (categoría) y price (precio)."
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
                        "value": "En A941 de Scratch escribe INDEX. Usa MATCH con P2 en la columna de códigos y otro MATCH con price en la fila de títulos. El 0 final de cada búsqueda exige igualdad. Pulsa Entrar y selecciona A941."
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
              "code": "=INDEX(Products!A2:D4,MATCH(\"P2\",Products!A2:A4,0),MATCH(\"price\",Products!A1:D1,0))",
              "exampleId": "analisis-de-datos/excel/busquedas-clasicas/busqueda-bidimensional/1",
              "exampleTitle": "Consultar el precio de un monitor",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/busquedas-clasicas/busqueda-bidimensional/1",
        "resultado": [
          {
            "datos": {
              "code": "300",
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
              "descripcion": "En Scratch, tras pulsar Entrar, A941 muestra 300. Con A941 seleccionada, la barra de fórmulas muestra =INDEX(Products!A2:D4,MATCH(\"P2\",Products!A2:A4,0),MATCH(\"price\",Products!A1:D1,0)).",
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
                        "ref": "A941",
                        "selected": true,
                        "tabla": null,
                        "value": "300"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B941",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 941
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A942",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B942",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 942
                  }
                ],
                "selection": "A941",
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
                  "valor": "A941"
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
                  "valor": "=INDEX(Products!A2:D4,MATCH(\"P2\",Products!A2:A4,0),MATCH(\"price\",Products!A1:D1,0))"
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
                "value": "La primera búsqueda devuelve 2 y la segunda 4. La segunda fila de datos es la 3 de la hoja. La cuarta columna es D. D3 contiene el precio 300."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Consultar el precio de un monitor"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Usa el código P3 y el encabezado price. ¿Qué posiciones determinan el resultado?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "buscar-fila-y-columna",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Si cuentas columnas desde B1 en vez de A1, price queda en el lugar 3. INDEX devolvería la categoría Electronics, electrónica, de la tercera columna. Haz coincidir el primer encabezado con la primera columna del rango de datos. Si alguna vez mueves los códigos fuera de A, cambia el rango del primer MATCH para que siga a los códigos."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/busquedas-clasicas/busqueda-bidimensional",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Como al buscar un asiento, localiza primero la fila y después el lugar dentro de ella."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "El monitor P2 está en la segunda fila de datos. El precio de esa fila es 300. Se muestran solo las columnas de código, nombre y precio.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "código",
                  "resaltada": false
                },
                {
                  "nombre": "nombre",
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
                    "valor": "P1"
                  },
                  {
                    "resaltada": false,
                    "valor": "Mouse"
                  },
                  {
                    "resaltada": false,
                    "valor": "100"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "P2"
                  },
                  {
                    "resaltada": true,
                    "valor": "Monitor"
                  },
                  {
                    "resaltada": true,
                    "valor": "300"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "P3"
                  },
                  {
                    "resaltada": false,
                    "valor": "Cable"
                  },
                  {
                    "resaltada": false,
                    "valor": "50"
                  }
                ]
              ],
              "nombre": "catálogo de Products"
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
            "value": "A elegir una celda por el título de su columna y el código de su fila."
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
            "value": "Los códigos del catálogo permanecen en la columna A. Cada mes puede cambiar el orden de las demás columnas. Necesitas consultar el precio de P2 sin recordar en qué columna se guardó."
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
            "value": "Los títulos orientan la búsqueda. El cruce se cuenta desde donde empiezan los datos."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/index-function",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "La columna pasa de la posición 4 a la 2. La fila sigue siendo la segunda y se lee Monitor."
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
            "value": "=INDEX(Products!A2:D4,MATCH(\"P3\",Products!A2:A4,0),MATCH(\"price\",Products!A1:D1,0))"
          },
          {
            "type": "text",
            "value": " devuelve 50. El código es el tercero y el precio ocupa la cuarta columna."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "búsqueda bidimensional",
      "doble búsqueda"
    ],
    "titulo": "Búsqueda bidimensional"
  },
  "analisis-de-datos/excel/busquedas-clasicas/coincidencia-aproximada": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Qué cambia si la venta llega justo a 500?"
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
            "value": "En una coincidencia aproximada con VLOOKUP (BUSCARV) y TRUE, la primera columna se ordena de menor a mayor. Si no hay igualdad, se toma el mayor límite que no supera el valor buscado. Cada límite marca el comienzo de un tramo."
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
                        "value": "En A901 de Scratch escribe la fórmula. Entre llaves hay una tabla. La coma separa el límite y su porcentaje decimal. El punto y coma pasa a otra fila. El valor 0.05 equivale a 5 de cada 100."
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
                        "value": "Busca 300, toma la columna 2 y usa TRUE. Pulsa Entrar y selecciona A901."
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
              "code": "=VLOOKUP(300,{0,0;100,0.05;500,0.1},2,TRUE)",
              "exampleId": "analisis-de-datos/excel/busquedas-clasicas/coincidencia-aproximada/1",
              "exampleTitle": "Asignar una comisión por tramo",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/busquedas-clasicas/coincidencia-aproximada/1",
        "resultado": [
          {
            "datos": {
              "code": "0.05",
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
              "descripcion": "En Scratch, tras pulsar Entrar, A901 muestra 0.05. Con A901 seleccionada, la barra de fórmulas muestra =VLOOKUP(300,{0,0;100,0.05;500,0.1},2,TRUE).",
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
                        "ref": "A901",
                        "selected": true,
                        "tabla": null,
                        "value": "0.05"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B901",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 901
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A902",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B902",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 902
                  }
                ],
                "selection": "A901",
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
                  "valor": "A901"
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
                  "valor": "=VLOOKUP(300,{0,0;100,0.05;500,0.1},2,TRUE)"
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
                "value": "Se alcanzan 0 y 100, pero todavía no 500. La segunda fila aporta 0.05, el 5 %. Multiplicar 300 por 0.05 daría una comisión de 15 pesos."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Asignar una comisión por tramo"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Qué comisión se asigna a una venta de 95 y cuánto se paga?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "busqueda-por-tramo",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Si usas FALSE para 300 aparece "
          },
          {
            "type": "inlineCode",
            "value": "#N/A"
          },
          {
            "type": "text",
            "value": " porque falta una fila con esa cifra exacta. Usa TRUE y comprueba que los límites estén ordenados."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/busquedas-clasicas/coincidencia-aproximada",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Imagina una escalera de precios. Avanza mientras la venta alcance el siguiente escalón y detente en el último que alcanzaste."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "La fila resaltada empieza en 100 y termina justo antes de 500. Una venta de 300 cae en esa fila y recibe el 5 %.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "desde",
                  "resaltada": false
                },
                {
                  "nombre": "hasta antes de",
                  "resaltada": false
                },
                {
                  "nombre": "porcentaje",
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
                    "valor": "100"
                  },
                  {
                    "resaltada": false,
                    "valor": "0 %"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "100"
                  },
                  {
                    "resaltada": true,
                    "valor": "500"
                  },
                  {
                    "resaltada": true,
                    "valor": "5 %"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "500"
                  },
                  {
                    "resaltada": false,
                    "valor": "sin límite"
                  },
                  {
                    "resaltada": false,
                    "valor": "10 %"
                  }
                ]
              ],
              "nombre": "comisiones"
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
            "value": "Si tu Excel usa la coma para decimales, utiliza celdas en lugar de las llaves. En una hoja vacía puedes poner 0, 100 y 500 en A1:A3 y 0 %, 5 % y 10 % en B1:B3. En D1 aplica "
          },
          {
            "type": "inlineCode",
            "value": "=VLOOKUP(300,A1:B3,2,TRUE)"
          },
          {
            "type": "text",
            "value": ". Con nombres en español y punto y coma entre argumentos, usa "
          },
          {
            "type": "inlineCode",
            "value": "=BUSCARV(300;A1:B3;2;VERDADERO)"
          },
          {
            "type": "text",
            "value": ". El formato de porcentaje mostrará el 5 %."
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
            "value": "A elegir una tarifa por el mínimo que alcanza una venta."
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
            "value": "La comisión es la parte de cada venta que recibe quien la hizo. Por debajo de 100 pesos no se paga comisión. Desde 100 se paga un 5 % y desde 500 un 10 %. ¿Qué porcentaje le toca a una venta de 300?"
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
            "value": "Busca el escalón que ya alcanzaste, aunque el de arriba esté más cerca."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/vlookup-function",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "El resultado pasa a 0.1, el 10 %. La igualdad con el límite ya permite entrar al tramo superior."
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
            "value": "=VLOOKUP(95,{0,0;100,0.05;500,0.1},2,TRUE)"
          },
          {
            "type": "text",
            "value": " da 0. Falta llegar a 100, así que la comisión es cero pesos."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "coincidencia aproximada",
      "tramos de comisión"
    ],
    "titulo": "Coincidencia aproximada"
  },
  "analisis-de-datos/excel/busquedas-clasicas/definicion": {
    "anticipa": [
      "funcion-vlookup"
    ],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Si buscas P3 sin tocar los demás argumentos, ¿qué valor esperas?"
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
            "value": "Una tabla organiza datos en filas y columnas. Una "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "clave de búsqueda"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " es el dato que permite localizar otro en una tabla. Pedir una coincidencia exacta exige que se encuentre la clave buscada. VLOOKUP (BUSCARV) busca en la primera columna de un rango y devuelve el valor de otra posición de la misma fila."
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
              "descripcion": "Los códigos de producto (product_id) y los nombres (product_name) permiten reconocer Mouse, ratón, Monitor, pantalla, y Cable. P2 corresponde al monitor resaltado.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "product_id",
                      "resaltada": false
                    },
                    {
                      "nombre": "product_name",
                      "resaltada": false
                    }
                  ],
                  "filas": [
                    [
                      {
                        "resaltada": false,
                        "valor": "P1"
                      },
                      {
                        "resaltada": false,
                        "valor": "Mouse"
                      }
                    ],
                    [
                      {
                        "resaltada": true,
                        "valor": "P2"
                      },
                      {
                        "resaltada": true,
                        "valor": "Monitor"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "P3"
                      },
                      {
                        "resaltada": false,
                        "valor": "Cable"
                      }
                    ]
                  ],
                  "nombre": "Products"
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
                        "value": "En Products, la hoja de productos, mira el rango A2:D4. Los dos puntos indican el rectángulo que va de A2, arriba a la izquierda, a D4, abajo a la derecha. A contiene códigos, B nombres, C categorías y D precios."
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
                        "value": "En la hoja de práctica Scratch, escribe en A871 la función con cuatro argumentos. El código P2 va entre comillas. Después van el rango, el 4 para la cuarta columna y FALSE para exigir coincidencia exacta. Pulsa Entrar y selecciona A871."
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
              "code": "=VLOOKUP(\"P2\",Products!A2:D4,4,FALSE)",
              "exampleId": "analisis-de-datos/excel/busquedas-clasicas/definicion/1",
              "exampleTitle": "Buscar un precio a partir de un código",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/busquedas-clasicas/definicion/1",
        "resultado": [
          {
            "datos": {
              "code": "300",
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
              "descripcion": "En Scratch, tras pulsar Entrar, A871 muestra 300. Con A871 seleccionada, la barra de fórmulas muestra =VLOOKUP(\"P2\",Products!A2:D4,4,FALSE).",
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
                        "ref": "A871",
                        "selected": true,
                        "tabla": null,
                        "value": "300"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B871",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 871
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A872",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B872",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 872
                  }
                ],
                "selection": "A871",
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
                  "valor": "A871"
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
                  "valor": "=VLOOKUP(\"P2\",Products!A2:D4,4,FALSE)"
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
                "value": "P2 está en la segunda fila del rango. Al leer la cuarta columna de esa fila obtienes 300. Se devuelve el precio y el código de la tabla se mantiene."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Buscar un precio a partir de un código"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Para el producto P1, ¿cómo obtendrías el nombre que figura en la segunda columna? ¿Qué significa?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "busqueda-en-tabla",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Si pides la columna 5 dentro de A2:D4 aparece "
          },
          {
            "type": "inlineCode",
            "value": "#REF!"
          },
          {
            "type": "text",
            "value": ", un error de referencia. Solo hay cuatro columnas en ese rango. Cuenta la columna del código como primera."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/busquedas-clasicas/definicion",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Piensa en un menú numerado. Primero localizas el número del plato y después lees el precio en esa misma línea."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "La fila resaltada enlaza P2, el monitor y su precio de 300. Los precios del ratón y del cable corresponden a otros códigos.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "código",
                  "resaltada": false
                },
                {
                  "nombre": "nombre",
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
                    "valor": "P1"
                  },
                  {
                    "resaltada": false,
                    "valor": "ratón"
                  },
                  {
                    "resaltada": false,
                    "valor": "100"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "P2"
                  },
                  {
                    "resaltada": true,
                    "valor": "monitor"
                  },
                  {
                    "resaltada": true,
                    "valor": "300"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "P3"
                  },
                  {
                    "resaltada": false,
                    "valor": "cable"
                  },
                  {
                    "resaltada": false,
                    "valor": "50"
                  }
                ]
              ],
              "nombre": "productos"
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
            "value": "La práctica web usa A1 de Scratch. Las celdas de los pasos están pensadas para conservar todos los ejemplos en tu libro."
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
            "value": "A buscar un dato en una lista usando un código que lo identifica."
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
            "value": "En la orden solo aparece P2. Para cobrar necesitas recuperar el precio sin volver a escribirlo en cada pedido."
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
            "value": "Localiza una fila por un dato que reconozcas y decide qué dato de esa fila quieres recuperar."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/vlookup-function",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Sale 50. Se cambia de fila y se sigue leyendo la columna del precio."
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
            "value": "=VLOOKUP(\"P1\",Products!A2:D4,2,FALSE)"
          },
          {
            "type": "text",
            "value": " devuelve Mouse, ratón. La clave elige la primera fila y el 2 indica el nombre."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "búsqueda en tabla",
      "clave de búsqueda",
      "coincidencia exacta"
    ],
    "titulo": "Búsquedas clásicas"
  },
  "analisis-de-datos/excel/busquedas-clasicas/hlookup": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Si cambias el número de fila a 1 y mantienes Feb, ¿qué obtienes?"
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
            "value": "HLOOKUP (BUSCARH) busca en la primera fila de un rango. El tercer argumento indica qué fila devolver contando desde arriba. El cuarto argumento FALSE exige coincidencia exacta."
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
                        "value": "En A891 de Scratch escribe la fórmula. Los signos "
                      },
                      {
                        "type": "inlineCode",
                        "value": "{"
                      },
                      {
                        "type": "text",
                        "value": " y "
                      },
                      {
                        "type": "inlineCode",
                        "value": "}"
                      },
                      {
                        "type": "text",
                        "value": " se llaman llaves y encierran una pequeña tabla. En la práctica la coma separa columnas y el punto y coma inicia la segunda fila. Jan y Feb llevan comillas porque son texto."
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
                        "value": "Busca Feb en la primera fila, usa 2 para bajar a la fila de metas y termina con FALSE. Pulsa Entrar y selecciona A891."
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
              "code": "=HLOOKUP(\"Feb\",{\"Jan\",\"Feb\";600,650},2,FALSE)",
              "exampleId": "analisis-de-datos/excel/busquedas-clasicas/hlookup/1",
              "exampleTitle": "Recuperar una meta mensual",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/busquedas-clasicas/hlookup/1",
        "resultado": [
          {
            "datos": {
              "code": "650",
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
              "descripcion": "En Scratch, tras pulsar Entrar, A891 muestra 650. Con A891 seleccionada, la barra de fórmulas muestra =HLOOKUP(\"Feb\",{\"Jan\",\"Feb\";600,650},2,FALSE).",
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
                        "ref": "A891",
                        "selected": true,
                        "tabla": null,
                        "value": "650"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B891",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 891
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A892",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B892",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 892
                  }
                ],
                "selection": "A891",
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
                  "valor": "A891"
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
                  "valor": "=HLOOKUP(\"Feb\",{\"Jan\",\"Feb\";600,650},2,FALSE)"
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
                "value": "Feb está en la segunda columna. En la fila 2 de esa misma columna hay 650. Las llaves permiten llevar todos los datos en una sola fórmula."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Recuperar una meta mensual"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Usa la misma tabla para recuperar la meta de enero. ¿Qué debes cambiar y qué resultado da?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "funcion-hlookup",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Con un 3 como posición aparece "
          },
          {
            "type": "inlineCode",
            "value": "#REF!"
          },
          {
            "type": "text",
            "value": ", referencia inválida, porque la tabla tiene dos filas. Usa 2 para leer las metas."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/busquedas-clasicas/hlookup",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Recorre los meses como los títulos de las columnas de un calendario. Cuando encuentres el correcto, baja hasta la fila que contiene la meta."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Jan significa enero y Feb significa febrero. La segunda fila, resaltada, contiene las metas de 600 y 650. Debajo de Feb se lee 650.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "fila",
                  "resaltada": false
                },
                {
                  "nombre": "enero",
                  "resaltada": false
                },
                {
                  "nombre": "febrero",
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
                    "valor": "Jan"
                  },
                  {
                    "resaltada": false,
                    "valor": "Feb"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "2"
                  },
                  {
                    "resaltada": true,
                    "valor": "600"
                  },
                  {
                    "resaltada": true,
                    "valor": "650"
                  }
                ]
              ],
              "nombre": "metas"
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
            "value": "Si tu Excel usa la coma para decimales, evita cambiar signos dentro de las llaves. Puedes escribir Jan y Feb en A1 y B1 de una hoja vacía y 600 y 650 en A2 y B2. En D1, "
          },
          {
            "type": "inlineCode",
            "value": "=HLOOKUP(\"Feb\",A1:B2,2,FALSE)"
          },
          {
            "type": "text",
            "value": " consulta el mismo contenido. Si usas nombres en español y punto y coma entre argumentos, escribe "
          },
          {
            "type": "inlineCode",
            "value": "=BUSCARH(\"Feb\";A1:B2;2;FALSO)"
          },
          {
            "type": "text",
            "value": "."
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
            "value": "A buscar en la primera fila de una tabla y leer un dato que queda debajo."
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
            "value": "Los meses están escritos de izquierda a derecha y las metas aparecen debajo. Quieres consultar febrero usando su nombre abreviado."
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
            "value": "Cuando las claves se distribuyen a lo ancho, decide cuántas filas hacia abajo necesitas leer contando también la de las claves."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/hlookup-function",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Feb. La posición 1 se refiere a la propia fila donde buscas."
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
            "value": "=HLOOKUP(\"Jan\",{\"Jan\",\"Feb\";600,650},2,FALSE)"
          },
          {
            "type": "text",
            "value": " devuelve 600. Cambia solo el texto buscado y conserva la segunda fila."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "HLOOKUP",
      "BUSCARH",
      "búsqueda horizontal"
    ],
    "titulo": "HLOOKUP"
  },
  "analisis-de-datos/excel/busquedas-clasicas/index": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Si amplías el rango a B1:B4 y mantienes el 2, ¿qué devuelve la fórmula?"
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
            "value": "INDEX (INDICE) recibe un rango y una posición de fila contada desde 1. Si el rango tiene varias columnas puedes indicar además la posición de columna. Devuelve el valor que ocupa esas posiciones."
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
                        "value": "En Products revisa los nombres de B2 a B4. La lista empieza por Mouse, ratón."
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
                        "value": "En A921 de Scratch escribe el rango de nombres y un 2 como segundo argumento. Pulsa Entrar y vuelve a seleccionar A921."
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
              "code": "=INDEX(Products!B2:B4,2)",
              "exampleId": "analisis-de-datos/excel/busquedas-clasicas/index/1",
              "exampleTitle": "Obtener el segundo nombre del catálogo",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/busquedas-clasicas/index/1",
        "resultado": [
          {
            "datos": {
              "code": "Monitor",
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
              "descripcion": "En Scratch, tras pulsar Entrar, A921 muestra Monitor. Con A921 seleccionada, la barra de fórmulas muestra =INDEX(Products!B2:B4,2).",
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
                        "ref": "A921",
                        "selected": true,
                        "tabla": null,
                        "value": "Monitor"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B921",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 921
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A922",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B922",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 922
                  }
                ],
                "selection": "A921",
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
                  "valor": "A921"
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
                  "valor": "=INDEX(Products!B2:B4,2)"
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
                "value": "La segunda celda de B2:B4 es B3. Su contenido es Monitor. La palabra que ves es el valor encontrado."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Obtener el segundo nombre del catálogo"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Lee el último código de A2:A4 y el nombre que corresponde a esa misma posición en B2:B4."
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "funcion-index",
    "error": [
      {
        "datos": [
          {
            "type": "inlineCode",
            "value": "=INDEX(Products!B2:B4,4)"
          },
          {
            "type": "text",
            "value": " produce "
          },
          {
            "type": "inlineCode",
            "value": "#REF!"
          },
          {
            "type": "text",
            "value": ", referencia inválida. El rango solo contiene tres lugares. Para leer el último usa 3."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/busquedas-clasicas/index",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Imagina tres cajones numerados. Eliges el número y lees lo que hay dentro."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "En Products, product_id indica el código y product_name el nombre. Primero figura Mouse, ratón. La segunda fila resaltada dice Monitor, pantalla. La última dice Cable.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "product_id",
                  "resaltada": false
                },
                {
                  "nombre": "product_name",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "P1"
                  },
                  {
                    "resaltada": false,
                    "valor": "Mouse"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "P2"
                  },
                  {
                    "resaltada": true,
                    "valor": "Monitor"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "P3"
                  },
                  {
                    "resaltada": false,
                    "valor": "Cable"
                  }
                ]
              ],
              "nombre": "Products"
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
            "value": "A recuperar el contenido de una celda cuando conoces su lugar en una lista."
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
            "value": "Te piden imprimir el segundo producto y no recuerdas su nombre. Solo tienes el orden en que aparecen en el catálogo."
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
            "value": "Cuenta dentro del rango que escribiste, aunque el número de fila de la hoja sea distinto."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/index-function",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Mouse. El título de B1 pasa a ocupar el primer lugar y el primer producto queda en segundo lugar."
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
            "value": "=INDEX(Products!A2:A4,3)"
          },
          {
            "type": "text",
            "value": " devuelve P3 y "
          },
          {
            "type": "inlineCode",
            "value": "=INDEX(Products!B2:B4,3)"
          },
          {
            "type": "text",
            "value": " devuelve Cable. Los dos rangos empiezan en la misma fila."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "INDEX",
      "INDICE"
    ],
    "titulo": "INDEX"
  },
  "analisis-de-datos/excel/busquedas-clasicas/index-y-match": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Si el catálogo se ordenara de otra forma, ¿qué habría que mover para seguir obteniendo P2?"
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
            "value": "MATCH busca una posición en la lista de nombres. INDEX usa esa posición en la lista de códigos. Para que funcione, los dos rangos deben representar las mismas filas en el mismo orden."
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
                        "value": "En Products comprueba que los nombres estén en B2:B4 y los códigos en A2:A4."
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
                        "value": "En A931 de Scratch escribe INDEX con los códigos. Como segundo argumento inserta MATCH con el nombre Monitor, la columna de nombres y 0 para buscar la coincidencia exacta. Pulsa Entrar y selecciona A931."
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
              "code": "=INDEX(Products!A2:A4,MATCH(\"Monitor\",Products!B2:B4,0))",
              "exampleId": "analisis-de-datos/excel/busquedas-clasicas/index-y-match/1",
              "exampleTitle": "Recuperar el código de un producto",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/busquedas-clasicas/index-y-match/1",
        "resultado": [
          {
            "datos": {
              "code": "P2",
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
              "descripcion": "En Scratch, tras pulsar Entrar, A931 muestra P2. Con A931 seleccionada, la barra de fórmulas muestra =INDEX(Products!A2:A4,MATCH(\"Monitor\",Products!B2:B4,0)).",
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
                        "ref": "A931",
                        "selected": true,
                        "tabla": null,
                        "value": "P2"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B931",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 931
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A932",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B932",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 932
                  }
                ],
                "selection": "A931",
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
                  "valor": "A931"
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
                  "valor": "=INDEX(Products!A2:A4,MATCH(\"Monitor\",Products!B2:B4,0))"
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
                "value": "MATCH devuelve 2. INDEX toma entonces el segundo código de A2:A4, que es P2. La columna de códigos puede estar a la izquierda de los nombres."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Recuperar el código de un producto"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Busca el código de Cable. ¿Qué posición se transfiere y qué código se obtiene?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "buscar-por-posicion",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Si usas A1:A4 para los códigos y B2:B4 para los nombres obtendrás P1. La segunda posición ahora es A2 porque incluías el título en una sola lista. Empieza ambos rangos en la fila 2."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/busquedas-clasicas/index-y-match",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Imagina dos listas que mantienen el mismo orden. Si el monitor es el segundo nombre, busca el segundo elemento de la lista de códigos."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "En Products la columna product_id guarda códigos y product_name guarda nombres. La segunda fila resaltada enlaza Monitor, pantalla, con P2. También se ven Mouse, ratón, y Cable.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "product_id",
                  "resaltada": false
                },
                {
                  "nombre": "product_name",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "P1"
                  },
                  {
                    "resaltada": false,
                    "valor": "Mouse"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "P2"
                  },
                  {
                    "resaltada": true,
                    "valor": "Monitor"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "P3"
                  },
                  {
                    "resaltada": false,
                    "valor": "Cable"
                  }
                ]
              ],
              "nombre": "Products"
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
            "value": "A localizar un producto por su nombre y leer el código que está a su izquierda."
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
            "value": "Quieres pedir un monitor. Conoces el nombre, pero el formulario exige el código. La tabla pone el nombre después del código."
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
            "value": "Alinea las listas antes de pasar la posición de una a otra."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/index-function",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "El nombre y su código deben cambiar juntos de fila. Así MATCH encontrará la nueva posición e INDEX leerá el código que lo acompaña."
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
            "value": "=INDEX(Products!A2:A4,MATCH(\"Cable\",Products!B2:B4,0))"
          },
          {
            "type": "text",
            "value": " devuelve P3. Cable ocupa el tercer lugar y el tercer código es P3."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "INDEX y MATCH",
      "búsqueda a la izquierda"
    ],
    "titulo": "INDEX y MATCH"
  },
  "analisis-de-datos/excel/busquedas-clasicas/match": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Qué cambiaría si empezaras a contar en A1, donde figura el encabezado?"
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
            "value": "MATCH (COINCIDIR) devuelve la posición relativa dentro de una fila o columna. El primer argumento indica qué buscar, el segundo dónde y el tercero, con 0, exige coincidencia exacta. Se cuenta desde 1."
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
                        "value": "En Products, la hoja de productos, comprueba que los códigos empiezan en A2."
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
                        "value": "En A911 de Scratch escribe P3 entre comillas, indica el rango A2:A4 de Products y coloca un 0 al final. Pulsa Entrar y vuelve a A911."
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
              "code": "=MATCH(\"P3\",Products!A2:A4,0)",
              "exampleId": "analisis-de-datos/excel/busquedas-clasicas/match/1",
              "exampleTitle": "Localizar el lugar de P3",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/busquedas-clasicas/match/1",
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
            "datos": {
              "app": {
                "acento": "#107c41",
                "columnas": "minmax(4.5rem, max-content) minmax(0, 1fr)",
                "id": "excel",
                "nombre": "Excel",
                "plantilla": "\"titulo titulo\" \"cinta cinta\" \"nombre formula\" \"cuadricula cuadricula\" \"pestanas pestanas\" \"estado estado\""
              },
              "descripcion": "En Scratch, tras pulsar Entrar, A911 muestra 3. Con A911 seleccionada, la barra de fórmulas muestra =MATCH(\"P3\",Products!A2:A4,0).",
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
                        "ref": "A911",
                        "selected": true,
                        "tabla": null,
                        "value": "3"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B911",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 911
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A912",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B912",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 912
                  }
                ],
                "selection": "A911",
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
                  "valor": "A911"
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
                  "valor": "=MATCH(\"P3\",Products!A2:A4,0)"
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
                "value": "P3 se encuentra en la fila 4 de la hoja. Como la lista empieza en la fila 2, ese código ocupa la posición 3."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Localizar el lugar de P3"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Busca P2 dentro de A3:A4. ¿Sigue siendo el segundo elemento?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "funcion-match",
    "error": [
      {
        "datos": [
          {
            "type": "inlineCode",
            "value": "=MATCH(\"X\",Products!A2:A4,0)"
          },
          {
            "type": "text",
            "value": " da "
          },
          {
            "type": "inlineCode",
            "value": "#N/A"
          },
          {
            "type": "text",
            "value": ", dato no disponible. Antes de ajustar el rango comprueba que el código exista."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/busquedas-clasicas/match",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Numera a partir del primer producto, como al contar personas en una fila. El cartel de la entrada queda fuera."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "La primera celda de la lista de Products es A2. El código P3 de A4 está resaltado y ocupa el tercer lugar.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "celda",
                  "resaltada": false
                },
                {
                  "nombre": "código",
                  "resaltada": false
                },
                {
                  "nombre": "posición",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "A2"
                  },
                  {
                    "resaltada": false,
                    "valor": "P1"
                  },
                  {
                    "resaltada": false,
                    "valor": "1"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "A3"
                  },
                  {
                    "resaltada": false,
                    "valor": "P2"
                  },
                  {
                    "resaltada": false,
                    "valor": "2"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "A4"
                  },
                  {
                    "resaltada": true,
                    "valor": "P3"
                  },
                  {
                    "resaltada": true,
                    "valor": "3"
                  }
                ]
              ],
              "nombre": "productos en Products"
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
            "value": "A saber qué lugar ocupa un dato dentro de una lista."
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
            "value": "Quieres comprobar que P3 ocupa el tercer lugar del catálogo, aunque la primera fila de la hoja esté reservada para los títulos."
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
            "value": "La posición depende tanto del dato como de la primera celda de la lista."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/match-function",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Obtendrías 4. El encabezado ocuparía el primer lugar y desplazaría todas las posiciones una unidad."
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
            "value": "=MATCH(\"P2\",Products!A3:A4,0)"
          },
          {
            "type": "text",
            "value": " da 1. P2 está en A3 y ahora esa celda es el comienzo."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "MATCH",
      "COINCIDIR",
      "posición relativa"
    ],
    "titulo": "MATCH"
  },
  "analisis-de-datos/excel/busquedas-clasicas/vlookup": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Cambia mentalmente el 2 por un 3. ¿Qué texto recibirías y por qué?"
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
            "value": "VLOOKUP (BUSCARV) recibe el valor buscado, el rango, la posición de la columna que quieres devolver y la forma de buscar. Con FALSE pide coincidencia exacta y toma la primera si se repite. La primera columna del rango siempre ocupa la posición 1."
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
                        "value": "En Customers identifica el rango A2:C6. Las comillas de "
                      },
                      {
                        "type": "inlineCode",
                        "value": "\"C3\""
                      },
                      {
                        "type": "text",
                        "value": " indican un texto, no la dirección de una celda."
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
                        "value": "En A881 de Scratch escribe la fórmula. Usa 2 para leer el nombre y FALSE para exigir que exista el código. Pulsa Entrar y selecciona A881."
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
              "code": "=VLOOKUP(\"C3\",Customers!A2:C6,2,FALSE)",
              "exampleId": "analisis-de-datos/excel/busquedas-clasicas/vlookup/1",
              "exampleTitle": "Identificar al cliente de un pedido",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/busquedas-clasicas/vlookup/1",
        "resultado": [
          {
            "datos": {
              "code": "Marta",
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
              "descripcion": "En Scratch, tras pulsar Entrar, A881 muestra Marta. Con A881 seleccionada, la barra de fórmulas muestra =VLOOKUP(\"C3\",Customers!A2:C6,2,FALSE).",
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
                        "ref": "A881",
                        "selected": true,
                        "tabla": null,
                        "value": "Marta"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B881",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 881
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A882",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B882",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 882
                  }
                ],
                "selection": "A881",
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
                  "valor": "A881"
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
                  "valor": "=VLOOKUP(\"C3\",Customers!A2:C6,2,FALSE)"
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
                "value": "El código C3 aparece en A4. Al recorrer esa fila hasta la segunda columna llegas a B4 y recuperas Marta."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Identificar al cliente de un pedido"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "El cliente C2 quiere revisar el país registrado. ¿Cómo lo consultas sin cambiar la tabla?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "funcion-vlookup",
    "error": [
      {
        "datos": [
          {
            "type": "inlineCode",
            "value": "=VLOOKUP(\"C9\",Customers!A2:C6,2,FALSE)"
          },
          {
            "type": "text",
            "value": " devuelve "
          },
          {
            "type": "inlineCode",
            "value": "#N/A"
          },
          {
            "type": "text",
            "value": ", dato no disponible. Verifica que el código exista en la primera columna del rango antes de buscar otro nombre."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/busquedas-clasicas/vlookup",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Baja por la columna de códigos. Al llegar a C3, avanza por la misma fila hasta el nombre. Si avanzas un lugar más, llegas al país."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "La primera columna muestra el código (customer_id), la segunda el nombre (name) y la tercera el país (country). La fila resaltada contiene C3, Marta y Spain, España. Mexico significa México.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "customer_id",
                  "resaltada": false
                },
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
                    "valor": "C1"
                  },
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
                    "valor": "C2"
                  },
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
                    "resaltada": true,
                    "valor": "C3"
                  },
                  {
                    "resaltada": true,
                    "valor": "Marta"
                  },
                  {
                    "resaltada": true,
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
                    "valor": "C5"
                  },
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
    "objetivo": [
      {
        "datos": [
          {
            "type": "text",
            "value": "A elegir correctamente la columna que debe devolver una búsqueda vertical."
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
            "value": "Solo conoces el código C3 de un cliente y quieres saludarlo por su nombre. La lista contiene también su país."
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
            "value": "Cuenta desde el borde izquierdo del rango y asegúrate de que el código identifica una sola fila."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/vlookup-function",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Spain, España. La clave sigue siendo C3, pero ahora pides la tercera columna."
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
            "value": "=VLOOKUP(\"C2\",Customers!A2:C6,3,FALSE)"
          },
          {
            "type": "text",
            "value": " da Mexico. El 3 devuelve el país de la fila de Luis."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "VLOOKUP",
      "BUSCARV",
      "búsqueda vertical"
    ],
    "titulo": "VLOOKUP"
  }
};

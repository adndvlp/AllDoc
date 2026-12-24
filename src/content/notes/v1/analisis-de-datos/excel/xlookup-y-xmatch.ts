// Generado por npm run content:generate. Edita las fuentes Markdown.
import type {Note} from '../../../../authoring/contracts.ts';
export const notes: Record<string, Note> = {
  "analisis-de-datos/excel/xlookup-y-xmatch/busqueda-en-cualquier-direccion": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Qué ocurre si cambias solo la columna de resultado por price (precio)?"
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
            "value": "En una búsqueda inversa con XLOOKUP el rango de búsqueda está a la derecha del que contiene los resultados. Lo que importa es que cada posición de un rango corresponda al mismo producto en el otro."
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
                        "value": "En Products, la tabla tProducts guarda el nombre en product_name y el código en product_id. Identifica la referencia estructurada de cada columna."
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
                        "value": "En A1011 de Scratch escribe Cable entre comillas y después las columnas de nombre y código en ese orden. Pulsa Entrar y selecciona A1011."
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
              "code": "=XLOOKUP(\"Cable\",tProducts[product_name],tProducts[product_id])",
              "exampleId": "analisis-de-datos/excel/xlookup-y-xmatch/busqueda-en-cualquier-direccion/1",
              "exampleTitle": "Encontrar un código a la izquierda del nombre",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/xlookup-y-xmatch/busqueda-en-cualquier-direccion/1",
        "resultado": [
          {
            "datos": {
              "code": "P3",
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
              "descripcion": "En Scratch, tras pulsar Entrar, A1011 muestra P3. Con A1011 seleccionada, la barra de fórmulas muestra =XLOOKUP(\"Cable\",tProducts[product_name],tProducts[product_id]).",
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
                        "ref": "A1011",
                        "selected": true,
                        "tabla": null,
                        "value": "P3"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1011",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 1011
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A1012",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1012",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 1012
                  }
                ],
                "selection": "A1011",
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
                  "valor": "A1011"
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
                  "valor": "=XLOOKUP(\"Cable\",tProducts[product_name],tProducts[product_id])"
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
                "value": "Cable ocupa el tercer lugar de los nombres. XLOOKUP toma la tercera posición de los códigos y devuelve P3."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Encontrar un código a la izquierda del nombre"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Busca el código del producto Monitor sin cambiar la hoja."
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "busqueda-inversa",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Si repites la columna de nombres como resultado, la fórmula devuelve Cable y no el código. Usa product_id como tercer argumento."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/xlookup-y-xmatch/busqueda-en-cualquier-direccion",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Piensa en el índice de un libro. Si reconoces el título, puedes mirar hacia el margen izquierdo y leer su número."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "La columna central product_name contiene los nombres y la izquierda product_id los códigos. La última, price, indica el precio. Para Cable la fila resaltada muestra P3 a la izquierda y 50 a la derecha. Mouse es ratón y Monitor es pantalla.",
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
                },
                {
                  "nombre": "price",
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
                    "resaltada": false,
                    "valor": "P2"
                  },
                  {
                    "resaltada": false,
                    "valor": "Monitor"
                  },
                  {
                    "resaltada": false,
                    "valor": "300"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "P3"
                  },
                  {
                    "resaltada": true,
                    "valor": "Cable"
                  },
                  {
                    "resaltada": true,
                    "valor": "50"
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
            "value": "A usar XLOOKUP para leer una columna a la izquierda del dato conocido."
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
            "value": "Tu proveedor te pide el código de Cable. En el catálogo viene primero el código y después el nombre. Quieres conservar ese orden."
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
            "value": "El orden de las referencias lo decide el recorrido que necesitas hacer, aunque vayas hacia la izquierda."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/xlookup-function",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "La fila sigue siendo la de Cable. Se devuelve el precio 50, que está a la derecha del nombre."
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
            "value": "=XLOOKUP(\"Monitor\",tProducts[product_name],tProducts[product_id])"
          },
          {
            "type": "text",
            "value": " da P2. El segundo nombre coincide con la segunda clave."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "búsqueda inversa",
      "consulta hacia la izquierda"
    ],
    "titulo": "Búsqueda en cualquier dirección"
  },
  "analisis-de-datos/excel/xlookup-y-xmatch/definicion": {
    "anticipa": [
      "funcion-xmatch"
    ],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Si escribes C3 entre comillas en lugar de C2, ¿qué cambia?"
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
            "value": "XLOOKUP (BUSCARX) recibe la clave, el rango de búsqueda y el rango de resultados. Por defecto busca una coincidencia exacta desde el principio. Devuelve el valor de la misma posición en el segundo rango."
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
                        "value": "En la hoja Customers busca la tabla tCustomers. La referencia estructurada "
                      },
                      {
                        "type": "inlineCode",
                        "value": "tCustomers[customer_id]"
                      },
                      {
                        "type": "text",
                        "value": " nombra la columna de códigos y "
                      },
                      {
                        "type": "inlineCode",
                        "value": "tCustomers[name]"
                      },
                      {
                        "type": "text",
                        "value": " la de nombres."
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
                        "value": "En la hoja de práctica Scratch escribe en A1001 la clave "
                      },
                      {
                        "type": "inlineCode",
                        "value": "\"C2\""
                      },
                      {
                        "type": "text",
                        "value": " seguida de las dos referencias dentro de XLOOKUP. Las comillas señalan un código de texto. Sin comillas, "
                      },
                      {
                        "type": "inlineCode",
                        "value": "C2"
                      },
                      {
                        "type": "text",
                        "value": " indica una celda. Pulsa Entrar y selecciona A1001."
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
              "code": "=XLOOKUP(\"C2\",tCustomers[customer_id],tCustomers[name])",
              "exampleId": "analisis-de-datos/excel/xlookup-y-xmatch/definicion/1",
              "exampleTitle": "Encontrar a un cliente por su código",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/xlookup-y-xmatch/definicion/1",
        "resultado": [
          {
            "datos": {
              "code": "Luis",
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
              "descripcion": "En Scratch, tras pulsar Entrar, A1001 muestra Luis. Con A1001 seleccionada, la barra de fórmulas muestra =XLOOKUP(\"C2\",tCustomers[customer_id],tCustomers[name]).",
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
                        "ref": "A1001",
                        "selected": true,
                        "tabla": null,
                        "value": "Luis"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1001",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 1001
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A1002",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1002",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 1002
                  }
                ],
                "selection": "A1001",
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
                  "valor": "A1001"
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
                  "valor": "=XLOOKUP(\"C2\",tCustomers[customer_id],tCustomers[name])"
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
                "value": "C2 está en segundo lugar entre los códigos. El segundo nombre de la tabla es Luis. Las dos columnas empiezan en la misma fila."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Encontrar a un cliente por su código"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En la misma tabla, ¿cómo obtienes el nombre de C5?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "funcion-xlookup",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Intercambiar las columnas al buscar C2 da "
          },
          {
            "type": "inlineCode",
            "value": "#N/A"
          },
          {
            "type": "text",
            "value": ", dato no disponible. Estarías buscando el código entre nombres. Pon primero la columna que contiene la clave."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/xlookup-y-xmatch/definicion",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Imagina dos listas alineadas, una de códigos y otra de nombres. Encuentra el código en la primera y lee el mismo lugar de la segunda."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "La columna customer_id contiene códigos y name contiene nombres. El código C2 y el nombre Luis comparten la segunda fila de datos, resaltada.",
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
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "C2"
                  },
                  {
                    "resaltada": true,
                    "valor": "Luis"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "C3"
                  },
                  {
                    "resaltada": false,
                    "valor": "Marta"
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
    "nota": [
      {
        "datos": [
          {
            "type": "text",
            "value": "La práctica web coloca esta fórmula en A1 de Scratch. XLOOKUP se incluye en Microsoft 365 y Excel 2021 y 2024. En Excel 2016 o 2019, "
          },
          {
            "type": "inlineCode",
            "value": "=INDEX(Customers!B2:B6,MATCH(\"C2\",Customers!A2:A6,0))"
          },
          {
            "type": "text",
            "value": " recupera el mismo nombre. MATCH obtiene la posición 2 e INDEX la lee en la columna de nombres."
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
            "value": "A recuperar un nombre eligiendo la columna donde buscar y la que tiene la respuesta."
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
            "value": "Recibes el código C2 en un pedido. Quieres leer el nombre del cliente sin contar cuántas columnas lo separan del código."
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
            "value": "Lee los argumentos como tres decisiones. Qué dato tienes, dónde aparece y qué quieres traer de su fila."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/xlookup-function",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Se toma la tercera fila de datos y se ve Marta. Las columnas elegidas siguen siendo las mismas."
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
            "value": "=XLOOKUP(\"C5\",tCustomers[customer_id],tCustomers[name])"
          },
          {
            "type": "text",
            "value": " da Eva porque C5 está en quinto lugar y Eva también."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "XLOOKUP",
      "BUSCARX",
      "rango de búsqueda",
      "rango de resultados"
    ],
    "titulo": "XLOOKUP y XMATCH"
  },
  "analisis-de-datos/excel/xlookup-y-xmatch/multiples-criterios": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Si pides el producto P3 para el cliente C4, ¿qué marcas y qué aviso se verán?"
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
            "value": "Una búsqueda con varios criterios puede usar una lista de marcas. Cada comparación crea valores lógicos. Al multiplicarlos con "
          },
          {
            "type": "inlineCode",
            "value": "*"
          },
          {
            "type": "text",
            "value": ", TRUE vale 1 y FALSE vale 0. XLOOKUP busca el primer 1 y devuelve el pedido de esa posición."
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
              "descripcion": "El pedido 105, resaltado, es la única fila que tiene C2 en customer_id y P3 en product_id. La fila de C3 y P3 corresponde al pedido 108.",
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
                      "nombre": "product_id",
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
                        "valor": "C1"
                      },
                      {
                        "resaltada": false,
                        "valor": "P1"
                      }
                    ],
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
                        "valor": "P2"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "103"
                      },
                      {
                        "resaltada": false,
                        "valor": "C1"
                      },
                      {
                        "resaltada": false,
                        "valor": "P2"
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
                        "valor": "P1"
                      }
                    ],
                    [
                      {
                        "resaltada": true,
                        "valor": "105"
                      },
                      {
                        "resaltada": true,
                        "valor": "C2"
                      },
                      {
                        "resaltada": true,
                        "valor": "P3"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "106"
                      },
                      {
                        "resaltada": false,
                        "valor": "C1"
                      },
                      {
                        "resaltada": false,
                        "valor": "P3"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "107"
                      },
                      {
                        "resaltada": false,
                        "valor": "C4"
                      },
                      {
                        "resaltada": false,
                        "valor": "P2"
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
                        "valor": "P3"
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
                        "value": "En Sales, tSales contiene códigos de cliente (customer_id), producto (product_id) y pedido (order_id). Deja A1:A8 y A11 vacías en Scratch. Si tienen datos, pulsa el signo más junto a las pestañas para añadir una hoja vacía al mismo libro."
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
                        "value": "Escribe la primera fórmula solo en A1. Cada referencia estructurada señala una columna. Al pulsar Entrar, Excel muestra la primera marca en A1 y rellena A2:A8 con las otras siete."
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
                        "value": "En A11 escribe la segunda fórmula y pulsa Entrar. Vuelve a A11. XLOOKUP busca 1 en A1:A8 y devuelve el pedido o el aviso No existe si falta."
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
              "code": "=(tSales[customer_id]=\"C2\")*(tSales[product_id]=\"P3\")\n=XLOOKUP(1,A1:A8,tSales[order_id],\"No existe\")",
              "exampleId": "analisis-de-datos/excel/xlookup-y-xmatch/multiples-criterios/1",
              "exampleTitle": "Encontrar el pedido de C2 que incluye P3",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/xlookup-y-xmatch/multiples-criterios/1",
        "resultado": [
          {
            "datos": {
              "code": "0\n0\n0\n0\n1\n0\n0\n0\n105",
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
              "descripcion": "En Scratch, tras pulsar Entrar, A1 muestra 0, A2 muestra 0, A3 muestra 0, A4 muestra 0, A5 muestra 1, A6 muestra 0, A7 muestra 0, A8 muestra 0 y A11 muestra 105. Con A11 seleccionada, la barra de fórmulas muestra =XLOOKUP(1,A1:A8,tSales[order_id],\"No existe\").",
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
                        "selected": false,
                        "tabla": null,
                        "value": "0"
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
                        "value": "0"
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
                        "value": "0"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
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
                        "value": "0"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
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
                        "value": "1"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B5",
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
                        "value": "0"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B6",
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
                        "value": "0"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B7",
                        "selected": false,
                        "tabla": null,
                        "value": ""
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
                        "value": "0"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B8",
                        "selected": false,
                        "tabla": null,
                        "value": ""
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
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B9",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 9
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A10",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B10",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 10
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A11",
                        "selected": true,
                        "tabla": null,
                        "value": "105"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B11",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 11
                  }
                ],
                "selection": "A11",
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
                  "valor": "A11"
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
                  "valor": "=XLOOKUP(1,A1:A8,tSales[order_id],\"No existe\")"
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
                "value": "A1:A8 muestra ocho marcas. Solo A5 contiene 1, de modo que la segunda fórmula devuelve en A11 el quinto pedido de la lista, 105. La fila del 102 acierta el cliente pero falla en el producto."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Encontrar el pedido de C2 que incluye P3"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Busca al cliente C3 con el producto P3. ¿Qué cambia en las dos fórmulas y qué pedido se devuelve?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "combinar-claves",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Si buscas solo al cliente C2, XLOOKUP trae el pedido 102 de P2. Incluye la segunda comparación dentro de sus propios paréntesis y multiplica las dos listas para descartar esa fila."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/xlookup-y-xmatch/multiples-criterios",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Asigna dos marcas a cada fila. Escribe un 1 por cada acierto y un 0 por cada fallo. Al multiplicarlas, solo queda 1 cuando se cumplen las dos condiciones."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "La primera columna comprueba el cliente C2 y la segunda, el producto P3. La última fila, resaltada, muestra que 1 por 1 da 1. Si una de las dos pruebas falla, su cero anula el producto.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "¿C2?",
                  "resaltada": false
                },
                {
                  "nombre": "¿P3?",
                  "resaltada": false
                },
                {
                  "nombre": "resultado",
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
                    "valor": "0"
                  },
                  {
                    "resaltada": false,
                    "valor": "0"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "1"
                  },
                  {
                    "resaltada": false,
                    "valor": "0"
                  },
                  {
                    "resaltada": false,
                    "valor": "0"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "0"
                  },
                  {
                    "resaltada": false,
                    "valor": "1"
                  },
                  {
                    "resaltada": false,
                    "valor": "0"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "1"
                  },
                  {
                    "resaltada": true,
                    "valor": "1"
                  },
                  {
                    "resaltada": true,
                    "valor": "1"
                  }
                ]
              ],
              "nombre": "dos pruebas por pedido"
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
            "value": "A exigir que el cliente y el producto coincidan en la misma fila."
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
            "value": "El cliente C2 compró más de un producto y P3 lo pidieron varias personas. Una sola de esas pistas no identifica la venta."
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
            "value": "Una marca por fila te permite revisar qué coincidencias admites antes de recuperar un dato."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/xlookup-function",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Las ocho marcas valen 0. C4 pidió P2, así que A11 mostrará No existe."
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
            "value": "En A1 escribe "
          },
          {
            "type": "inlineCode",
            "value": "=(tSales[customer_id]=\"C3\")*(tSales[product_id]=\"P3\")"
          },
          {
            "type": "text",
            "value": ". Conserva la búsqueda de A11. Solo la octava posición vale 1, así que se devuelve 108."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "búsqueda con varios criterios",
      "lista de marcas"
    ],
    "titulo": "Múltiples criterios"
  },
  "analisis-de-datos/excel/xlookup-y-xmatch/primera-o-ultima-coincidencia": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Qué pedido obtienes si sustituyes el último argumento por 1?"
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
            "value": "En XLOOKUP el quinto argumento indica el tipo de coincidencia. El 0 exige igualdad. El sexto establece el sentido de búsqueda. El valor 1 empieza por arriba y -1 empieza por abajo en una columna."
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
                        "value": "En Sales, la referencia estructurada "
                      },
                      {
                        "type": "inlineCode",
                        "value": "tSales[customer_id]"
                      },
                      {
                        "type": "text",
                        "value": " señala los clientes. Pide la columna de pedidos order_id como resultado."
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
                        "value": "En A1031 de Scratch busca C1 y, tras las dos columnas, coloca "
                      },
                      {
                        "type": "inlineCode",
                        "value": "\"\""
                      },
                      {
                        "type": "text",
                        "value": " para devolver texto vacío si falta, 0 para la igualdad y -1 para empezar por el final. Pulsa Entrar y selecciona A1031."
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
              "code": "=XLOOKUP(\"C1\",tSales[customer_id],tSales[order_id],\"\",0,-1)",
              "exampleId": "analisis-de-datos/excel/xlookup-y-xmatch/primera-o-ultima-coincidencia/1",
              "exampleTitle": "Recuperar la última fila de un cliente",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/xlookup-y-xmatch/primera-o-ultima-coincidencia/1",
        "resultado": [
          {
            "datos": {
              "code": "106",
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
              "descripcion": "En Scratch, tras pulsar Entrar, A1031 muestra 106. Con A1031 seleccionada, la barra de fórmulas muestra =XLOOKUP(\"C1\",tSales[customer_id],tSales[order_id],\"\",0,-1).",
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
                        "ref": "A1031",
                        "selected": true,
                        "tabla": null,
                        "value": "106"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1031",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 1031
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A1032",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1032",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 1032
                  }
                ],
                "selection": "A1031",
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
                  "valor": "A1031"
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
                  "valor": "=XLOOKUP(\"C1\",tSales[customer_id],tSales[order_id],\"\",0,-1)"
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
                "value": "Desde el final pasas por 108 y 107. El 106 es el primer pedido de C1 que encuentras en esa dirección."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Recuperar la última fila de un cliente"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Localiza la última fila del cliente C2. ¿Qué cambiarías para ver en cambio la primera?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "sentido-busqueda",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "La última fila de un cliente puede contener un pedido antiguo. Si mueves el pedido 101 al final, al buscar desde abajo obtendrás 101. Comprueba el orden por fecha antes de usar el resultado como el más reciente."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/xlookup-y-xmatch/primera-o-ultima-coincidencia",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Pasa el dedo desde el final hasta encontrar al cliente. Si empiezas arriba y te detienes al verlo, podrías acabar en otra fila."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "En la tabla Sales la columna order_id guarda el número de pedido y customer_id identifica al cliente. Se resaltan los pedidos 101, 103 y 106 de C1. El último de esos tres en la lista es 106.",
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
                    "valor": "C1"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "102"
                  },
                  {
                    "resaltada": false,
                    "valor": "C2"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "103"
                  },
                  {
                    "resaltada": true,
                    "valor": "C1"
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
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "106"
                  },
                  {
                    "resaltada": true,
                    "valor": "C1"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "107"
                  },
                  {
                    "resaltada": false,
                    "valor": "C4"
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
                  }
                ]
              ],
              "nombre": "Sales"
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
            "value": "A elegir qué pedido leer cuando un cliente aparece varias veces."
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
            "value": "El cliente C1 tiene varios pedidos. La primera búsqueda devuelve el 101. Quieres conocer el que aparece más abajo en la lista."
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
            "value": "Recorrer desde abajo elige una posición. La fecha depende de cómo ordenaste los pedidos."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/xlookup-function",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Obtienes el pedido 101. Es la primera coincidencia empezando desde la parte superior de la lista."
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
            "value": "=XLOOKUP(\"C2\",tSales[customer_id],tSales[order_id],\"\",0,-1)"
          },
          {
            "type": "text",
            "value": " da 105. Con 1 en el último lugar se obtiene 102 porque la lista empieza por ese pedido de C2."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "sentido de búsqueda",
      "última coincidencia"
    ],
    "titulo": "Primera o última coincidencia"
  },
  "analisis-de-datos/excel/xlookup-y-xmatch/valor-si-no-se-encuentra": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Si P9 se agrega con un precio de cero, ¿seguirás viendo el aviso?"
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
            "value": "El cuarto argumento de XLOOKUP indica qué devolver si no hay coincidencia. Si se omite y la clave no aparece, se obtiene "
          },
          {
            "type": "inlineCode",
            "value": "#N/A"
          },
          {
            "type": "text",
            "value": ", que significa dato no disponible."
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
                        "value": "En la hoja Products identifica la tabla tProducts. La referencia estructurada de códigos usa product_id y la de precios usa price."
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
                        "value": "En A1021 de Scratch escribe el código "
                      },
                      {
                        "type": "inlineCode",
                        "value": "\"P9\""
                      },
                      {
                        "type": "text",
                        "value": " entre comillas, los dos rangos y el aviso "
                      },
                      {
                        "type": "inlineCode",
                        "value": "\"No existe\""
                      },
                      {
                        "type": "text",
                        "value": " también entre comillas. Pulsa Entrar y selecciona A1021."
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
              "code": "=XLOOKUP(\"P9\",tProducts[product_id],tProducts[price],\"No existe\")",
              "exampleId": "analisis-de-datos/excel/xlookup-y-xmatch/valor-si-no-se-encuentra/1",
              "exampleTitle": "Informar de un producto ausente",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/xlookup-y-xmatch/valor-si-no-se-encuentra/1",
        "resultado": [
          {
            "datos": {
              "code": "No existe",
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
              "descripcion": "En Scratch, tras pulsar Entrar, A1021 muestra No existe. Con A1021 seleccionada, la barra de fórmulas muestra =XLOOKUP(\"P9\",tProducts[product_id],tProducts[price],\"No existe\").",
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
                        "ref": "A1021",
                        "selected": true,
                        "tabla": null,
                        "value": "No existe"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1021",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 1021
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A1022",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1022",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 1022
                  }
                ],
                "selection": "A1021",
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
                  "valor": "A1021"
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
                  "valor": "=XLOOKUP(\"P9\",tProducts[product_id],tProducts[price],\"No existe\")"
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
                "value": "La columna de códigos termina en P3 y ninguna entrada coincide con P9. XLOOKUP devuelve el texto elegido, No existe."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Informar de un producto ausente"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Busca el precio de P3 y deja el mismo aviso si falta. ¿Qué respuesta recibes?"
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "aviso-busqueda",
    "error": [
      {
        "datos": [
          {
            "type": "inlineCode",
            "value": "=XLOOKUP(\"P9\",tProducts[product_id],tProducts[price],0)"
          },
          {
            "type": "text",
            "value": " devuelve 0. El resultado parece un precio gratuito. Pon un aviso que se distinga de una cantidad."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/xlookup-y-xmatch/valor-si-no-se-encuentra",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Piensa en un mostrador de información. Si el producto figura en la lista, anotas su precio. Si falta, escribes un aviso claro."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "El catálogo de Products contiene P1, P2 y P3 en product_id, con precios 100, 300 y 50 en price. P9 está ausente.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "product_id",
                  "resaltada": false
                },
                {
                  "nombre": "price",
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
                    "valor": "100"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "P2"
                  },
                  {
                    "resaltada": false,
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
                    "valor": "50"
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
            "value": "A mostrar un aviso en vez de un precio cuando falta un código."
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
            "value": "Un pedido incluye P9, pero el catálogo solo tiene tres productos. El cliente podría interpretar un precio de cero como un regalo."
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
            "value": "Reserva las cantidades para precios registrados y el mensaje para una clave que falta."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/xlookup-function",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Se verá 0. La clave ya existe y cero es el precio registrado."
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
            "value": "=XLOOKUP(\"P3\",tProducts[product_id],tProducts[price],\"No existe\")"
          },
          {
            "type": "text",
            "value": " devuelve 50 porque la clave está presente."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "valor si no se encuentra",
      "aviso de búsqueda"
    ],
    "titulo": "Valor si no se encuentra"
  },
  "analisis-de-datos/excel/xlookup-y-xmatch/xmatch": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Si buscas C3 en el rango A1:A6 de Customers en vez de la columna de datos, ¿qué cambia?"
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
            "value": "XMATCH (COINCIDIRX) devuelve una posición relativa. Recibe la clave y una sola fila o columna. Busca desde el principio con coincidencia exacta si no indicas otras opciones."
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
                        "value": "Abre Customers y reconoce la columna de códigos de la tabla tCustomers. La referencia estructurada usa customer_id entre corchetes."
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
                        "value": "En A1051 de Scratch escribe XMATCH con C3 entre comillas y la columna de códigos. Pulsa Entrar y vuelve a seleccionar A1051."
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
              "code": "=XMATCH(\"C3\",tCustomers[customer_id])",
              "exampleId": "analisis-de-datos/excel/xlookup-y-xmatch/xmatch/1",
              "exampleTitle": "Encontrar la posición de un cliente",
              "language": "excel",
              "probar": true
            },
            "tipo": "codigo"
          }
        ],
        "id": "analisis-de-datos/excel/xlookup-y-xmatch/xmatch/1",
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
              "descripcion": "En Scratch, tras pulsar Entrar, A1051 muestra 3. Con A1051 seleccionada, la barra de fórmulas muestra =XMATCH(\"C3\",tCustomers[customer_id]).",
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
                        "ref": "A1051",
                        "selected": true,
                        "tabla": null,
                        "value": "3"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1051",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 1051
                  },
                  {
                    "cells": [
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A1052",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1052",
                        "selected": false,
                        "tabla": null,
                        "value": ""
                      }
                    ],
                    "fija": false,
                    "number": 1052
                  }
                ],
                "selection": "A1051",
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
                  "valor": "A1051"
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
                  "valor": "=XMATCH(\"C3\",tCustomers[customer_id])"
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
                "value": "C1 ocupa el primer lugar y C2 el segundo. La coincidencia C3 queda en el tercero. La fila de la hoja es la 4 porque la fila de encabezados se excluye."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Encontrar la posición de un cliente"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Localiza a Eva por su nombre y utiliza esa posición para recuperar su código con INDEX."
          }
        ],
        "tipo": "texto"
      }
    ],
    "ensena": "funcion-xmatch",
    "error": [
      {
        "datos": [
          {
            "type": "inlineCode",
            "value": "=XMATCH(\"C9\",tCustomers[customer_id])"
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
            "value": ", dato no disponible. La clave no existe. Comprueba la lista antes de interpretar el resultado como posición."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/xlookup-y-xmatch/xmatch",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Cuenta los códigos desde el primer cliente, sin incluir el título. En cuanto leas C3, anota cuántos lugares llevas."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "En Customers, la columna customer_id identifica los clientes. C1, C2 y C3 ocupan las tres primeras posiciones. La tercera, resaltada, corresponde a Marta en la columna name.",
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
            "value": "A obtener el lugar de una clave dentro de una lista sin pedir una columna de resultados."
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
            "value": "Estás revisando el orden de la lista. Necesitas saber en qué lugar figura C3 antes de usar esa posición para consultar otra columna."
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
            "value": "Usa la posición de una clave para consultar otra lista que esté en el mismo orden."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/excel/functions/xmatch-function",
    "requiere": [],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "El título ocupa el primer lugar del rango y la posición de C3 aumenta de 3 a 4."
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
            "value": "=XMATCH(\"Eva\",tCustomers[name])"
          },
          {
            "type": "text",
            "value": " en A1051 da 5. Escribe "
          },
          {
            "type": "inlineCode",
            "value": "=INDEX(tCustomers[customer_id],A1051)"
          },
          {
            "type": "text",
            "value": " en A1052 para leer el quinto código, C5. También puedes poner la búsqueda en el lugar de A1051 y resolverlo en una sola celda con "
          },
          {
            "type": "inlineCode",
            "value": "=INDEX(tCustomers[customer_id],XMATCH(\"Eva\",tCustomers[name]))"
          },
          {
            "type": "text",
            "value": "."
          }
        ],
        "tipo": "texto"
      }
    ],
    "terminos": [
      "XMATCH",
      "COINCIDIRX"
    ],
    "titulo": "XMATCH"
  }
};

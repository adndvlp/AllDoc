// Generado por npm run content:generate. Edita las fuentes Markdown.
import type {Note} from '../../../../authoring/contracts.ts';
export const notes: Record<string, Note> = {
  "analisis-de-datos/excel/modelo-de-datos-y-power-pivot/clave-principal-y-clave-externa": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Haces las mismas cuentas con la columna product_id de tSales. Salen 8, 3 y 0. ¿Puede ser la clave principal de tSales? ¿Qué es entonces? ¿Qué otra columna usarías?"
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
                "value": "clave principal"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (primary key) de una tabla es una columna que identifica cada fila. Cumple dos reglas:"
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
                    "value": "Ningún valor se repite."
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
                    "value": "Ninguna celda está vacía."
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
            "value": "La "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "clave externa"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (foreign key) es una columna que guarda la clave principal de otra tabla. En ella los valores sí se pueden repetir."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "En la clase, alumno es la clave principal de la lista. En los exámenes, alumno es una clave externa: dice de quién es cada uno."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Una relación une siempre una clave externa con una clave principal. Por eso el cuadro Crear relación pide arriba la columna externa y abajo la principal."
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
                "value": "Quieres saber si product_id, el código del producto, puede ser la clave principal de tProducts:"
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": {
              "descripcion": "La tabla tProducts con tres de sus columnas. P1 Mouse, 100. P2 Monitor, 300. P3 Cable, 50. La columna product_id está resaltada.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "product_id",
                      "resaltada": true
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
                        "resaltada": true,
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
                        "resaltada": false,
                        "valor": "Cable"
                      },
                      {
                        "resaltada": false,
                        "valor": "50"
                      }
                    ]
                  ],
                  "nombre": "tProducts"
                }
              ]
            },
            "tipo": "datos"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Con tres filas se ve de un vistazo. Con tres mil, no. Estas fórmulas sirven en los dos casos."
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
                        "value": "En modelo.xlsx, abre la hoja de pruebas (Scratch). Escribe A2471 en el cuadro de nombres y pulsa Entrar."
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
                        "value": "Escribe una fórmula en A2471, otra en A2472 y otra en A2473. Pulsa Entrar después de cada una:"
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
              "code": "=ROWS(tProducts[product_id])\n=ROWS(UNIQUE(tProducts[product_id]))\n=COUNTBLANK(tProducts[product_id])",
              "exampleId": "analisis-de-datos/excel/modelo-de-datos-y-power-pivot/clave-principal-y-clave-externa/1",
              "exampleTitle": "Comprobar una clave",
              "language": "excel",
              "probar": true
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
                        "value": "La primera cuenta las filas. ROWS es FILAS en español."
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
                        "value": "La segunda quita los valores repetidos y cuenta los que quedan. UNIQUE es UNICOS en español."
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
                        "value": "La tercera cuenta las celdas vacías. COUNTBLANK es CONTAR.BLANCO en español."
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
        "id": "analisis-de-datos/excel/modelo-de-datos-y-power-pivot/clave-principal-y-clave-externa/1",
        "resultado": [
          {
            "datos": {
              "code": "3\n3\n0",
              "language": "text",
              "probar": false
            },
            "tipo": "codigo"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Hay 3 filas y 3 códigos distintos: los dos números son iguales, así que ninguno se repite. El 0 dice que no falta ninguno. Cumple las dos reglas, y product_id puede ser la clave principal de tProducts."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Comprobar una clave"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Un taller tiene estas dos tablas:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Tres autos. AB12, Rayo, de Sara. CD34, Rayo, de Hugo. EF56, Luna, de Sara. Tres reparaciones. La 1, del auto CD34, 80. La 2, del AB12, 120. La 3, del CD34, 45.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "placa",
                  "resaltada": false
                },
                {
                  "nombre": "marca",
                  "resaltada": false
                },
                {
                  "nombre": "dueño",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "AB12"
                  },
                  {
                    "resaltada": false,
                    "valor": "Rayo"
                  },
                  {
                    "resaltada": false,
                    "valor": "Sara"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "CD34"
                  },
                  {
                    "resaltada": false,
                    "valor": "Rayo"
                  },
                  {
                    "resaltada": false,
                    "valor": "Hugo"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "EF56"
                  },
                  {
                    "resaltada": false,
                    "valor": "Luna"
                  },
                  {
                    "resaltada": false,
                    "valor": "Sara"
                  }
                ]
              ],
              "nombre": "autos"
            },
            {
              "columnas": [
                {
                  "nombre": "número",
                  "resaltada": false
                },
                {
                  "nombre": "placa",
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
                    "valor": "CD34"
                  },
                  {
                    "resaltada": false,
                    "valor": "80"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "2"
                  },
                  {
                    "resaltada": false,
                    "valor": "AB12"
                  },
                  {
                    "resaltada": false,
                    "valor": "120"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "3"
                  },
                  {
                    "resaltada": false,
                    "valor": "CD34"
                  },
                  {
                    "resaltada": false,
                    "valor": "45"
                  }
                ]
              ],
              "nombre": "reparaciones"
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
                    "value": "¿Cuál es la clave principal de autos? ¿Por qué no sirven marca ni dueño?"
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
                    "value": "En reparaciones, ¿cuál es la clave principal y cuál la externa?"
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
                    "value": "¿Cuánto cuestan en total las reparaciones del auto de Hugo?"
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
    "ensena": "clave-principal",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Usar el nombre como clave porque hoy no se repite. En tCustomers hay cinco nombres distintos, y todo parece funcionar. El día que llegue otra persona llamada Ana, «Ana» ya no dirá de quién es un pedido. Usa un código que se dé a cada persona una sola vez y que nunca cambie."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/modelo-de-datos-y-power-pivot/clave-principal-y-clave-externa",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En una clase hay dos personas que se llaman Ana López. Si un examen dice «Ana López», no sabes de quién es. Si dice «alumno 15», no hay duda."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "La lista de la clase. 14 Ana López, 15 Ana López y 16 Rui Costa. Los exámenes. El alumno 15 tiene 9 puntos, el 16 tiene 7 y el 15 tiene 8. Están resaltados la fila del alumno 15 y sus dos exámenes.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "alumno",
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
                    "valor": "14"
                  },
                  {
                    "resaltada": false,
                    "valor": "Ana López"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "15"
                  },
                  {
                    "resaltada": true,
                    "valor": "Ana López"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "16"
                  },
                  {
                    "resaltada": false,
                    "valor": "Rui Costa"
                  }
                ]
              ],
              "nombre": "clase"
            },
            {
              "columnas": [
                {
                  "nombre": "alumno",
                  "resaltada": false
                },
                {
                  "nombre": "puntos",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": true,
                    "valor": "15"
                  },
                  {
                    "resaltada": true,
                    "valor": "9"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "16"
                  },
                  {
                    "resaltada": false,
                    "valor": "7"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "15"
                  },
                  {
                    "resaltada": true,
                    "valor": "8"
                  }
                ]
              ],
              "nombre": "exámenes"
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
            "value": "A veces una fila solo se identifica con dos columnas, como el aula y la hora de una reserva. Una relación de Excel une una sola columna con otra. En ese caso, añade a cada tabla una columna que junte las dos partes, como «aula 3, 10:00», y une por ella."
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
            "value": "A elegir la columna que identifica cada fila de una tabla y la que apunta a otra tabla."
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
            "value": "Vas a unir los pedidos con los productos. Las dos tablas comparten dos columnas: el código del producto y también el precio. Si unes por el precio, el día que dos productos cuesten lo mismo Excel no sabrá de cuál es cada pedido."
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
            "value": "La clave principal contesta «¿cuál es?». La externa contesta «¿de cuál es?»."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Que hoy no haya repetidos no basta. Pregúntate si podría haberlos mañana."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/Excel/relationships-between-tables-in-a-data-model",
    "requiere": [
      "analisis-de-datos/excel/modelo-de-datos-y-power-pivot/definicion",
      "analisis-de-datos/excel/matrices-dinamicas/derrame-y-operador",
      "analisis-de-datos/excel/matrices-dinamicas/unique",
      "analisis-de-datos/excel/agregaciones/counta-y-countblank"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "No puede. Hay 8 filas y solo 3 códigos distintos: se repiten. En tSales, product_id es una clave externa, porque dice de qué producto es cada pedido. La clave principal de tSales es order_id, el número del pedido: 8 filas, 8 valores distintos y ninguno vacío."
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
                    "value": "placa: tres valores distintos y ninguno vacío. marca repite Rayo, y dueño repite Sara."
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
                    "value": "La principal es número. La externa es placa, que dice de qué auto es cada reparación. CD34 sale dos veces, y ahí está permitido."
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
                    "value": "Cuestan 125. El auto de Hugo es CD34, y sus reparaciones suman 80 + 45."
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
      "clave principal",
      "claves principales",
      "clave externa",
      "claves externas"
    ],
    "titulo": "Clave principal y clave externa"
  },
  "analisis-de-datos/excel/modelo-de-datos-y-power-pivot/claves-relaciones-y-cardinalidad": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Imagina, sin tocar las hojas, dos cambios:"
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
                    "value": "Llega el pedido 109, del producto P3."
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
                    "value": "Añades a tProducts un teclado, P4, que nadie ha pedido todavía."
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
            "value": "¿Cuántos pedidos tiene cada uno de esos dos productos? ¿Sigue siendo una relación de uno a varios?"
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
                "value": "relación de uno a varios"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (one-to-many), una fila de la primera tabla puede tener varias filas en la segunda. Cada fila de la segunda tiene como mucho una en la primera."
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
                    "value": "El lado «uno» es la tabla de la clave principal. En el diagrama lleva un 1."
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
                    "value": "El lado «varios» es la tabla de la clave externa. Lleva un asterisco (*)."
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
                    "value": "«Varios» quiere decir los que haya: muchos, uno o ninguno."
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
            "value": "La "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "cardinalidad"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (cardinality) dice cuántas filas de una tabla pueden corresponder a una fila de la otra. «De uno a varios» es la más corriente. Hay otras dos:"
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
                    "value": "De uno a uno (one-to-one): cada fila tiene como mucho una pareja en los dos sentidos, como un país y su capital. La clave externa puede ir en cualquiera de las dos tablas, y casi siempre es mejor juntarlas en una sola."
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
                    "value": "De varios a varios (many-to-many): un libro puede tener varios autores, y un autor, varios libros. Excel no une esas dos tablas directamente. Se pone en medio una tercera tabla, con una fila por cada autor de cada libro. Guarda las dos claves externas, y quedan dos relaciones de uno a varios."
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
                        "value": "Mira el código del producto, product_id, en las dos tablas:"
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
              "descripcion": "tProducts tiene tres filas. P1 Mouse, P2 Monitor y P3 Cable. tSales tiene ocho pedidos, con los productos P1, P2, P2, P1, P3, P3, P2 y P3. La columna product_id está resaltada en las dos.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "product_id",
                      "resaltada": true
                    },
                    {
                      "nombre": "product_name",
                      "resaltada": false
                    }
                  ],
                  "filas": [
                    [
                      {
                        "resaltada": true,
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
                        "resaltada": false,
                        "valor": "Monitor"
                      }
                    ],
                    [
                      {
                        "resaltada": true,
                        "valor": "P3"
                      },
                      {
                        "resaltada": false,
                        "valor": "Cable"
                      }
                    ]
                  ],
                  "nombre": "tProducts"
                },
                {
                  "columnas": [
                    {
                      "nombre": "order_id",
                      "resaltada": false
                    },
                    {
                      "nombre": "product_id",
                      "resaltada": true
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
                        "valor": "P1"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "102"
                      },
                      {
                        "resaltada": true,
                        "valor": "P2"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "103"
                      },
                      {
                        "resaltada": true,
                        "valor": "P2"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "104"
                      },
                      {
                        "resaltada": true,
                        "valor": "P1"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "105"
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
                        "resaltada": true,
                        "valor": "P3"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "107"
                      },
                      {
                        "resaltada": true,
                        "valor": "P2"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "108"
                      },
                      {
                        "resaltada": true,
                        "valor": "P3"
                      }
                    ]
                  ],
                  "nombre": "tSales"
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
                        "value": "Haz la pregunta en los dos sentidos:"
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
                                "value": "¿Cuántos pedidos puede tener un producto? Varios. P2 tiene tres."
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
                                "value": "¿Cuántos productos tiene un pedido? Uno. En cada fila de tSales hay un solo código."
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
                        "value": "Entonces tProducts es el lado «uno» y tSales, el lado «varios»."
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
                        "value": "En modelo.xlsx, pulsa Datos > Relaciones (Relationships) y después Nuevo (New)."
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
                        "value": "Arriba va el lado «varios»: tSales con product_id. Abajo va el lado «uno»: tProducts con product_id. Pulsa Aceptar (OK):"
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
                "columnas": "minmax(0, 1fr) minmax(0, 1fr)",
                "id": "excel-crear-relacion",
                "nombre": "Excel · Crear relación",
                "plantilla": "\"titulo titulo\" \"tabla columna\" \"relacionada principal\" \"botones botones\""
              },
              "descripcion": "El cuadro Crear relación. Arriba, la tabla es tSales y la columna externa, product_id. Abajo, la tabla relacionada es tProducts y la columna relacionada principal, product_id.",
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
                  "valor": "Crear relación"
                },
                {
                  "activa": null,
                  "area": "tabla",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba a la izquierda",
                  "elegido": null,
                  "en": "Table",
                  "es": "Tabla",
                  "id": "tabla",
                  "prefijo": "Tabla:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "tSales"
                },
                {
                  "activa": null,
                  "area": "columna",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la derecha de la tabla",
                  "elegido": null,
                  "en": "Column (Foreign)",
                  "es": "Columna (externa)",
                  "id": "columna",
                  "prefijo": "Columna (externa):",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "product_id"
                },
                {
                  "activa": null,
                  "area": "relacionada",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la tabla",
                  "elegido": null,
                  "en": "Related Table",
                  "es": "Tabla relacionada",
                  "id": "tabla-relacionada",
                  "prefijo": "Tabla relacionada:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "tProducts"
                },
                {
                  "activa": null,
                  "area": "principal",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la derecha de la tabla relacionada",
                  "elegido": null,
                  "en": "Related Column (Primary)",
                  "es": "Columna relacionada (principal)",
                  "id": "columna-relacionada",
                  "prefijo": "Columna relacionada (principal):",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "product_id"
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
                    "Aceptar",
                    "Cancelar"
                  ]
                }
              ]
            },
            "tipo": "interfaz"
          }
        ],
        "id": "analisis-de-datos/excel/modelo-de-datos-y-power-pivot/claves-relaciones-y-cardinalidad/1",
        "resultado": [
          {
            "datos": {
              "app": {
                "acento": "#107c41",
                "columnas": "auto minmax(0, 1fr) minmax(0, 1fr)",
                "id": "excel-administrar-relaciones",
                "nombre": "Excel · Administrar relaciones",
                "plantilla": "\"titulo titulo titulo\" \"acciones acciones acciones\" \"estado tabla relacionada\" \"botones botones botones\""
              },
              "descripcion": "El cuadro Administrar relaciones con dos filas, las dos activas. tSales con customer_id va con tCustomers, y tSales con product_id va con tProducts.",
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
                  "valor": "Administrar relaciones"
                },
                {
                  "activa": null,
                  "area": "acciones",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "junto a la lista",
                  "elegido": null,
                  "en": "Relationship buttons",
                  "es": "Botones de relación",
                  "id": "acciones",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Nuevo…",
                    "Eliminar"
                  ]
                },
                {
                  "activa": null,
                  "area": "estado",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en la primera columna de la lista",
                  "elegido": null,
                  "en": "Status",
                  "es": "Estado",
                  "id": "estado",
                  "prefijo": "Estado",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Activo",
                    "Activo"
                  ]
                },
                {
                  "activa": null,
                  "area": "tabla",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en la segunda columna de la lista",
                  "elegido": null,
                  "en": "Table",
                  "es": "Tabla",
                  "id": "tabla",
                  "prefijo": "Tabla",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "tSales (customer_id)",
                    "tSales (product_id)"
                  ]
                },
                {
                  "activa": null,
                  "area": "relacionada",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en la tercera columna de la lista",
                  "elegido": null,
                  "en": "Related Lookup Table",
                  "es": "Tabla de búsqueda relacionada",
                  "id": "tabla-relacionada",
                  "prefijo": "Tabla de búsqueda relacionada",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "tCustomers (customer_id)",
                    "tProducts (product_id)"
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
                "value": "Pulsa Cerrar (Close) y guarda el libro. El modelo de datos tiene tres tablas y dos relaciones, las dos de uno a varios."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Así queda cada producto con sus pedidos:"
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": {
              "descripcion": "P1 tiene dos pedidos, 101 y 104. P2 tiene tres, 102, 103 y 107. P3 tiene tres, 105, 106 y 108.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "producto",
                      "resaltada": false
                    },
                    {
                      "nombre": "pedidos",
                      "resaltada": false
                    },
                    {
                      "nombre": "cuántos",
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
                        "valor": "101, 104"
                      },
                      {
                        "resaltada": false,
                        "valor": "2"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "P2"
                      },
                      {
                        "resaltada": false,
                        "valor": "102, 103, 107"
                      },
                      {
                        "resaltada": false,
                        "valor": "3"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "P3"
                      },
                      {
                        "resaltada": false,
                        "valor": "105, 106, 108"
                      },
                      {
                        "resaltada": false,
                        "valor": "3"
                      }
                    ]
                  ],
                  "nombre": "un producto, varios pedidos"
                }
              ]
            },
            "tipo": "datos"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "2 + 3 + 3 = 8. Cada pedido está una sola vez, con un solo producto."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Relacionar productos"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Di qué cardinalidad tiene cada pareja y qué tabla guarda la clave externa:"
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
                    "value": "Médicos y citas. En cada cita atiende un solo médico."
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
                    "value": "Cursos y alumnos. Un alumno puede ir a varios cursos."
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
                    "value": "Alumnos y casilleros. Cada alumno tiene un casillero, y no se comparten."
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
    "ensena": "relacion-de-uno-a-varios",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Tener el código repetido en las dos tablas. Si P1 estuviera dos veces en tProducts, un pedido de P1 tendría dos filas posibles. Excel avisa de que hay valores duplicados y no crea la relación. Busca el código repetido en tProducts, decide qué fila es la buena y deja solo esa."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/modelo-de-datos-y-power-pivot/claves-relaciones-y-cardinalidad",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Un autobús lleva a varias personas. Cada persona va en un solo autobús. Por eso el número del autobús se escribe junto a cada persona, y no al revés."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Tres autobuses. El 4 va al museo, el 7 a la playa y el 9 al centro. Tres viajeros con el número de su autobús, resaltado. Rosa va en el 7, Iván en el 7 y Sara en el 9.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "autobús",
                  "resaltada": false
                },
                {
                  "nombre": "destino",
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
                    "valor": "museo"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "7"
                  },
                  {
                    "resaltada": false,
                    "valor": "playa"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "9"
                  },
                  {
                    "resaltada": false,
                    "valor": "centro"
                  }
                ]
              ],
              "nombre": "autobuses"
            },
            {
              "columnas": [
                {
                  "nombre": "persona",
                  "resaltada": false
                },
                {
                  "nombre": "autobús",
                  "resaltada": true
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "Rosa"
                  },
                  {
                    "resaltada": true,
                    "valor": "7"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Iván"
                  },
                  {
                    "resaltada": true,
                    "valor": "7"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Sara"
                  },
                  {
                    "resaltada": true,
                    "valor": "9"
                  }
                ]
              ],
              "nombre": "viajeros"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "El 7 tiene dos viajeros, el 9 uno y el 4 ninguno. En la lista de autobuses, cada número está una sola vez."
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
            "value": "A decidir qué tabla va en cada lado de una relación."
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
            "value": "Quieres unir también los pedidos con los productos. El cuadro Crear relación pide una tabla arriba y otra abajo. ¿Cuál va en cada sitio? Con tablas nuevas no vas a tener una ficha delante que te lo diga."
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
            "value": "Quien lleva escrito el código del otro es el lado «varios», y va arriba en el cuadro."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/Excel/relationships-between-tables-in-a-data-model",
    "requiere": [
      "analisis-de-datos/excel/modelo-de-datos-y-power-pivot/definicion",
      "analisis-de-datos/excel/modelo-de-datos-y-power-pivot/clave-principal-y-clave-externa"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "P3 pasa a tener 4 pedidos y P4 tiene 0. Sigue siendo de uno a varios: cada código está una sola vez en tProducts, y cada pedido tiene un solo producto."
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
                    "value": "De uno a varios. Un médico tiene muchas citas y cada cita, un médico. La clave externa va en citas: el código del médico."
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
                    "value": "De varios a varios. Un curso tiene muchos alumnos y un alumno va a varios cursos. Hace falta una tabla en medio, inscripciones, con una fila por alumno y curso. Ella guarda las dos claves externas."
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
                    "value": "De uno a uno. La clave externa puede ir en cualquiera de las dos. Lo más sencillo es una columna casillero en la tabla de alumnos, sin otra tabla."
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
      "relación de uno a varios",
      "relaciones de uno a varios",
      "cardinalidad"
    ],
    "titulo": "Relación de uno a varios"
  },
  "analisis-de-datos/excel/modelo-de-datos-y-power-pivot/definicion": {
    "anticipa": [
      "ventana-de-power-pivot",
      "tabla-dinamica-del-modelo",
      "clave-principal"
    ],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "El pedido 106 es del cliente C1. ¿Cómo llega Excel a su país? ¿Qué columna nueva hay en Sales?"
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
                "value": "modelo de datos"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (Data Model) es un grupo de tablas unidas por relaciones y guardado dentro del libro. Una "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "relación"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (relationship) le dice a Excel qué columna de una tabla se corresponde con qué columna de otra."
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
                    "value": "Las tablas siguen en sus hojas, con las mismas columnas. El modelo guarda aparte lo que necesita de ellas."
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
                    "value": "Las dos columnas que unes deben guardar lo mismo, como el código del cliente. No hace falta que se llamen igual."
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
                    "value": "Con la relación hecha, un solo resumen puede usar columnas de las dos tablas. Lo verás en la ficha «Tabla dinámica del modelo»."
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
            "children": [
              {
                "type": "text",
                "value": "Power Pivot"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " es la parte de Excel que enseña el modelo por dentro. La abrirás en la ficha siguiente."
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
                "value": "Necesitas Excel para Windows. En Mac y en la web no se pueden crear modelos de datos: si usas uno de los dos, sigue el grupo con las figuras."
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
                        "value": "Abre ventas.xlsx y pulsa Archivo > Guardar como (Save As). Pulsa el botón para buscar una carpeta (Examinar, Browse) y elige Documentos. Escribe el nombre modelo y pulsa Guardar:"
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
                "id": "excel-guardar-como",
                "nombre": "Excel · Guardar como",
                "plantilla": "\"titulo\" \"carpeta\" \"nueva\" \"nombre\" \"tipo\" \"botones\""
              },
              "descripcion": "El cuadro Guardar como. La carpeta es Documentos y el nombre de archivo, resaltado, es modelo. El tipo es Libro de Excel (*.xlsx).",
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
                  "valor": "Guardar como"
                },
                {
                  "activa": null,
                  "area": "carpeta",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la barra de título",
                  "elegido": null,
                  "en": "Folder",
                  "es": "Carpeta",
                  "id": "carpeta",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Documentos"
                },
                {
                  "activa": null,
                  "area": "nueva",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la carpeta",
                  "elegido": null,
                  "en": "New folder",
                  "es": "Nueva carpeta",
                  "id": "nueva-carpeta",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "nombre",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en la parte baja del cuadro",
                  "elegido": null,
                  "en": "File name",
                  "es": "Nombre de archivo",
                  "id": "nombre-de-archivo",
                  "prefijo": "Nombre de archivo:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "modelo"
                },
                {
                  "activa": null,
                  "area": "tipo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del nombre de archivo",
                  "elegido": null,
                  "en": "Save as type",
                  "es": "Tipo",
                  "id": "tipo",
                  "prefijo": "Tipo:",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Libro de Excel (*.xlsx)"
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
                    "Guardar",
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
                "value": "En este grupo trabajarás siempre en modelo.xlsx, que es una copia. ventas.xlsx se queda como está. Arriba, en la barra de título, el nombre es ahora modelo.xlsx."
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
                        "value": "Busca la columna que comparten las tablas tSales y tCustomers. Es customer_id, el código del cliente:"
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
              "descripcion": "tSales, con los ocho pedidos. Sus clientes son C1, C2, C1, C3, C2, C1, C4 y C3. tCustomers, con los cinco clientes. C1 Ana, C2 Luis y C5 Eva son de Mexico, C3 Marta es de Spain y a C4 Leo le falta el país. La columna customer_id está resaltada en las dos tablas.",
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
                      "resaltada": true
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
                        "valor": "C1"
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
                        "resaltada": true,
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
                        "valor": "103"
                      },
                      {
                        "resaltada": true,
                        "valor": "C1"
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
                        "resaltada": true,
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
                        "resaltada": true,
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
                        "valor": "106"
                      },
                      {
                        "resaltada": true,
                        "valor": "C1"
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
                        "resaltada": true,
                        "valor": "C4"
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
                        "resaltada": true,
                        "valor": "C3"
                      },
                      {
                        "resaltada": false,
                        "valor": "100"
                      }
                    ]
                  ],
                  "nombre": "tSales, en la hoja Sales"
                },
                {
                  "columnas": [
                    {
                      "nombre": "customer_id",
                      "resaltada": true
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
                        "resaltada": true,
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
                        "resaltada": true,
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
                        "resaltada": true,
                        "valor": "C4"
                      },
                      {
                        "resaltada": false,
                        "valor": "Leo"
                      },
                      {
                        "resaltada": false,
                        "valor": "(vacío)"
                      }
                    ],
                    [
                      {
                        "resaltada": true,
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
                  "nombre": "tCustomers, en la hoja Customers"
                }
              ]
            },
            "tipo": "datos"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "En tSales, C1 sale tres veces, porque Ana ha hecho tres pedidos. En tCustomers, cada código está una sola vez."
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
                        "value": "En la pestaña Datos (Data) de la cinta, pulsa Relaciones (Relationships). En algunas versiones está dentro del botón Modelo de datos (Data Model). Si la cinta muestra solo iconos, deja el puntero quieto encima de cada uno y saldrá su nombre."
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
                        "value": "Se abre el cuadro Administrar relaciones (Manage Relationships), con la lista vacía. Pulsa Nuevo (New)."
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
                        "value": "En el cuadro Crear relación (Create Relationship), elige arriba tSales y su columna customer_id. Es la tabla donde el código puede repetirse."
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
                        "value": "Abajo elige tCustomers y su columna customer_id. Es la tabla donde cada código está una sola vez:"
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
                "columnas": "minmax(0, 1fr) minmax(0, 1fr)",
                "id": "excel-crear-relacion",
                "nombre": "Excel · Crear relación",
                "plantilla": "\"titulo titulo\" \"tabla columna\" \"relacionada principal\" \"botones botones\""
              },
              "descripcion": "El cuadro Crear relación. Arriba, la tabla es tSales y la columna externa, customer_id. Abajo, la tabla relacionada es tCustomers y la columna relacionada principal, customer_id. Los botones son Aceptar y Cancelar.",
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
                  "valor": "Crear relación"
                },
                {
                  "activa": null,
                  "area": "tabla",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba a la izquierda",
                  "elegido": null,
                  "en": "Table",
                  "es": "Tabla",
                  "id": "tabla",
                  "prefijo": "Tabla:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "tSales"
                },
                {
                  "activa": null,
                  "area": "columna",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la derecha de la tabla",
                  "elegido": null,
                  "en": "Column (Foreign)",
                  "es": "Columna (externa)",
                  "id": "columna",
                  "prefijo": "Columna (externa):",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "customer_id"
                },
                {
                  "activa": null,
                  "area": "relacionada",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la tabla",
                  "elegido": null,
                  "en": "Related Table",
                  "es": "Tabla relacionada",
                  "id": "tabla-relacionada",
                  "prefijo": "Tabla relacionada:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "tCustomers"
                },
                {
                  "activa": null,
                  "area": "principal",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la derecha de la tabla relacionada",
                  "elegido": null,
                  "en": "Related Column (Primary)",
                  "es": "Columna relacionada (principal)",
                  "id": "columna-relacionada",
                  "prefijo": "Columna relacionada (principal):",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "customer_id"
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
                "value": "En las listas, el nombre de la tabla puede llevar otras palabras delante, como «Tabla de hoja de cálculo:» o «Tabla del modelo de datos:». Las palabras externa y principal las explica la ficha «Clave principal y clave externa»."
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
                        "value": "Pulsa Aceptar (OK)."
                      }
                    ],
                    "tipo": "texto"
                  }
                ]
              ],
              "start": 7
            },
            "tipo": "lista"
          }
        ],
        "id": "analisis-de-datos/excel/modelo-de-datos-y-power-pivot/definicion/1",
        "resultado": [
          {
            "datos": [
              {
                "type": "text",
                "value": "La lista tiene ahora una relación:"
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": {
              "app": {
                "acento": "#107c41",
                "columnas": "auto minmax(0, 1fr) minmax(0, 1fr)",
                "id": "excel-administrar-relaciones",
                "nombre": "Excel · Administrar relaciones",
                "plantilla": "\"titulo titulo titulo\" \"acciones acciones acciones\" \"estado tabla relacionada\" \"botones botones botones\""
              },
              "descripcion": "El cuadro Administrar relaciones con una fila. El estado es Activo, la tabla es tSales con customer_id y la tabla de búsqueda relacionada es tCustomers con customer_id.",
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
                  "valor": "Administrar relaciones"
                },
                {
                  "activa": null,
                  "area": "acciones",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "junto a la lista",
                  "elegido": null,
                  "en": "Relationship buttons",
                  "es": "Botones de relación",
                  "id": "acciones",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Nuevo…",
                    "Eliminar"
                  ]
                },
                {
                  "activa": null,
                  "area": "estado",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en la primera columna de la lista",
                  "elegido": null,
                  "en": "Status",
                  "es": "Estado",
                  "id": "estado",
                  "prefijo": "Estado",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Activo"
                  ]
                },
                {
                  "activa": null,
                  "area": "tabla",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en la segunda columna de la lista",
                  "elegido": null,
                  "en": "Table",
                  "es": "Tabla",
                  "id": "tabla",
                  "prefijo": "Tabla",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "tSales (customer_id)"
                  ]
                },
                {
                  "activa": null,
                  "area": "relacionada",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en la tercera columna de la lista",
                  "elegido": null,
                  "en": "Related Lookup Table",
                  "es": "Tabla de búsqueda relacionada",
                  "id": "tabla-relacionada",
                  "prefijo": "Tabla de búsqueda relacionada",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "tCustomers (customer_id)"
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
                "value": "Activo (Active) quiere decir que Excel la usa. Pulsa Cerrar (Close) y guarda el libro."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "El modelo de datos tiene ya dos tablas y una relación. Las hojas Sales y Customers siguen igual, sin columnas nuevas."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Crear modelo"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Un gimnasio tiene dos tablas:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Cuatro visitas. Lunes, socio 3, 45 minutos. Lunes, socio 8, 30 minutos. Martes, socio 3, 60 minutos. Jueves, socio 5, 50 minutos. Tres socios. El 3 y el 5 tienen el plan básico y el 8, el completo.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "día",
                  "resaltada": false
                },
                {
                  "nombre": "socio",
                  "resaltada": false
                },
                {
                  "nombre": "minutos",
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
                    "valor": "3"
                  },
                  {
                    "resaltada": false,
                    "valor": "45"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "lunes"
                  },
                  {
                    "resaltada": false,
                    "valor": "8"
                  },
                  {
                    "resaltada": false,
                    "valor": "30"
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
                    "valor": "60"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "jueves"
                  },
                  {
                    "resaltada": false,
                    "valor": "5"
                  },
                  {
                    "resaltada": false,
                    "valor": "50"
                  }
                ]
              ],
              "nombre": "visitas"
            },
            {
              "columnas": [
                {
                  "nombre": "socio",
                  "resaltada": false
                },
                {
                  "nombre": "plan",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "3"
                  },
                  {
                    "resaltada": false,
                    "valor": "básico"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "5"
                  },
                  {
                    "resaltada": false,
                    "valor": "básico"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "8"
                  },
                  {
                    "resaltada": false,
                    "valor": "completo"
                  }
                ]
              ],
              "nombre": "socios"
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
                    "value": "¿Qué columna une las dos tablas?"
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
                    "value": "¿Qué tabla eliges arriba en el cuadro Crear relación y cuál abajo?"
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
                    "value": "Sigue la relación a mano: ¿cuántos minutos suma cada plan?"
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
    "ensena": "modelo-de-datos",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Encontrar el botón Relaciones apagado, en gris. Pasa cuando el libro no tiene al menos dos tablas de Excel. Un rango con encabezados y colores no cuenta como tabla. Haz clic dentro de los datos, pulsa Ctrl+T y ponle un nombre, como en la ficha «Tablas de Excel»."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/modelo-de-datos-y-power-pivot/definicion",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En una biblioteca, cada préstamo se anota solo con el número de socio. El barrio no se copia en cada préstamo: está una vez, en la lista de socios. ¿En qué barrio vive quien se llevó «Mapas»? Sigues el 12 hasta esa lista."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Tres préstamos. El faro, socio 12. Cocina fácil, socio 7. Mapas, socio 12. En la lista de socios, el 7 es de Norte y el 12 de Sur. Están resaltados el préstamo de Mapas y el socio 12.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "libro",
                  "resaltada": false
                },
                {
                  "nombre": "socio",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "El faro"
                  },
                  {
                    "resaltada": false,
                    "valor": "12"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Cocina fácil"
                  },
                  {
                    "resaltada": false,
                    "valor": "7"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "Mapas"
                  },
                  {
                    "resaltada": true,
                    "valor": "12"
                  }
                ]
              ],
              "nombre": "préstamos"
            },
            {
              "columnas": [
                {
                  "nombre": "socio",
                  "resaltada": false
                },
                {
                  "nombre": "barrio",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "7"
                  },
                  {
                    "resaltada": false,
                    "valor": "Norte"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "12"
                  },
                  {
                    "resaltada": true,
                    "valor": "Sur"
                  }
                ]
              ],
              "nombre": "socios"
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
            "value": "A unir dos tablas del libro sin copiar columnas de una en otra."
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
            "value": "Quieres saber cuánto se pidió en cada país. El importe de cada pedido está en la hoja de ventas (Sales). El país de cada cliente está en otra, la hoja de clientes (Customers)."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Podrías copiar el país al lado de cada pedido con una búsqueda. Después querrás también el nombre, y luego la categoría del producto. Por cada pregunta, otra columna copiada."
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
            "value": "Cada dato vive en un solo sitio. Si Ana cambia de país, corriges una celda, no tres."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Antes de unir dos tablas, di en voz alta qué columna comparten."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/Excel/create-a-relationship-between-tables-in-excel",
    "requiere": [
      "analisis-de-datos/excel/tablas-de-excel/definicion",
      "analisis-de-datos/excel/xlookup-y-xmatch/definicion"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Toma el C1 del pedido y lo busca en la columna customer_id de tCustomers. Encuentra la fila de Ana, que dice Mexico. En Sales no hay ninguna columna nueva."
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
                    "value": "La columna socio."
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
                    "value": "Arriba, visitas, porque el 3 sale dos veces. Abajo, socios, donde cada número está una sola vez."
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
                    "value": "El plan básico suma 155: los 45 y 60 del socio 3 y los 50 del socio 5. El completo suma 30."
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
      "modelo de datos",
      "modelos de datos"
    ],
    "titulo": "Modelo de datos y Power Pivot"
  },
  "analisis-de-datos/excel/modelo-de-datos-y-power-pivot/esquema-estrella": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Alguien saca las categorías a otra tabla, tCategories, y la une con tProducts:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Tres tablas en fila. tCategories está unida a tProducts, y tProducts a tSales. No hay línea entre tCategories y tSales.",
          "pasos": [
            {
              "entradas": [],
              "nodos": [
                {
                  "rotulo": "tCategories"
                }
              ]
            },
            {
              "entradas": [
                {
                  "desde": "tCategories",
                  "hasta": "tProducts",
                  "rotulo": ""
                }
              ],
              "nodos": [
                {
                  "rotulo": "tProducts"
                }
              ]
            },
            {
              "entradas": [
                {
                  "desde": "tProducts",
                  "hasta": "tSales",
                  "rotulo": ""
                }
              ],
              "nodos": [
                {
                  "rotulo": "tSales"
                }
              ]
            }
          ],
          "raices": [],
          "relaciones": [
            "tCategories → tProducts",
            "tProducts → tSales"
          ],
          "tipo": "flujo"
        },
        "tipo": "diagrama"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "tCustomers sigue unida a tSales, como antes."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Qué reglas se rompen? ¿Cómo lo arreglas?"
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
            "value": "En un "
          },
          {
            "children": [
              {
                "type": "text",
                "value": "esquema en estrella"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (star schema) hay una tabla de hechos en el centro y las tablas de dimensiones alrededor, como las puntas de una estrella. Cumple tres reglas:"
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
                    "value": "Cada dimensión se une directamente con la tabla de hechos."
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
                    "value": "Las dimensiones no se unen entre sí."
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
                    "value": "Todo lo que describe una misma cosa está en una sola tabla."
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
            "value": "Cada línea es una relación de uno a varios, con el «uno» en la dimensión."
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
                        "value": "En modelo.xlsx, pulsa Power Pivot > Administrar (Manage). En la pestaña Inicio (Home) de la ventana, pulsa Vista de diagrama (Diagram View). Verás tres cajas y dos líneas, las de las fichas anteriores."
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
                        "value": "Arrastra la caja tSales por su título hasta el centro. Pon tCustomers a un lado y tProducts al otro. El sitio de las cajas no cambia ningún cálculo: sirve para leer mejor el dibujo."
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
        "id": "analisis-de-datos/excel/modelo-de-datos-y-power-pivot/esquema-estrella/1",
        "resultado": [
          {
            "datos": {
              "app": {
                "acento": "#107c41",
                "columnas": "minmax(0, 1fr)",
                "id": "excel-power-pivot",
                "nombre": "Excel · ventana de Power Pivot",
                "plantilla": "\"titulo\" \"cinta\" \"boton\" \"lista\" \"formula\" \"vista\" \"calculo\" \"diagrama\" \"tablas\" \"estado\""
              },
              "descripcion": "La vista de diagrama. En el centro, tSales. A la izquierda, tCustomers, unida por customer_id. A la derecha, tProducts, unida por product_id. Cada línea tiene un 1 junto a la dimensión, un asterisco junto a tSales y una flecha que apunta a tSales. No hay línea entre tCustomers y tProducts.",
              "hoja": null,
              "modelo": {
                "relaciones": [
                  {
                    "a": {
                      "columna": "customer_id",
                      "tabla": "tCustomers"
                    },
                    "de": {
                      "columna": "customer_id",
                      "tabla": "tSales"
                    }
                  },
                  {
                    "a": {
                      "columna": "product_id",
                      "tabla": "tProducts"
                    },
                    "de": {
                      "columna": "product_id",
                      "tabla": "tSales"
                    }
                  }
                ],
                "tablas": [
                  {
                    "columnas": [
                      "customer_id",
                      "name",
                      "country"
                    ],
                    "nombre": "tCustomers"
                  },
                  {
                    "columnas": [
                      "product_id",
                      "product_name",
                      "category"
                    ],
                    "nombre": "tProducts"
                  },
                  {
                    "columnas": [
                      "order_id",
                      "order_date",
                      "customer_id",
                      "product_id",
                      "amount"
                    ],
                    "nombre": "tSales"
                  }
                ]
              },
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba de la ventana",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Power Pivot para Excel"
                },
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
                    "Diseñar",
                    "Avanzadas"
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
                  "valor": "Vista de diagrama"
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
                  "en": "Button list",
                  "es": "Lista del botón",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la cinta, encima de los datos",
                  "elegido": null,
                  "en": "Formula Bar",
                  "es": "Barra de fórmulas",
                  "id": "barra-de-formulas",
                  "prefijo": "fx",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "vista",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en el centro de la ventana",
                  "elegido": null,
                  "en": "Data View",
                  "es": "Vista de datos",
                  "id": "datos",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": true,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "calculo",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de los datos",
                  "elegido": null,
                  "en": "Calculation Area",
                  "es": "Área de cálculo",
                  "id": "area-de-calculo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "diagrama",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": true,
                  "donde": "en el centro de la ventana",
                  "elegido": null,
                  "en": "Diagram View",
                  "es": "Vista de diagrama",
                  "id": "diagrama",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "tablas",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de los datos",
                  "elegido": null,
                  "en": "Table tabs",
                  "es": "Pestañas de las tablas",
                  "id": "tablas",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "estado",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "abajo de la ventana",
                  "elegido": null,
                  "en": "Status Bar",
                  "es": "Barra de estado",
                  "id": "estado",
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
            "datos": [
              {
                "type": "text",
                "value": "Comprueba las tres reglas en el dibujo:"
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
                        "value": "De tCustomers y de tProducts sale una línea que llega a tSales."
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
                        "value": "No hay ninguna línea entre tCustomers y tProducts."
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
                        "value": "El nombre y el país (country) están en tCustomers. El nombre del producto y su categoría (category) están en tProducts."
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
                "value": "Las tres se cumplen: es una estrella, de momento con dos puntas. La ficha siguiente le añade la tercera."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Cierra la ventana de Power Pivot y guarda el libro."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Diseñar ventas"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una escuela tiene cuatro tablas:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Cuatro tablas. notas tiene nota, alumno y tema. alumnos tiene alumno, nombre y grupo. temas tiene tema y título. tutores tiene grupo y tutor.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "tabla",
                  "resaltada": false
                },
                {
                  "nombre": "columnas",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "notas"
                  },
                  {
                    "resaltada": false,
                    "valor": "nota, alumno, tema"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "alumnos"
                  },
                  {
                    "resaltada": false,
                    "valor": "alumno, nombre, grupo"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "temas"
                  },
                  {
                    "resaltada": false,
                    "valor": "tema, título"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "tutores"
                  },
                  {
                    "resaltada": false,
                    "valor": "grupo, tutor"
                  }
                ]
              ],
              "nombre": "columnas de cada tabla"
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
                    "value": "¿Qué tabla va en el centro?"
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
                    "value": "¿Qué dos relaciones creas con ella, y por qué columnas?"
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
                    "value": "tutores solo se puede unir con alumnos, por el grupo. ¿Qué haces para que quede una estrella?"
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
    "ensena": "esquema-en-estrella",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Querer unir tCustomers con tProducts para saber qué pide cada cliente. No comparten ninguna columna, y no hace falta. Quien sabe qué cliente pidió qué producto es el pedido: el 105 lleva el código C2 y el código P3. Los dos se cruzan en el centro."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/modelo-de-datos-y-power-pivot/esquema-estrella",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En un pueblo, todas las calles llegan a la plaza. Para ir de la escuela al mercado, pasas por la plaza. No hay más caminos, así que nadie se pierde."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "La escuela, el mercado y la estación. De cada sitio sale una calle que llega a la plaza. No hay calles entre los otros tres.",
          "pasos": [
            {
              "entradas": [],
              "nodos": [
                {
                  "rotulo": "escuela"
                },
                {
                  "rotulo": "mercado"
                },
                {
                  "rotulo": "estación"
                }
              ]
            },
            {
              "entradas": [
                {
                  "desde": "escuela",
                  "hasta": "plaza",
                  "rotulo": ""
                },
                {
                  "desde": "mercado",
                  "hasta": "plaza",
                  "rotulo": ""
                },
                {
                  "desde": "estación",
                  "hasta": "plaza",
                  "rotulo": ""
                }
              ],
              "nodos": [
                {
                  "rotulo": "plaza"
                }
              ]
            }
          ],
          "raices": [],
          "relaciones": [
            "escuela → plaza",
            "mercado → plaza",
            "estación → plaza"
          ],
          "tipo": "flujo"
        },
        "tipo": "diagrama"
      }
    ],
    "nota": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En la vista de diagrama también se crean relaciones con el ratón. La de los productos ya existe, pero podrías haberla hecho así: arrastrar product_id desde la caja de tSales y soltarlo sobre product_id de tProducts."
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
            "value": "A organizar las tablas de un modelo alrededor de una sola tabla central."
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
            "value": "Tu modelo crece: pedidos, clientes, productos y pronto fechas. Si unes cada tabla con cualquier otra, acabas con una maraña de líneas. Para saber de dónde sale un número tienes que seguirlas una a una."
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
            "value": "Si una línea no toca la tabla del centro, revísala."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Un dato más sobre algo que ya tienes es otra columna en su tabla. Algo nuevo es otra punta."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://learn.microsoft.com/power-bi/guidance/star-schema",
    "requiere": [
      "analisis-de-datos/excel/modelo-de-datos-y-power-pivot/ventana-de-power-pivot",
      "analisis-de-datos/excel/modelo-de-datos-y-power-pivot/tablas-de-hechos-y-de-dimensiones"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Las tres. tCategories no se une con la tabla de hechos, se une con otra dimensión, y lo que describe un producto está repartido en dos tablas. Se arregla escribiendo la categoría en una columna de tProducts, como ahora."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "A ese dibujo, con puntas que se dividen otra vez, se lo llama copo de nieve (snowflake). Excel lo admite, pero cuesta más leerlo."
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
                    "value": "notas. Cada fila es algo que pasó: un alumno sacó una nota en un tema."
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
                    "value": "Con alumnos, por la columna alumno. Con temas, por la columna tema."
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
                    "value": "Unir tutores con alumnos rompería las reglas. Añade a alumnos una columna con el tutor de su grupo, y deja tutores fuera del modelo:"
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
            "id": "excel-power-pivot",
            "nombre": "Excel · ventana de Power Pivot",
            "plantilla": "\"titulo\" \"cinta\" \"boton\" \"lista\" \"formula\" \"vista\" \"calculo\" \"diagrama\" \"tablas\" \"estado\""
          },
          "descripcion": "La vista de diagrama con notas en el centro. A la izquierda, alumnos, con alumno, nombre, grupo y tutor, unida por alumno. A la derecha, temas, con tema y título, unida por tema.",
          "hoja": null,
          "modelo": {
            "relaciones": [
              {
                "a": {
                  "columna": "alumno",
                  "tabla": "alumnos"
                },
                "de": {
                  "columna": "alumno",
                  "tabla": "notas"
                }
              },
              {
                "a": {
                  "columna": "tema",
                  "tabla": "temas"
                },
                "de": {
                  "columna": "tema",
                  "tabla": "notas"
                }
              }
            ],
            "tablas": [
              {
                "columnas": [
                  "alumno",
                  "nombre",
                  "grupo",
                  "tutor"
                ],
                "nombre": "alumnos"
              },
              {
                "columnas": [
                  "tema",
                  "título"
                ],
                "nombre": "temas"
              },
              {
                "columnas": [
                  "nota",
                  "alumno",
                  "tema"
                ],
                "nombre": "notas"
              }
            ]
          },
          "zonas": [
            {
              "activa": null,
              "area": "titulo",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "arriba de la ventana",
              "elegido": null,
              "en": "Title Bar",
              "es": "Barra de título",
              "id": "barra-de-titulo",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": "Power Pivot para Excel"
            },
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
                "Diseñar",
                "Avanzadas"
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
              "valor": "Vista de diagrama"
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
              "en": "Button list",
              "es": "Lista del botón",
              "id": "lista",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": null
            },
            {
              "activa": null,
              "area": "formula",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo de la cinta, encima de los datos",
              "elegido": null,
              "en": "Formula Bar",
              "es": "Barra de fórmulas",
              "id": "barra-de-formulas",
              "prefijo": "fx",
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": null
            },
            {
              "activa": null,
              "area": "vista",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "en el centro de la ventana",
              "elegido": null,
              "en": "Data View",
              "es": "Vista de datos",
              "id": "datos",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": true,
              "valor": null
            },
            {
              "activa": null,
              "area": "calculo",
              "boton": null,
              "columna": true,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo de los datos",
              "elegido": null,
              "en": "Calculation Area",
              "es": "Área de cálculo",
              "id": "area-de-calculo",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": null
            },
            {
              "activa": null,
              "area": "diagrama",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": true,
              "donde": "en el centro de la ventana",
              "elegido": null,
              "en": "Diagram View",
              "es": "Vista de diagrama",
              "id": "diagrama",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": true,
              "sinTipos": false,
              "valor": null
            },
            {
              "activa": null,
              "area": "tablas",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo de los datos",
              "elegido": null,
              "en": "Table tabs",
              "es": "Pestañas de las tablas",
              "id": "tablas",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": null
            },
            {
              "activa": null,
              "area": "estado",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "abajo de la ventana",
              "elegido": null,
              "en": "Status Bar",
              "es": "Barra de estado",
              "id": "estado",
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
    "terminos": [
      "esquema en estrella",
      "esquemas en estrella",
      "esquema estrella"
    ],
    "titulo": "Esquema en estrella"
  },
  "analisis-de-datos/excel/modelo-de-datos-y-power-pivot/pivot-desde-el-modelo": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Imagina, sin tocar la hoja, que quitas country y marcas category (categoría), de tProducts. ¿Qué grupos salen y cuánto suma cada uno? Estos son los importes por producto:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "P1 es de Electronics y suma 500. P2 es de Electronics y suma 1200. P3 es de Accessories y suma 400.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "producto",
                  "resaltada": false
                },
                {
                  "nombre": "category",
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
                    "valor": "P1"
                  },
                  {
                    "resaltada": false,
                    "valor": "Electronics"
                  },
                  {
                    "resaltada": false,
                    "valor": "500"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "P2"
                  },
                  {
                    "resaltada": false,
                    "valor": "Electronics"
                  },
                  {
                    "resaltada": false,
                    "valor": "1200"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "P3"
                  },
                  {
                    "resaltada": false,
                    "valor": "Accessories"
                  },
                  {
                    "resaltada": false,
                    "valor": "400"
                  }
                ]
              ],
              "nombre": "importes por producto"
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
                "value": "tabla dinámica del modelo"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " lee todo el modelo de datos en lugar de una sola tabla. Su panel muestra todas las tablas, y puedes usar columnas de cualquiera de ellas."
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
                    "value": "Para agrupar, usa columnas de las tablas de dimensiones."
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
                    "value": "Para sumar o contar, usa columnas de la tabla de hechos."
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
            "value": "Excel sigue las relaciones: por cada pedido, toma su customer_id, busca al cliente en tCustomers y suma el importe en el grupo de su país."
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
                        "value": "En modelo.xlsx, haz clic en la hoja de ventas (Sales). En la pestaña Insertar (Insert), pulsa la flecha de Tabla dinámica y elige Del modelo de datos (From Data Model):"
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
              "descripcion": "La pestaña Insertar elegida en la cinta. Debajo, resaltados, el botón Tabla dinámica y su lista, con la opción Del modelo de datos elegida.",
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
                  "elegido": "Insertar",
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
                  "valor": "Tabla dinámica ▾"
                },
                {
                  "activa": null,
                  "area": "lista",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del botón, al pulsarlo",
                  "elegido": "Del modelo de datos",
                  "en": "Drop-down list",
                  "es": "Lista desplegable",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "De una tabla o rango",
                    "Del modelo de datos"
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
                "value": "Las palabras cambian un poco con la versión. Si tu botón no tiene flecha, púlsalo. En el cuadro que se abre, elige la opción de leer el modelo (Usar el modelo de datos de este libro, Use this workbook's Data Model)."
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
                        "value": "Elige que el resumen vaya a una hoja nueva (Nueva hoja de cálculo, New Worksheet) y confirma (Aceptar, OK). Haz doble clic en la pestaña de la hoja nueva, escribe Países y pulsa Entrar."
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
                        "value": "En el panel Campos de tabla dinámica (PivotTable Fields), cada tabla tiene un triángulo. Púlsalo para ver sus columnas. Si falta alguna tabla, haz clic en Todos (All), arriba en el panel."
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
                        "value": "En tCustomers, marca el cuadrito de country (país). En tSales, marca el de amount (importe). Baja por la lista para encontrarlos:"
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
                "columnas": "minmax(0, 1fr) minmax(0, 1fr)",
                "id": "excel-campos-de-tabla-dinamica",
                "nombre": "Excel · panel Campos de tabla dinámica",
                "plantilla": "\"titulo titulo\" \"pestanas pestanas\" \"campos campos\" \"filtros columnas\" \"filas valores\""
              },
              "descripcion": "El panel Campos de tabla dinámica con la pestaña Todos elegida. tCalendar y tProducts están cerradas. En tCustomers está marcado country y en tSales, amount. Abajo, Filas tiene country y Valores tiene Suma de amount.",
              "hoja": null,
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba del panel",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Campos de tabla dinámica"
                },
                {
                  "activa": null,
                  "area": "pestanas",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la barra de título",
                  "elegido": "Todos",
                  "en": "Pane tabs",
                  "es": "Pestañas del panel",
                  "id": "pestanas-del-panel",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Activo",
                    "Todos"
                  ]
                },
                {
                  "activa": null,
                  "area": "campos",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la barra de título, con un cuadrito por campo",
                  "elegido": null,
                  "en": "Field List",
                  "es": "Lista de campos",
                  "id": "campos",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "▸ tCalendar",
                    "▾ tCustomers",
                    "☐ customer_id",
                    "☐ name",
                    "☑ country",
                    "▸ tProducts",
                    "▾ tSales",
                    "☐ customer_id",
                    "☑ amount"
                  ]
                },
                {
                  "activa": null,
                  "area": "filtros",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "abajo del panel, arriba a la izquierda",
                  "elegido": null,
                  "en": "Filters",
                  "es": "Filtros",
                  "id": "filtros",
                  "prefijo": "Filtros",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": ""
                },
                {
                  "activa": null,
                  "area": "columnas",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la derecha de Filtros",
                  "elegido": null,
                  "en": "Columns",
                  "es": "Columnas",
                  "id": "columnas",
                  "prefijo": "Columnas",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": ""
                },
                {
                  "activa": null,
                  "area": "filas",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de Filtros",
                  "elegido": null,
                  "en": "Rows",
                  "es": "Filas",
                  "id": "filas",
                  "prefijo": "Filas",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "country"
                },
                {
                  "activa": null,
                  "area": "valores",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de Columnas",
                  "elegido": null,
                  "en": "Values",
                  "es": "Valores",
                  "id": "valores",
                  "prefijo": "Valores",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "Suma de amount"
                }
              ]
            },
            "tipo": "interfaz"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "La figura muestra solo dos columnas de tSales."
              }
            ],
            "tipo": "texto"
          }
        ],
        "id": "analisis-de-datos/excel/modelo-de-datos-y-power-pivot/pivot-desde-el-modelo/1",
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
              "descripcion": "La hoja Países con la tabla dinámica en A3:B7. Mexico suma 1400, Spain 400 y (en blanco) 300. El total general es 2100.",
              "hoja": {
                "columns": [
                  "A",
                  "B"
                ],
                "dinamica": "A3:B7",
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Países",
                "propuesta": null,
                "relleno": null,
                "rows": [
                  {
                    "cells": [
                      {
                        "dinamica": "encabezado",
                        "filtrada": false,
                        "lista": true,
                        "propuesta": false,
                        "ref": "A3",
                        "selected": false,
                        "tabla": null,
                        "value": "Etiquetas de fila"
                      },
                      {
                        "dinamica": "encabezado",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": null,
                        "value": "Suma de amount"
                      }
                    ],
                    "fija": false,
                    "number": 3
                  },
                  {
                    "cells": [
                      {
                        "dinamica": "rotulo",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A4",
                        "selected": true,
                        "tabla": null,
                        "value": "Mexico"
                      },
                      {
                        "dinamica": "valor",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
                        "selected": false,
                        "tabla": null,
                        "value": "1400"
                      }
                    ],
                    "fija": false,
                    "number": 4
                  },
                  {
                    "cells": [
                      {
                        "dinamica": "rotulo",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A5",
                        "selected": false,
                        "tabla": null,
                        "value": "Spain"
                      },
                      {
                        "dinamica": "valor",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B5",
                        "selected": false,
                        "tabla": null,
                        "value": "400"
                      }
                    ],
                    "fija": false,
                    "number": 5
                  },
                  {
                    "cells": [
                      {
                        "dinamica": "rotulo",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A6",
                        "selected": false,
                        "tabla": null,
                        "value": "(en blanco)"
                      },
                      {
                        "dinamica": "valor",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B6",
                        "selected": false,
                        "tabla": null,
                        "value": "300"
                      }
                    ],
                    "fija": false,
                    "number": 6
                  },
                  {
                    "cells": [
                      {
                        "dinamica": "total",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A7",
                        "selected": false,
                        "tabla": null,
                        "value": "Total general"
                      },
                      {
                        "dinamica": "total",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B7",
                        "selected": false,
                        "tabla": null,
                        "value": "2100"
                      }
                    ],
                    "fija": false,
                    "number": 7
                  }
                ],
                "selection": "A4",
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
                  "valor": "modelo.xlsx - Excel"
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
                  "valor": "A4"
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
                  "valor": "Mexico"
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
                  "activa": "Países",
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
                    "Países",
                    "Sales",
                    "Calendar",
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
                "value": "Estos son los importes que Excel ha juntado:"
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": {
              "descripcion": "Ana, de Mexico, suma 1000. Luis, de Mexico, 400. Eva, de Mexico, 0. Marta, de Spain, 400. Leo, sin país, 300.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "cliente",
                      "resaltada": false
                    },
                    {
                      "nombre": "país",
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
                        "valor": "Ana"
                      },
                      {
                        "resaltada": false,
                        "valor": "Mexico"
                      },
                      {
                        "resaltada": false,
                        "valor": "1000"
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
                      },
                      {
                        "resaltada": false,
                        "valor": "400"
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
                      },
                      {
                        "resaltada": false,
                        "valor": "0"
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
                      },
                      {
                        "resaltada": false,
                        "valor": "400"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "Leo"
                      },
                      {
                        "resaltada": false,
                        "valor": "(vacío)"
                      },
                      {
                        "resaltada": false,
                        "valor": "300"
                      }
                    ]
                  ],
                  "nombre": "importes por cliente"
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
                        "value": "Mexico suma 1400: los 1000 de Ana y los 400 de Luis. Eva no ha pedido nada."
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
                        "value": "(en blanco) reúne los importes que no tienen país: el pedido de Leo. Ahí iría también un pedido con un código que no estuviera en tCustomers. Esta fila puede salir arriba o abajo, según la versión."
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
                        "value": "Están los ocho pedidos, con cualquier estado: completados, pendientes y cancelados."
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
                "value": "No has copiado ninguna columna ni has escrito ninguna fórmula. Eso sí, el resumen no cambia solo cuando corriges una hoja. Haz clic con el botón derecho en él y elige Actualizar (Refresh), como en la ficha «Actualizar y cambiar origen»."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Guarda el libro: la ficha siguiente usa la hoja Países."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Ventas por país"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una biblioteca tiene estas dos tablas, unidas por la columna socio. Haces una tabla dinámica del modelo con barrio en Filas y la suma de días en Valores."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Cuatro préstamos. Socio 7, 12 días. Socio 12, 14 días. Socio 7, 8 días. Socio 30, 5 días. Tres socios. El 7 es de Norte, el 12 de Sur y el 15 de Norte. El 30 no está en la lista de socios.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "socio",
                  "resaltada": false
                },
                {
                  "nombre": "días",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "7"
                  },
                  {
                    "resaltada": false,
                    "valor": "12"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "12"
                  },
                  {
                    "resaltada": false,
                    "valor": "14"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "7"
                  },
                  {
                    "resaltada": false,
                    "valor": "8"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "30"
                  },
                  {
                    "resaltada": false,
                    "valor": "5"
                  }
                ]
              ],
              "nombre": "préstamos"
            },
            {
              "columnas": [
                {
                  "nombre": "socio",
                  "resaltada": false
                },
                {
                  "nombre": "barrio",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "7"
                  },
                  {
                    "resaltada": false,
                    "valor": "Norte"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "12"
                  },
                  {
                    "resaltada": false,
                    "valor": "Sur"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "15"
                  },
                  {
                    "resaltada": false,
                    "valor": "Norte"
                  }
                ]
              ],
              "nombre": "socios"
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
                    "value": "¿Cuánto sale en Norte y en Sur?"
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
                    "value": "El socio 30 no está en la tabla de socios. ¿Dónde van sus 5 días?"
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
                    "value": "¿Cuánto vale el total general? ¿Qué aporta el socio 15?"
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
    "ensena": "tabla-dinamica-del-modelo",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Usar dos tablas que no están unidas. Excel no sabe qué pedido va con qué país y pone el total entero en todas las filas:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Sin la relación, Mexico, Spain y (en blanco) muestran 2100 cada uno. Con la relación, muestran 1400, 400 y 300. La columna sin unir está resaltada.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "país",
                  "resaltada": false
                },
                {
                  "nombre": "sin unir",
                  "resaltada": true
                },
                {
                  "nombre": "unidas",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "Mexico"
                  },
                  {
                    "resaltada": true,
                    "valor": "2100"
                  },
                  {
                    "resaltada": false,
                    "valor": "1400"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "Spain"
                  },
                  {
                    "resaltada": true,
                    "valor": "2100"
                  },
                  {
                    "resaltada": false,
                    "valor": "400"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "(en blanco)"
                  },
                  {
                    "resaltada": true,
                    "valor": "2100"
                  },
                  {
                    "resaltada": false,
                    "valor": "300"
                  }
                ]
              ],
              "nombre": "suma de amount"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "El panel suele avisar de que pueden hacer falta relaciones entre tablas. Si ves el mismo número repetido en todas las filas, crea la relación que falta en Datos > Relaciones."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/modelo-de-datos-y-power-pivot/pivot-desde-el-modelo",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En un restaurante, cada silla tiene un número. En la caja queda desde qué silla se pagó y cuánto. En el plano de la sala está en qué mesa va cada silla. Para saber cuánto dejó cada mesa hacen falta las dos listas."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "La caja tiene cuatro pagos. Silla 1, 10. Silla 2, 15. Silla 1, 5. Silla 3, 20. En el plano, las sillas 1 y 3 van en la mesa A y la 2 en la B. El resumen por mesa da 35 para la A y 15 para la B.",
          "operacion": "buscar la mesa de cada silla y sumar los importes de cada mesa",
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "silla",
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
                    "valor": "1"
                  },
                  {
                    "resaltada": false,
                    "valor": "10"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "2"
                  },
                  {
                    "resaltada": false,
                    "valor": "15"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "1"
                  },
                  {
                    "resaltada": false,
                    "valor": "5"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "3"
                  },
                  {
                    "resaltada": false,
                    "valor": "20"
                  }
                ]
              ],
              "nombre": "caja"
            },
            {
              "columnas": [
                {
                  "nombre": "silla",
                  "resaltada": false
                },
                {
                  "nombre": "mesa",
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
                    "valor": "A"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "2"
                  },
                  {
                    "resaltada": false,
                    "valor": "B"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "3"
                  },
                  {
                    "resaltada": false,
                    "valor": "A"
                  }
                ]
              ],
              "nombre": "plano"
            },
            {
              "columnas": [
                {
                  "nombre": "mesa",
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
                    "valor": "A"
                  },
                  {
                    "resaltada": false,
                    "valor": "35"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "B"
                  },
                  {
                    "resaltada": false,
                    "valor": "15"
                  }
                ]
              ],
              "nombre": "por mesa"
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
            "value": "También puedes empezar por una sola tabla. En el cuadro Tabla dinámica de una tabla o rango, marca el cuadrito Agregar estos datos al Modelo de datos (Add this data to the Data Model). La tabla entra en el modelo y el resumen puede usar las demás."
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
            "value": "A hacer un resumen que usa columnas de varias tablas a la vez."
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
            "value": "La pregunta sigue pendiente: ¿cuánto se pidió en cada país? El importe está en tSales y el país, en tCustomers. Una tabla dinámica normal lee una sola tabla, así que no puede contestar."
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
            "value": "Los nombres vienen de las puntas de la estrella. Los números vienen del centro."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Todas las filas dicen lo mismo? Mira el diagrama: falta una línea."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-ES/Excel/use-multiple-tables-to-create-a-pivottable-in-excel",
    "requiere": [
      "analisis-de-datos/excel/tablas-dinamicas/definicion",
      "analisis-de-datos/excel/tablas-dinamicas/actualizar-y-cambiar-origen",
      "analisis-de-datos/excel/modelo-de-datos-y-power-pivot/esquema-estrella"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Dos grupos. Electronics suma 1700, que es 500 + 1200, y Accessories, 400. El total general sigue siendo 2100, porque son los mismos pedidos separados de otra manera."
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
                    "value": "Norte, 20: los dos préstamos del socio 7, 12 + 8. Sur, 14."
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
                    "value": "En una fila (en blanco), porque Excel no encuentra su barrio."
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
                    "value": "Son 39 días: 20 + 14 + 5. El socio 15 no aporta nada, porque no tiene préstamos."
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
      "tabla dinámica del modelo"
    ],
    "titulo": "Tabla dinámica del modelo"
  },
  "analisis-de-datos/excel/modelo-de-datos-y-power-pivot/recuento-distinto": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Imagina, sin tocar la hoja, que cambias country por category (categoría), de tProducts. ¿Cuántos clientes salen en cada categoría y en el total?"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Ocho pedidos. En Electronics, el 101 de C1, el 102 de C2, el 103 de C1, el 104 de C3 y el 107 de C4. En Accessories, el 105 de C2, el 106 de C1 y el 108 de C3.",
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
                  "nombre": "category",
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
                    "valor": "Electronics"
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
                    "valor": "Electronics"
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
                    "valor": "Electronics"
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
                    "valor": "Electronics"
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
                    "valor": "Accessories"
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
                    "valor": "Accessories"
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
                    "valor": "Electronics"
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
                    "valor": "Accessories"
                  }
                ]
              ],
              "nombre": "pedidos con su categoría"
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
                "value": "Recuento distinto"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (Distinct Count) es una de las cuentas del área Valores. Dice cuántos valores diferentes tiene un campo en cada grupo."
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
                    "value": "Solo funciona en una tabla dinámica del modelo."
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
                    "value": "Si hay celdas vacías, el vacío cuenta como un valor más."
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
                    "value": "El total general no suma las filas. Cuenta otra vez, con todos los datos juntos."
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
            "datos": [
              {
                "type": "text",
                "value": "Empieza en la hoja Países de modelo.xlsx, la de la ficha «Tabla dinámica del modelo». Tiene country (país) en Filas."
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
                        "value": "En el panel Campos de tabla dinámica (PivotTable Fields), quita la marca de amount. En la tabla tSales, arrastra customer_id, el código del cliente, hasta el área Valores (Values). Como son textos, Excel los cuenta. Ese es el recuento normal, que cuenta pedidos:"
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
              "descripcion": "La hoja Países con el recuento de customer_id. Mexico tiene 5, Spain 2 y (en blanco) 1. El total general es 8.",
              "hoja": {
                "columns": [
                  "A",
                  "B"
                ],
                "dinamica": "A3:B7",
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Países",
                "propuesta": null,
                "relleno": null,
                "rows": [
                  {
                    "cells": [
                      {
                        "dinamica": "encabezado",
                        "filtrada": false,
                        "lista": true,
                        "propuesta": false,
                        "ref": "A3",
                        "selected": false,
                        "tabla": null,
                        "value": "Etiquetas de fila"
                      },
                      {
                        "dinamica": "encabezado",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": null,
                        "value": "Recuento de customer_id"
                      }
                    ],
                    "fija": false,
                    "number": 3
                  },
                  {
                    "cells": [
                      {
                        "dinamica": "rotulo",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A4",
                        "selected": false,
                        "tabla": null,
                        "value": "Mexico"
                      },
                      {
                        "dinamica": "valor",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
                        "selected": true,
                        "tabla": null,
                        "value": "5"
                      }
                    ],
                    "fija": false,
                    "number": 4
                  },
                  {
                    "cells": [
                      {
                        "dinamica": "rotulo",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A5",
                        "selected": false,
                        "tabla": null,
                        "value": "Spain"
                      },
                      {
                        "dinamica": "valor",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B5",
                        "selected": false,
                        "tabla": null,
                        "value": "2"
                      }
                    ],
                    "fija": false,
                    "number": 5
                  },
                  {
                    "cells": [
                      {
                        "dinamica": "rotulo",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A6",
                        "selected": false,
                        "tabla": null,
                        "value": "(en blanco)"
                      },
                      {
                        "dinamica": "valor",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B6",
                        "selected": false,
                        "tabla": null,
                        "value": "1"
                      }
                    ],
                    "fija": false,
                    "number": 6
                  },
                  {
                    "cells": [
                      {
                        "dinamica": "total",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A7",
                        "selected": false,
                        "tabla": null,
                        "value": "Total general"
                      },
                      {
                        "dinamica": "total",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B7",
                        "selected": false,
                        "tabla": null,
                        "value": "8"
                      }
                    ],
                    "fija": false,
                    "number": 7
                  }
                ],
                "selection": "B4",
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
                  "valor": "modelo.xlsx - Excel"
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
                  "valor": "B4"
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
                  "valor": "5"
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
                  "activa": "Países",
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
                    "Países",
                    "Sales",
                    "Calendar",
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
            "datos": {
              "items": [
                [
                  {
                    "datos": [
                      {
                        "type": "text",
                        "value": "Haz clic con el botón derecho en B4. Elige Resumir valores por y después la última opción (Más opciones…, More Options…). Se abre el cuadro Configuración de campo de valor (Value Field Settings)."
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
                        "value": "En la lista, baja hasta el final y elige Recuento distinto."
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
                        "value": "En el campo Nombre personalizado (Custom Name), borra lo que hay y escribe Clientes. Será el título de la columna. Pulsa Aceptar:"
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
                "columnas": "minmax(0, 1fr)",
                "id": "excel-configuracion-de-campo-de-valor",
                "nombre": "Excel · Configuración de campo de valor",
                "plantilla": "\"titulo\" \"origen\" \"nombre\" \"pestanas\" \"resumir\" \"botones\""
              },
              "descripcion": "El cuadro Configuración de campo de valor. El origen es customer_id y el nombre personalizado, resaltado, es Clientes. En la lista Resumir campo de valor por, resaltada, está elegido Recuento distinto, la última opción.",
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
                  "valor": "Configuración de campo de valor"
                },
                {
                  "activa": null,
                  "area": "origen",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la barra de título",
                  "elegido": null,
                  "en": "Source Name",
                  "es": "Nombre del origen",
                  "id": "nombre-del-origen",
                  "prefijo": "Nombre del origen:",
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "customer_id"
                },
                {
                  "activa": null,
                  "area": "nombre",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo del nombre del origen",
                  "elegido": null,
                  "en": "Custom Name",
                  "es": "Nombre personalizado",
                  "id": "nombre-personalizado",
                  "prefijo": "Nombre personalizado:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "Clientes"
                },
                {
                  "activa": null,
                  "area": "pestanas",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de los nombres",
                  "elegido": null,
                  "en": "Dialog tabs",
                  "es": "Pestañas del cuadro",
                  "id": "pestanas-del-cuadro",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "Resumir valores por",
                    "Mostrar valores como"
                  ]
                },
                {
                  "activa": null,
                  "area": "resumir",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en el centro del cuadro",
                  "elegido": "Recuento distinto",
                  "en": "Summarize value field by",
                  "es": "Resumir campo de valor por",
                  "id": "resumir",
                  "prefijo": "Resumir campo de valor por",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "Suma",
                    "Recuento",
                    "Promedio",
                    "…",
                    "Recuento distinto"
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
                    "Formato de número",
                    "Aceptar",
                    "Cancelar"
                  ]
                }
              ]
            },
            "tipo": "interfaz"
          }
        ],
        "id": "analisis-de-datos/excel/modelo-de-datos-y-power-pivot/recuento-distinto/1",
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
              "descripcion": "La hoja Países con la columna Clientes. Mexico tiene 2, Spain 1 y (en blanco) 1. El total general es 4.",
              "hoja": {
                "columns": [
                  "A",
                  "B"
                ],
                "dinamica": "A3:B7",
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Países",
                "propuesta": null,
                "relleno": null,
                "rows": [
                  {
                    "cells": [
                      {
                        "dinamica": "encabezado",
                        "filtrada": false,
                        "lista": true,
                        "propuesta": false,
                        "ref": "A3",
                        "selected": false,
                        "tabla": null,
                        "value": "Etiquetas de fila"
                      },
                      {
                        "dinamica": "encabezado",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": null,
                        "value": "Clientes"
                      }
                    ],
                    "fija": false,
                    "number": 3
                  },
                  {
                    "cells": [
                      {
                        "dinamica": "rotulo",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A4",
                        "selected": false,
                        "tabla": null,
                        "value": "Mexico"
                      },
                      {
                        "dinamica": "valor",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
                        "selected": true,
                        "tabla": null,
                        "value": "2"
                      }
                    ],
                    "fija": false,
                    "number": 4
                  },
                  {
                    "cells": [
                      {
                        "dinamica": "rotulo",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A5",
                        "selected": false,
                        "tabla": null,
                        "value": "Spain"
                      },
                      {
                        "dinamica": "valor",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B5",
                        "selected": false,
                        "tabla": null,
                        "value": "1"
                      }
                    ],
                    "fija": false,
                    "number": 5
                  },
                  {
                    "cells": [
                      {
                        "dinamica": "rotulo",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A6",
                        "selected": false,
                        "tabla": null,
                        "value": "(en blanco)"
                      },
                      {
                        "dinamica": "valor",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B6",
                        "selected": false,
                        "tabla": null,
                        "value": "1"
                      }
                    ],
                    "fija": false,
                    "number": 6
                  },
                  {
                    "cells": [
                      {
                        "dinamica": "total",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "A7",
                        "selected": false,
                        "tabla": null,
                        "value": "Total general"
                      },
                      {
                        "dinamica": "total",
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B7",
                        "selected": false,
                        "tabla": null,
                        "value": "4"
                      }
                    ],
                    "fija": false,
                    "number": 7
                  }
                ],
                "selection": "B4",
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
                  "valor": "modelo.xlsx - Excel"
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
                  "valor": "B4"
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
                  "activa": "Países",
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
                    "Países",
                    "Sales",
                    "Calendar",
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
            "datos": {
              "descripcion": "En Mexico, Ana tiene 3 pedidos y Luis 2. En Spain, Marta tiene 2. Leo, sin país, tiene 1.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "país",
                      "resaltada": false
                    },
                    {
                      "nombre": "cliente",
                      "resaltada": false
                    },
                    {
                      "nombre": "pedidos",
                      "resaltada": false
                    }
                  ],
                  "filas": [
                    [
                      {
                        "resaltada": false,
                        "valor": "Mexico"
                      },
                      {
                        "resaltada": false,
                        "valor": "Ana"
                      },
                      {
                        "resaltada": false,
                        "valor": "3"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "Mexico"
                      },
                      {
                        "resaltada": false,
                        "valor": "Luis"
                      },
                      {
                        "resaltada": false,
                        "valor": "2"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "Spain"
                      },
                      {
                        "resaltada": false,
                        "valor": "Marta"
                      },
                      {
                        "resaltada": false,
                        "valor": "2"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "(en blanco)"
                      },
                      {
                        "resaltada": false,
                        "valor": "Leo"
                      },
                      {
                        "resaltada": false,
                        "valor": "1"
                      }
                    ]
                  ],
                  "nombre": "pedidos de cada cliente"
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
                        "value": "Mexico tiene cinco pedidos y 2 clientes, Ana y Luis."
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
                        "value": "Spain tiene dos pedidos y 1 cliente, Marta."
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
                        "value": "(en blanco) tiene un pedido y 1 cliente, Leo."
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
                        "value": "En total, 8 pedidos y 4 clientes."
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
                "value": "En la ficha «Clientes únicos» salían 3. Allí solo contaban los pedidos completados, y el de Leo está pendiente."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Guarda el libro."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Contar clientes compradores"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una clínica anota sus visitas en una tabla del modelo. Pones el mes en Filas y el paciente en Valores."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Cinco visitas. En enero, Rosa, Iván y Rosa. En febrero, Rosa y Sara.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "mes",
                  "resaltada": false
                },
                {
                  "nombre": "paciente",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "enero"
                  },
                  {
                    "resaltada": false,
                    "valor": "Rosa"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "enero"
                  },
                  {
                    "resaltada": false,
                    "valor": "Iván"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "enero"
                  },
                  {
                    "resaltada": false,
                    "valor": "Rosa"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "febrero"
                  },
                  {
                    "resaltada": false,
                    "valor": "Rosa"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "febrero"
                  },
                  {
                    "resaltada": false,
                    "valor": "Sara"
                  }
                ]
              ],
              "nombre": "visitas"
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
                    "value": "¿Qué da el recuento normal en cada mes y en el total?"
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
                    "value": "¿Y el recuento distinto?"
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
                    "value": "En marzo alguien apunta una visita y deja vacío el paciente. ¿Qué da el recuento distinto en marzo y en el total?"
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
    "ensena": "recuento-distinto",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Arrastrar customer_id desde tCustomers y no desde tSales. En tCustomers están todos los clientes, también los que nunca han comprado. Mexico daría 3, porque contaría a alguien que no ha pedido nada (Eva). Para contar a quien hizo algo, usa el código de la tabla de hechos."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/modelo-de-datos-y-power-pivot/recuento-distinto",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "El vigilante de un estacionamiento anota la placa de cada auto que entra. Al final de la semana hay cuatro líneas, pero solo dos autos."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Cuatro entradas. Lunes, AB12. Lunes, CD34. Martes, AB12. Miércoles, AB12. Son 4 entradas y 2 autos distintos.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "día",
                  "resaltada": false
                },
                {
                  "nombre": "placa",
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
                    "valor": "AB12"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "lunes"
                  },
                  {
                    "resaltada": false,
                    "valor": "CD34"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "martes"
                  },
                  {
                    "resaltada": false,
                    "valor": "AB12"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "miércoles"
                  },
                  {
                    "resaltada": false,
                    "valor": "AB12"
                  }
                ]
              ],
              "nombre": "entradas"
            },
            {
              "columnas": [
                {
                  "nombre": "pregunta",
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
                    "valor": "¿cuántas entradas?"
                  },
                  {
                    "resaltada": false,
                    "valor": "4"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "¿cuántos autos?"
                  },
                  {
                    "resaltada": true,
                    "valor": "2"
                  }
                ]
              ],
              "nombre": "dos maneras de contar"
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
            "value": "Si Recuento distinto no aparece en la lista, tu tabla dinámica no lee el modelo de datos. No se puede cambiar después: créala otra vez desde el modelo."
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
            "value": "A contar en una tabla dinámica cuántos valores diferentes hay, sin repetir ninguno."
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
            "value": "En Mexico hay cinco pedidos. ¿Son cinco clientes o uno que ha comprado cinco veces? El recuento normal cuenta pedidos. Para saber cuánta gente compra, hay que contar a cada persona una sola vez."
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
            "value": "El recuento normal cuenta visitas. El distinto cuenta visitantes."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Si las filas suman más que el total, alguien está en varios grupos."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/office/cambie-la-funci%C3%B3n-de-resumen-o-el-c%C3%A1lculo-personalizado-por-un-campo-en-un-informe-de-tabla-din%C3%A1mica-ea8945fb-9969-4bac-a16c-4f67b0f7b239",
    "requiere": [
      "analisis-de-datos/excel/modelo-de-datos-y-power-pivot/pivot-desde-el-modelo",
      "analisis-de-datos/excel/tablas-dinamicas/suma-recuento-y-promedio"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Electronics, 4: C1, C2, C3 y C4. Accessories, 3: C1, C2 y C3. El total general es 4, no 7. Tres clientes compraron de las dos categorías, y en el total cada uno cuenta una vez."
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
                    "value": "enero 3, febrero 2 y total 5."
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
                    "value": "enero 2, Rosa e Iván. febrero 2, Rosa y Sara. El total es 3, no 4, porque Rosa está en los dos meses."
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
                    "value": "marzo 1, porque el vacío cuenta como un valor. El total pasa a 4: Rosa, Iván, Sara y el vacío."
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
      "Recuento distinto"
    ],
    "titulo": "Recuento distinto"
  },
  "analisis-de-datos/excel/modelo-de-datos-y-power-pivot/tabla-calendario": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Imagina que tCalendar acabara el 31 de enero. ¿Qué pedidos de esta tabla se quedarían sin día? ¿Cuánto suman?"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Los ocho pedidos con su fecha e importe. 101, 5 de enero, 200. 102, 10 de enero, 300. 103, 20 de enero, 600. 104, 2 de febrero, 300. 105, 5 de febrero, 100. 106, 5 de febrero, 200. 107, 10 de febrero, 300. 108, 15 de febrero, 100.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "order_id",
                  "resaltada": false
                },
                {
                  "nombre": "order_date",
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
                    "valor": "05/01/2026"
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
                    "valor": "10/01/2026"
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
                    "valor": "20/01/2026"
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
                    "valor": "02/02/2026"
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
                    "valor": "05/02/2026"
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
                    "valor": "05/02/2026"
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
                    "valor": "10/02/2026"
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
                    "valor": "15/02/2026"
                  },
                  {
                    "resaltada": false,
                    "valor": "100"
                  }
                ]
              ],
              "nombre": "tSales"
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
                "value": "tabla de calendario"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (calendar table o date table) es una tabla de dimensiones con una fila por día. Cumple tres reglas:"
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
                    "value": "Tiene todos los días, del 1 de enero del primer año al 31 de diciembre del último, sin saltos."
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
                    "value": "No repite ninguno. Así la fecha es su clave principal."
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
                    "value": "Son fechas de verdad, no texto, y no llevan hora."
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
            "value": "Las demás columnas sirven para agrupar: el año, el mes o el día de la semana."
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
                "value": "Todos los pedidos son de 2026, así que basta con ese año."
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
                        "value": "En modelo.xlsx, haz clic en la pestaña Sales y pulsa el botón + (Nueva hoja), a la derecha de las pestañas. Haz doble clic en la pestaña nueva, escribe Calendar (calendario) y pulsa Entrar."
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
                        "value": "En A1 escribe "
                      },
                      {
                        "type": "inlineCode",
                        "value": "date"
                      },
                      {
                        "type": "text",
                        "value": " (fecha). En A2 escribe esta fórmula, que da el 1 de enero:"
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
              "code": "=DATE(2026,1,1)",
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
                        "value": "Los otros 364 días se escriben de una vez. Haz clic en el cuadro de nombres, a la izquierda de la barra de fórmulas, escribe A3:A366 y pulsa Entrar. Queda elegido todo ese rango."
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
                        "value": "Escribe esta fórmula y no pulses Entrar todavía. Suma un día a la celda de encima:"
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
              "code": "=A2+1",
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
                        "value": "Pulsa Ctrl+Entrar (Ctrl+Enter). La fórmula se escribe en todas las celdas elegidas, y en cada una mira a la celda que tiene encima."
                      }
                    ],
                    "tipo": "texto"
                  }
                ]
              ],
              "start": 5
            },
            "tipo": "lista"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Si ves números como 46024, son fechas sin formato. Con el rango elegido, abre la lista de formatos de la pestaña Inicio (Home) y elige Fecha corta (Short Date)."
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
                        "value": "Haz clic en A2 y pulsa Ctrl+T. El cuadro propone "
                      },
                      {
                        "type": "inlineCode",
                        "value": "=$A$1:$A$366"
                      },
                      {
                        "type": "text",
                        "value": " y tiene marcado que la tabla lleva encabezados. Pulsa Aceptar. Ponle a la tabla el nombre tCalendar, como en la ficha «Tablas de Excel»."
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
                        "value": "En B1 escribe "
                      },
                      {
                        "type": "inlineCode",
                        "value": "year"
                      },
                      {
                        "type": "text",
                        "value": " (año) y en B2, la primera fórmula. En C1 escribe "
                      },
                      {
                        "type": "inlineCode",
                        "value": "month"
                      },
                      {
                        "type": "text",
                        "value": " (mes) y en C2, la segunda:"
                      }
                    ],
                    "tipo": "texto"
                  }
                ]
              ],
              "start": 6
            },
            "tipo": "lista"
          },
          {
            "datos": {
              "code": "=YEAR([@date])\n=MONTH([@date])",
              "language": "excel",
              "probar": false
            },
            "tipo": "codigo"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Cada fórmula baja sola hasta la fila 366. Si ves fechas de 1905 o de 1900 en lugar de años y meses, solo falla el formato. Escribe B2:C366 en el cuadro de nombres, pulsa Entrar y elige el primero de la lista de formatos (General)."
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
              "descripcion": "Las primeras filas de la hoja Calendar. Los encabezados son date, year y month. Debajo están el 1, el 2 y el 3 de enero de 2026, los tres con el año 2026 y el mes 1. B2 está elegida.",
              "hoja": {
                "columns": [
                  "A",
                  "B",
                  "C"
                ],
                "inmovilizadas": 0,
                "lista": null,
                "pestana": "Calendar",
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
                        "tabla": "encabezado",
                        "value": "date"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B1",
                        "selected": false,
                        "tabla": "encabezado",
                        "value": "year"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C1",
                        "selected": false,
                        "tabla": "encabezado",
                        "value": "month"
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
                        "tabla": "banda",
                        "value": "01/01/2026"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B2",
                        "selected": true,
                        "tabla": "banda",
                        "value": "2026"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C2",
                        "selected": false,
                        "tabla": "banda",
                        "value": "1"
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
                        "tabla": "fila",
                        "value": "02/01/2026"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B3",
                        "selected": false,
                        "tabla": "fila",
                        "value": "2026"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C3",
                        "selected": false,
                        "tabla": "fila",
                        "value": "1"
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
                        "tabla": "banda",
                        "value": "03/01/2026"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "B4",
                        "selected": false,
                        "tabla": "banda",
                        "value": "2026"
                      },
                      {
                        "filtrada": false,
                        "lista": false,
                        "propuesta": false,
                        "ref": "C4",
                        "selected": false,
                        "tabla": "banda",
                        "value": "1"
                      }
                    ],
                    "fija": false,
                    "number": 4
                  }
                ],
                "selection": "B2",
                "tabla": "A1:C4"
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
                  "valor": "modelo.xlsx - Excel"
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
                  "valor": "=YEAR([@date])"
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
                  "activa": "Calendar",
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
                    "Calendar",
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
                "value": "La figura muestra solo los tres primeros días. Aquí las fechas van en este orden: día, mes y año. Tu Excel puede ponerlas en otro."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "No ordenes nunca esta tabla: cada fecha se calcula con la celda de encima."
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
                        "value": "Une la tabla con los pedidos. Pulsa Datos > Relaciones y el botón de crear una relación (Nuevo, New). Arriba, el lado «varios»: tSales con order_date, la fecha del pedido. Abajo, el lado «uno»: tCalendar con date. Pulsa Aceptar y cierra la lista de relaciones:"
                      }
                    ],
                    "tipo": "texto"
                  }
                ]
              ],
              "start": 8
            },
            "tipo": "lista"
          },
          {
            "datos": {
              "app": {
                "acento": "#107c41",
                "columnas": "minmax(0, 1fr) minmax(0, 1fr)",
                "id": "excel-crear-relacion",
                "nombre": "Excel · Crear relación",
                "plantilla": "\"titulo titulo\" \"tabla columna\" \"relacionada principal\" \"botones botones\""
              },
              "descripcion": "El cuadro Crear relación. Arriba, la tabla es tSales y la columna externa, order_date. Abajo, la tabla relacionada es tCalendar y la columna relacionada principal, date.",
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
                  "valor": "Crear relación"
                },
                {
                  "activa": null,
                  "area": "tabla",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba a la izquierda",
                  "elegido": null,
                  "en": "Table",
                  "es": "Tabla",
                  "id": "tabla",
                  "prefijo": "Tabla:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "tSales"
                },
                {
                  "activa": null,
                  "area": "columna",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la derecha de la tabla",
                  "elegido": null,
                  "en": "Column (Foreign)",
                  "es": "Columna (externa)",
                  "id": "columna",
                  "prefijo": "Columna (externa):",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "order_date"
                },
                {
                  "activa": null,
                  "area": "relacionada",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la tabla",
                  "elegido": null,
                  "en": "Related Table",
                  "es": "Tabla relacionada",
                  "id": "tabla-relacionada",
                  "prefijo": "Tabla relacionada:",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "tCalendar"
                },
                {
                  "activa": null,
                  "area": "principal",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "a la derecha de la tabla relacionada",
                  "elegido": null,
                  "en": "Related Column (Primary)",
                  "es": "Columna relacionada (principal)",
                  "id": "columna-relacionada",
                  "prefijo": "Columna relacionada (principal):",
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": "date"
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
                    "Aceptar",
                    "Cancelar"
                  ]
                }
              ]
            },
            "tipo": "interfaz"
          }
        ],
        "id": "analisis-de-datos/excel/modelo-de-datos-y-power-pivot/tabla-calendario/1",
        "resultado": [
          {
            "datos": [
              {
                "type": "text",
                "value": "En la hoja Calendar, haz clic en A1 y pulsa Ctrl+↓. Llegas a A366, que tiene el 31/12/2026: son 365 días."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "En la vista de diagrama (Diagram View) de Power Pivot, la estrella tiene tres puntas:"
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": {
              "app": {
                "acento": "#107c41",
                "columnas": "minmax(0, 1fr)",
                "id": "excel-power-pivot",
                "nombre": "Excel · ventana de Power Pivot",
                "plantilla": "\"titulo\" \"cinta\" \"boton\" \"lista\" \"formula\" \"vista\" \"calculo\" \"diagrama\" \"tablas\" \"estado\""
              },
              "descripcion": "La vista de diagrama. En el centro, tSales. Alrededor, tCustomers, unida por customer_id, tProducts, unida por product_id, y tCalendar, unida por order_date y date. Cada línea tiene un 1 junto a la dimensión y un asterisco junto a tSales.",
              "hoja": null,
              "modelo": {
                "relaciones": [
                  {
                    "a": {
                      "columna": "customer_id",
                      "tabla": "tCustomers"
                    },
                    "de": {
                      "columna": "customer_id",
                      "tabla": "tSales"
                    }
                  },
                  {
                    "a": {
                      "columna": "product_id",
                      "tabla": "tProducts"
                    },
                    "de": {
                      "columna": "product_id",
                      "tabla": "tSales"
                    }
                  },
                  {
                    "a": {
                      "columna": "date",
                      "tabla": "tCalendar"
                    },
                    "de": {
                      "columna": "order_date",
                      "tabla": "tSales"
                    }
                  }
                ],
                "tablas": [
                  {
                    "columnas": [
                      "customer_id",
                      "name",
                      "country"
                    ],
                    "nombre": "tCustomers"
                  },
                  {
                    "columnas": [
                      "product_id",
                      "product_name",
                      "category"
                    ],
                    "nombre": "tProducts"
                  },
                  {
                    "columnas": [
                      "date",
                      "year",
                      "month"
                    ],
                    "nombre": "tCalendar"
                  },
                  {
                    "columnas": [
                      "order_id",
                      "order_date",
                      "customer_id",
                      "product_id",
                      "amount"
                    ],
                    "nombre": "tSales"
                  }
                ]
              },
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba de la ventana",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Power Pivot para Excel"
                },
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
                    "Diseñar",
                    "Avanzadas"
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
                  "valor": "Vista de diagrama"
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
                  "en": "Button list",
                  "es": "Lista del botón",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la cinta, encima de los datos",
                  "elegido": null,
                  "en": "Formula Bar",
                  "es": "Barra de fórmulas",
                  "id": "barra-de-formulas",
                  "prefijo": "fx",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "vista",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en el centro de la ventana",
                  "elegido": null,
                  "en": "Data View",
                  "es": "Vista de datos",
                  "id": "datos",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": true,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "calculo",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de los datos",
                  "elegido": null,
                  "en": "Calculation Area",
                  "es": "Área de cálculo",
                  "id": "area-de-calculo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "diagrama",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": true,
                  "donde": "en el centro de la ventana",
                  "elegido": null,
                  "en": "Diagram View",
                  "es": "Vista de diagrama",
                  "id": "diagrama",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "tablas",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de los datos",
                  "elegido": null,
                  "en": "Table tabs",
                  "es": "Pestañas de las tablas",
                  "id": "tablas",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "estado",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "abajo de la ventana",
                  "elegido": null,
                  "en": "Status Bar",
                  "es": "Barra de estado",
                  "id": "estado",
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
            "datos": [
              {
                "type": "text",
                "value": "Los ocho pedidos tienen su día en tCalendar. Ya puedes contestar la pregunta del principio: enero tiene 31 filas y en 3 hay pedidos, así que quedan 28 días sin ninguno."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Guarda el libro."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Crear calendario"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una academia da un curso de septiembre de 2025 a junio de 2026. Quieres una tabla de calendario para sus clases."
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
                    "value": "¿En qué día empieza la tabla y en qué día acaba?"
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
                    "value": "¿Cuántas filas de días tiene? Ninguno de los dos años es bisiesto."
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
                    "value": "Si la fecha de A2 la escribes con DATE, ¿qué escribes en A2 y qué rango eliges para rellenar el resto?"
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
    "ensena": "tabla-de-calendario",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Tener fechas con hora en los pedidos. El 5 de enero a las 14:30 no es igual que el 5 de enero a las 0:00, que es lo que hay en el calendario. La relación se crea, pero ese pedido no encuentra su día. Añade a la tabla de pedidos una columna sin la hora, con "
          },
          {
            "type": "inlineCode",
            "value": "=INT([@order_date])"
          },
          {
            "type": "text",
            "value": ", dale formato de fecha y une por ella."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/modelo-de-datos-y-power-pivot/tabla-calendario",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una agenda solo tiene los días en que anotaste algo. El calendario de la pared los tiene todos. Con los dos juntos ves también los días libres."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "La agenda tiene dos citas. El 2 de junio, dentista, y el 4 de junio, taller. Al juntarla con el calendario salen cuatro días. El 1 y el 3 de junio, resaltados, están libres.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "día",
                  "resaltada": false
                },
                {
                  "nombre": "cita",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": false,
                    "valor": "2 de junio"
                  },
                  {
                    "resaltada": false,
                    "valor": "dentista"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "4 de junio"
                  },
                  {
                    "resaltada": false,
                    "valor": "taller"
                  }
                ]
              ],
              "nombre": "agenda"
            },
            {
              "columnas": [
                {
                  "nombre": "día",
                  "resaltada": false
                },
                {
                  "nombre": "cita",
                  "resaltada": false
                }
              ],
              "filas": [
                [
                  {
                    "resaltada": true,
                    "valor": "1 de junio"
                  },
                  {
                    "resaltada": true,
                    "valor": "libre"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "2 de junio"
                  },
                  {
                    "resaltada": false,
                    "valor": "dentista"
                  }
                ],
                [
                  {
                    "resaltada": true,
                    "valor": "3 de junio"
                  },
                  {
                    "resaltada": true,
                    "valor": "libre"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "4 de junio"
                  },
                  {
                    "resaltada": false,
                    "valor": "taller"
                  }
                ]
              ],
              "nombre": "calendario y agenda"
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
            "value": "En la ventana de Power Pivot, la pestaña Diseñar (Design) tiene un botón para decir cuál es tu calendario (Marcar como tabla de fechas, Mark as Date Table). Te pide la columna de las fechas, date. Solo hace falta para algunos cálculos que comparan un periodo con otro."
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
            "value": "A crear una tabla con todos los días del año y unirla con tus pedidos."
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
            "value": "¿En cuántos días de enero no hubo ningún pedido? La tabla tSales no lo dice. Tiene una fila por pedido, y un día sin pedidos no está en ninguna fila. No puedes contar lo que no aparece."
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
            "value": "Los pedidos dicen cuándo pasó algo. El calendario dice también cuándo no pasó nada."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Antes del primer pedido de 2027, añade debajo los días de ese año."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/en-US/excel/understand-and-create-date-tables-in-power-pivot-in-excel",
    "requiere": [
      "analisis-de-datos/excel/modelo-de-datos-y-power-pivot/esquema-estrella",
      "analisis-de-datos/excel/modelo-de-datos-y-power-pivot/claves-relaciones-y-cardinalidad",
      "analisis-de-datos/excel/tablas-de-excel/definicion",
      "analisis-de-datos/excel/libro-hojas-y-celdas/tipos-de-datos-y-formatos",
      "analisis-de-datos/excel/fechas-y-horas/definicion",
      "analisis-de-datos/excel/fechas-y-horas/year-month-y-day",
      "analisis-de-datos/excel/tablas-de-excel/columna-calculada-y"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Los cinco de febrero, del 104 al 108. Suman 1000: 300 + 100 + 200 + 300 + 100. En un resumen por meses quedarían aparte, sin mes. Por eso la tabla cubre el año entero."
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
                    "value": "Empieza el 1 de enero de 2025 y acaba el 31 de diciembre de 2026. Son años enteros, aunque el curso ocupe solo una parte de cada uno."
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
                    "value": "Son 730: 365 + 365."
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
                    "value": "En A2, "
                  },
                  {
                    "type": "inlineCode",
                    "value": "=DATE(2025,1,1)"
                  },
                  {
                    "type": "text",
                    "value": ". El resto es A3:A731, porque la fila 1 es el encabezado y los 730 días van de la fila 2 a la 731."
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
      "tabla de calendario",
      "tablas de calendario",
      "tabla calendario"
    ],
    "titulo": "Tabla de calendario"
  },
  "analisis-de-datos/excel/modelo-de-datos-y-power-pivot/tablas-de-hechos-y-de-dimensiones": {
    "anticipa": [],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "La hoja de contactos (Leads) tiene una fila cada vez que alguien deja su correo."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Los cinco contactos, con el correo y el origen (source). Ana, por anuncio (Ads). Luis, por su cuenta (Organic). Ana, por recomendación (Referral). Eva, por anuncio. Ana, por anuncio.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "email",
                  "resaltada": false
                },
                {
                  "nombre": "source",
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
                    "valor": "Ads"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "luis@example.com"
                  },
                  {
                    "resaltada": false,
                    "valor": "Organic"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "ana@example.com"
                  },
                  {
                    "resaltada": false,
                    "valor": "Referral"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "eva@example.com"
                  },
                  {
                    "resaltada": false,
                    "valor": "Ads"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "ana@example.com"
                  },
                  {
                    "resaltada": false,
                    "valor": "Ads"
                  }
                ]
              ],
              "nombre": "tLeads"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Es de hechos o de dimensiones? ¿Qué puedes calcular, si no hay ninguna columna para sumar?"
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
                "value": "tabla de hechos"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (fact table) guarda lo que pasa: una fila por cada pedido, cita o pago. Tiene claves externas, que dicen de quién o de qué es cada fila. Casi siempre tiene también números que se suman. Si no los tiene, se cuentan sus filas."
          }
        ],
        "tipo": "texto"
      },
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
                "value": "tabla de dimensiones"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " (dimension table) describe personas, cosas o lugares: una fila por cada uno. Tiene una clave principal y columnas para formar grupos, como el país."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "En una relación, los hechos son el lado «varios» y las dimensiones, el lado «uno»."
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
                "value": "Hazle tres preguntas a cada tabla del modelo."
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
                        "value": "¿Qué es una fila? Mira las hojas de ventas (Sales), clientes (Customers) y productos (Products), y dilo con una palabra:"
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
              "descripcion": "En tSales una fila es un pedido y hay 8. En tCustomers es un cliente y hay 5. En tProducts es un producto y hay 3.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "tabla",
                      "resaltada": false
                    },
                    {
                      "nombre": "una fila",
                      "resaltada": false
                    },
                    {
                      "nombre": "filas",
                      "resaltada": false
                    }
                  ],
                  "filas": [
                    [
                      {
                        "resaltada": false,
                        "valor": "tSales"
                      },
                      {
                        "resaltada": false,
                        "valor": "un pedido"
                      },
                      {
                        "resaltada": false,
                        "valor": "8"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "tCustomers"
                      },
                      {
                        "resaltada": false,
                        "valor": "un cliente"
                      },
                      {
                        "resaltada": false,
                        "valor": "5"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "tProducts"
                      },
                      {
                        "resaltada": false,
                        "valor": "un producto"
                      },
                      {
                        "resaltada": false,
                        "valor": "3"
                      }
                    ]
                  ],
                  "nombre": "qué es una fila"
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
                        "value": "¿Crece cada vez que alguien compra? tSales, sí: gana una fila por pedido. tCustomers y tProducts, no. Solo crecen cuando llega alguien nuevo o se añade un producto."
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
                        "value": "¿Qué te da? tSales tiene cantidades e importes, como amount. Las otras dos tienen columnas para agrupar: country (país) y category (categoría)."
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
        "id": "analisis-de-datos/excel/modelo-de-datos-y-power-pivot/tablas-de-hechos-y-de-dimensiones/1",
        "resultado": [
          {
            "datos": {
              "descripcion": "tSales, resaltada, es de hechos y sirve para sumar. tCustomers y tProducts son de dimensiones y sirven para agrupar.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "tabla",
                      "resaltada": false
                    },
                    {
                      "nombre": "clase",
                      "resaltada": false
                    },
                    {
                      "nombre": "para",
                      "resaltada": false
                    }
                  ],
                  "filas": [
                    [
                      {
                        "resaltada": true,
                        "valor": "tSales"
                      },
                      {
                        "resaltada": true,
                        "valor": "hechos"
                      },
                      {
                        "resaltada": true,
                        "valor": "sumar"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "tCustomers"
                      },
                      {
                        "resaltada": false,
                        "valor": "dimensiones"
                      },
                      {
                        "resaltada": false,
                        "valor": "agrupar"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "tProducts"
                      },
                      {
                        "resaltada": false,
                        "valor": "dimensiones"
                      },
                      {
                        "resaltada": false,
                        "valor": "agrupar"
                      }
                    ]
                  ],
                  "nombre": "las tablas del modelo"
                }
              ]
            },
            "tipo": "datos"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "La pregunta «¿cuánto se pidió en cada país?» usa las dos clases: suma amount, de los hechos, por cada country, de una dimensión."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Clasificar las tablas del libro"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Un cine tiene estas dos tablas:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "Cuatro entradas. La 1, de la película A, 8. La 2, de la B, 8. La 3, de la A, 5. La 4, de la A, 8. Dos películas. A es El faro, drama. B es Risas, comedia.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "número",
                  "resaltada": false
                },
                {
                  "nombre": "película",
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
                    "valor": "A"
                  },
                  {
                    "resaltada": false,
                    "valor": "8"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "2"
                  },
                  {
                    "resaltada": false,
                    "valor": "B"
                  },
                  {
                    "resaltada": false,
                    "valor": "8"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "3"
                  },
                  {
                    "resaltada": false,
                    "valor": "A"
                  },
                  {
                    "resaltada": false,
                    "valor": "5"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "4"
                  },
                  {
                    "resaltada": false,
                    "valor": "A"
                  },
                  {
                    "resaltada": false,
                    "valor": "8"
                  }
                ]
              ],
              "nombre": "entradas"
            },
            {
              "columnas": [
                {
                  "nombre": "película",
                  "resaltada": false
                },
                {
                  "nombre": "título",
                  "resaltada": false
                },
                {
                  "nombre": "género",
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
                    "valor": "El faro"
                  },
                  {
                    "resaltada": false,
                    "valor": "drama"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "B"
                  },
                  {
                    "resaltada": false,
                    "valor": "Risas"
                  },
                  {
                    "resaltada": false,
                    "valor": "comedia"
                  }
                ]
              ],
              "nombre": "películas"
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
                    "value": "¿Cuál es la tabla de hechos y cuál la de dimensiones?"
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
                    "value": "¿Cuánto dinero entró por cada género?"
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
                    "value": "Mañana se venden 200 entradas y no se estrena nada. ¿Qué tabla crece y cuánto?"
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
    "ensena": "tablas-de-hechos-y-de-dimensiones",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Sumar un número de una tabla de dimensiones. En tProducts, la columna price suma 450: 100 + 300 + 50. Es la suma de tres precios de catálogo, no de lo que se pidió. Los pedidos suman 2100, y eso está en amount, de tSales."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/modelo-de-datos-y-power-pivot/tablas-de-hechos-y-de-dimensiones",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Una peluquería tiene una agenda y una libreta de contactos. En la agenda hay una línea por cada cita, y crece todos los días. En la libreta hay una línea por persona, y casi no cambia."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "La agenda tiene tres citas. Lunes, persona 1, 20. Lunes, persona 2, 15. Martes, persona 1, 35. La libreta tiene dos personas. La 1 es Rosa, de Centro. La 2 es Iván, de Norte.",
          "operacion": null,
          "tablas": [
            {
              "columnas": [
                {
                  "nombre": "día",
                  "resaltada": false
                },
                {
                  "nombre": "persona",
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
                    "valor": "lunes"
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
                    "valor": "lunes"
                  },
                  {
                    "resaltada": false,
                    "valor": "2"
                  },
                  {
                    "resaltada": false,
                    "valor": "15"
                  }
                ],
                [
                  {
                    "resaltada": false,
                    "valor": "martes"
                  },
                  {
                    "resaltada": false,
                    "valor": "1"
                  },
                  {
                    "resaltada": false,
                    "valor": "35"
                  }
                ]
              ],
              "nombre": "agenda"
            },
            {
              "columnas": [
                {
                  "nombre": "persona",
                  "resaltada": false
                },
                {
                  "nombre": "nombre",
                  "resaltada": false
                },
                {
                  "nombre": "barrio",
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
                  },
                  {
                    "resaltada": false,
                    "valor": "Centro"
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
                  },
                  {
                    "resaltada": false,
                    "valor": "Norte"
                  }
                ]
              ],
              "nombre": "libreta"
            }
          ]
        },
        "tipo": "datos"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Para saber cuánto dinero entró, sumas la agenda. Para separarlo por barrios, miras la libreta: Centro 55 y Norte 15."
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
            "value": "Una tabla no debería hacer los dos papeles. Si escribes en cada pedido el nombre, el país y el correo del cliente, esos datos se repiten en todas sus filas. Al corregir uno, es fácil olvidar los demás."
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
            "value": "A distinguir las tablas que anotan lo que pasa de las que describen cosas."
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
            "value": "Un modelo de datos puede tener muchas tablas, y varias tienen números. ¿Cuáles se suman? ¿De dónde salen los grupos? Si sumas la columna equivocada, sale un número que parece bueno y no significa nada."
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
            "value": "Lee una fila. Si contesta «¿qué pasó?», es de hechos. Si contesta «¿quién es?» o «¿qué es?», es de dimensiones."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://learn.microsoft.com/power-bi/guidance/star-schema",
    "requiere": [
      "analisis-de-datos/excel/modelo-de-datos-y-power-pivot/clave-principal-y-clave-externa",
      "analisis-de-datos/excel/modelo-de-datos-y-power-pivot/claves-relaciones-y-cardinalidad"
    ],
    "respuesta": [
      {
        "datos": [
          {
            "type": "text",
            "value": "De hechos. Cada fila es algo que pasó, y el correo de Ana sale tres veces. No hay nada que sumar, pero puedes contar filas: hubo 5 contactos."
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
                    "value": "entradas es la de hechos: cada fila es una venta. películas es la de dimensiones: cada fila describe una película."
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
                    "value": "drama, 21: las entradas 1, 3 y 4, 8 + 5 + 8. comedia, 8."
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
                    "value": "entradas gana 200 filas. películas sigue con 2."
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
      "tabla de hechos",
      "tablas de hechos",
      "tabla de dimensiones",
      "tablas de dimensiones"
    ],
    "titulo": "Tablas de hechos y de dimensiones"
  },
  "analisis-de-datos/excel/modelo-de-datos-y-power-pivot/ventana-de-power-pivot": {
    "anticipa": [
      "tabla-dinamica-del-modelo"
    ],
    "comprueba": [
      {
        "datos": [
          {
            "type": "text",
            "value": "¿Qué vista abres para contestar cada pregunta?"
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
                    "value": "¿Está tCustomers unida a otra tabla?"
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
                    "value": "¿Qué país tiene Marta?"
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
    "definicion": [
      {
        "datos": [
          {
            "children": [
              {
                "type": "text",
                "value": "Power Pivot"
              }
            ],
            "type": "strong"
          },
          {
            "type": "text",
            "value": " es un complemento de Excel para Windows, es decir, una pieza que se le añade. Pone una pestaña más en la cinta y abre el modelo de datos en una ventana propia. Muchas ediciones de Excel ya lo traen, pero hay que activarlo una vez."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "La ventana enseña el modelo de dos maneras:"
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
                    "value": "Vista de datos (Data View): las filas de una tabla. Abajo hay una pestaña por cada tabla."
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
                    "value": "Vista de diagrama (Diagram View): un dibujo. Cada tabla es una caja con los nombres de sus columnas, y cada relación, una línea entre dos cajas."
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
            "value": "Las filas se leen aquí, pero se corrigen en la hoja."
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
                "value": "Trabaja en modelo.xlsx, con la relación de la ficha «Modelo de datos y Power Pivot»."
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
                        "value": "Activa el complemento; solo hace falta la primera vez. Pulsa estos nombres, en este orden:"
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
              "descripcion": "Seis pasos en orden. Archivo, File. Opciones, Options. Complementos, Add-ins. Administrar, Manage. Complementos COM, COM Add-ins. Ir, Go.",
              "operacion": null,
              "tablas": [
                {
                  "columnas": [
                    {
                      "nombre": "en español",
                      "resaltada": false
                    },
                    {
                      "nombre": "en inglés",
                      "resaltada": false
                    }
                  ],
                  "filas": [
                    [
                      {
                        "resaltada": false,
                        "valor": "Archivo"
                      },
                      {
                        "resaltada": false,
                        "valor": "File"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "Opciones"
                      },
                      {
                        "resaltada": false,
                        "valor": "Options"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "Complementos"
                      },
                      {
                        "resaltada": false,
                        "valor": "Add-ins"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "Administrar"
                      },
                      {
                        "resaltada": false,
                        "valor": "Manage"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "Complementos COM"
                      },
                      {
                        "resaltada": false,
                        "valor": "COM Add-ins"
                      }
                    ],
                    [
                      {
                        "resaltada": false,
                        "valor": "Ir"
                      },
                      {
                        "resaltada": false,
                        "valor": "Go"
                      }
                    ]
                  ],
                  "nombre": "qué pulsar"
                }
              ]
            },
            "tipo": "datos"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Archivo está en la cinta. En la pantalla que se abre, Opciones está abajo a la izquierda; si no cabe, está dentro del último botón (Más…, More…). Se abre un cuadro. Complementos está en la lista de la izquierda, y Administrar es una lista desplegable, abajo. Ahí eliges Complementos COM; COM es el nombre de una clase de complementos."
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
                        "value": "Marca el cuadrito de Microsoft Power Pivot for Excel y pulsa Aceptar (OK). En la cinta aparece una pestaña nueva, Power Pivot:"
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
                "columnas": "minmax(0, 1fr)",
                "id": "excel-complementos",
                "nombre": "Excel · Complementos",
                "plantilla": "\"titulo\" \"complementos\" \"botones\""
              },
              "descripcion": "El cuadro Complementos COM, con la lista recortada. Está marcado Microsoft Power Pivot for Excel. Debajo están los botones Aceptar y Cancelar.",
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
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Complementos COM"
                },
                {
                  "activa": null,
                  "area": "complementos",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en el centro, con un cuadrito por complemento",
                  "elegido": null,
                  "en": "Add-ins available",
                  "es": "Complementos disponibles",
                  "id": "complementos",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": [
                    "☑ Microsoft Power Pivot for Excel"
                  ]
                },
                {
                  "activa": null,
                  "area": "botones",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "junto a la lista",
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
                        "value": "En la pestaña Power Pivot, pulsa Administrar, el primer botón de la izquierda. Se abre otra ventana con las filas de una tabla. Abajo, haz clic en la pestaña tSales:"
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
                "id": "excel-power-pivot",
                "nombre": "Excel · ventana de Power Pivot",
                "plantilla": "\"titulo\" \"cinta\" \"boton\" \"lista\" \"formula\" \"vista\" \"calculo\" \"diagrama\" \"tablas\" \"estado\""
              },
              "descripcion": "La ventana de Power Pivot con los ocho pedidos de tSales. Se ven order_id, customer_id y amount. Abajo hay dos pestañas, tSales, elegida, y tCustomers.",
              "hoja": null,
              "vista": {
                "columnas": [
                  {
                    "elegida": false,
                    "nombre": "order_id",
                    "tipo": "entero"
                  },
                  {
                    "elegida": false,
                    "nombre": "customer_id",
                    "tipo": "texto"
                  },
                  {
                    "elegida": false,
                    "nombre": "amount",
                    "tipo": "entero"
                  }
                ],
                "filas": [
                  [
                    {
                      "valor": "101"
                    },
                    {
                      "valor": "C1"
                    },
                    {
                      "valor": "200"
                    }
                  ],
                  [
                    {
                      "valor": "102"
                    },
                    {
                      "valor": "C2"
                    },
                    {
                      "valor": "300"
                    }
                  ],
                  [
                    {
                      "valor": "103"
                    },
                    {
                      "valor": "C1"
                    },
                    {
                      "valor": "600"
                    }
                  ],
                  [
                    {
                      "valor": "104"
                    },
                    {
                      "valor": "C3"
                    },
                    {
                      "valor": "300"
                    }
                  ],
                  [
                    {
                      "valor": "105"
                    },
                    {
                      "valor": "C2"
                    },
                    {
                      "valor": "100"
                    }
                  ],
                  [
                    {
                      "valor": "106"
                    },
                    {
                      "valor": "C1"
                    },
                    {
                      "valor": "200"
                    }
                  ],
                  [
                    {
                      "valor": "107"
                    },
                    {
                      "valor": "C4"
                    },
                    {
                      "valor": "300"
                    }
                  ],
                  [
                    {
                      "valor": "108"
                    },
                    {
                      "valor": "C3"
                    },
                    {
                      "valor": "100"
                    }
                  ]
                ]
              },
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba de la ventana",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Power Pivot para Excel"
                },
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
                    "Diseñar",
                    "Avanzadas"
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
                  "donde": "debajo del botón, al pulsarlo",
                  "elegido": null,
                  "en": "Button list",
                  "es": "Lista del botón",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la cinta, encima de los datos",
                  "elegido": null,
                  "en": "Formula Bar",
                  "es": "Barra de fórmulas",
                  "id": "barra-de-formulas",
                  "prefijo": "fx",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "vista",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en el centro de la ventana",
                  "elegido": null,
                  "en": "Data View",
                  "es": "Vista de datos",
                  "id": "datos",
                  "prefijo": null,
                  "previa": true,
                  "propio": false,
                  "resaltada": true,
                  "sinTipos": true,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "calculo",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de los datos",
                  "elegido": null,
                  "en": "Calculation Area",
                  "es": "Área de cálculo",
                  "id": "area-de-calculo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "diagrama",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en el centro de la ventana",
                  "elegido": null,
                  "en": "Diagram View",
                  "es": "Vista de diagrama",
                  "id": "diagrama",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "tablas",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de los datos",
                  "elegido": "tSales",
                  "en": "Table tabs",
                  "es": "Pestañas de las tablas",
                  "id": "tablas",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "tSales",
                    "tCustomers"
                  ]
                },
                {
                  "activa": null,
                  "area": "estado",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "abajo de la ventana",
                  "elegido": null,
                  "en": "Status Bar",
                  "es": "Barra de estado",
                  "id": "estado",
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
            "datos": [
              {
                "type": "text",
                "value": "La figura muestra 3 de las 9 columnas."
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
                        "value": "Haz clic en la pestaña tCustomers. Ahora ves los cinco clientes. A Leo le falta el país, igual que en la hoja:"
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
                "id": "excel-power-pivot",
                "nombre": "Excel · ventana de Power Pivot",
                "plantilla": "\"titulo\" \"cinta\" \"boton\" \"lista\" \"formula\" \"vista\" \"calculo\" \"diagrama\" \"tablas\" \"estado\""
              },
              "descripcion": "La ventana de Power Pivot con la pestaña tCustomers elegida. Cinco clientes. C1 Ana, C2 Luis y C5 Eva, de Mexico. C3 Marta, de Spain. C4 Leo, con el país vacío.",
              "hoja": null,
              "vista": {
                "columnas": [
                  {
                    "elegida": false,
                    "nombre": "customer_id",
                    "tipo": "texto"
                  },
                  {
                    "elegida": false,
                    "nombre": "name",
                    "tipo": "texto"
                  },
                  {
                    "elegida": false,
                    "nombre": "country",
                    "tipo": "texto"
                  }
                ],
                "filas": [
                  [
                    {
                      "valor": "C1"
                    },
                    {
                      "valor": "Ana"
                    },
                    {
                      "valor": "Mexico"
                    }
                  ],
                  [
                    {
                      "valor": "C2"
                    },
                    {
                      "valor": "Luis"
                    },
                    {
                      "valor": "Mexico"
                    }
                  ],
                  [
                    {
                      "valor": "C3"
                    },
                    {
                      "valor": "Marta"
                    },
                    {
                      "valor": "Spain"
                    }
                  ],
                  [
                    {
                      "valor": "C4"
                    },
                    {
                      "valor": "Leo"
                    },
                    {
                      "valor": ""
                    }
                  ],
                  [
                    {
                      "valor": "C5"
                    },
                    {
                      "valor": "Eva"
                    },
                    {
                      "valor": "Mexico"
                    }
                  ]
                ]
              },
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba de la ventana",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Power Pivot para Excel"
                },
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
                    "Diseñar",
                    "Avanzadas"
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
                  "donde": "debajo del botón, al pulsarlo",
                  "elegido": null,
                  "en": "Button list",
                  "es": "Lista del botón",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la cinta, encima de los datos",
                  "elegido": null,
                  "en": "Formula Bar",
                  "es": "Barra de fórmulas",
                  "id": "barra-de-formulas",
                  "prefijo": "fx",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "vista",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en el centro de la ventana",
                  "elegido": null,
                  "en": "Data View",
                  "es": "Vista de datos",
                  "id": "datos",
                  "prefijo": null,
                  "previa": true,
                  "propio": false,
                  "resaltada": true,
                  "sinTipos": true,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "calculo",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de los datos",
                  "elegido": null,
                  "en": "Calculation Area",
                  "es": "Área de cálculo",
                  "id": "area-de-calculo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "diagrama",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en el centro de la ventana",
                  "elegido": null,
                  "en": "Diagram View",
                  "es": "Vista de diagrama",
                  "id": "diagrama",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "tablas",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de los datos",
                  "elegido": "tCustomers",
                  "en": "Table tabs",
                  "es": "Pestañas de las tablas",
                  "id": "tablas",
                  "prefijo": null,
                  "previa": false,
                  "propio": true,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": [
                    "tSales",
                    "tCustomers"
                  ]
                },
                {
                  "activa": null,
                  "area": "estado",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "abajo de la ventana",
                  "elegido": null,
                  "en": "Status Bar",
                  "es": "Barra de estado",
                  "id": "estado",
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
                        "value": "En la pestaña Inicio (Home) de esa ventana, pulsa Vista de diagrama."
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
        "id": "analisis-de-datos/excel/modelo-de-datos-y-power-pivot/ventana-de-power-pivot/1",
        "resultado": [
          {
            "datos": {
              "app": {
                "acento": "#107c41",
                "columnas": "minmax(0, 1fr)",
                "id": "excel-power-pivot",
                "nombre": "Excel · ventana de Power Pivot",
                "plantilla": "\"titulo\" \"cinta\" \"boton\" \"lista\" \"formula\" \"vista\" \"calculo\" \"diagrama\" \"tablas\" \"estado\""
              },
              "descripcion": "La vista de diagrama. A la izquierda, tSales, con cinco de sus columnas. A la derecha, tCustomers, con customer_id, name y country. Una línea une las dos columnas customer_id. Junto a tSales hay un asterisco y junto a tCustomers, un 1. En la línea, una flecha apunta hacia tSales.",
              "hoja": null,
              "modelo": {
                "relaciones": [
                  {
                    "a": {
                      "columna": "customer_id",
                      "tabla": "tCustomers"
                    },
                    "de": {
                      "columna": "customer_id",
                      "tabla": "tSales"
                    }
                  }
                ],
                "tablas": [
                  {
                    "columnas": [
                      "order_id",
                      "order_date",
                      "customer_id",
                      "product_id",
                      "amount"
                    ],
                    "nombre": "tSales"
                  },
                  {
                    "columnas": [
                      "customer_id",
                      "name",
                      "country"
                    ],
                    "nombre": "tCustomers"
                  }
                ]
              },
              "zonas": [
                {
                  "activa": null,
                  "area": "titulo",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "arriba de la ventana",
                  "elegido": null,
                  "en": "Title Bar",
                  "es": "Barra de título",
                  "id": "barra-de-titulo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": "Power Pivot para Excel"
                },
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
                    "Diseñar",
                    "Avanzadas"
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
                  "valor": "Vista de diagrama"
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
                  "en": "Button list",
                  "es": "Lista del botón",
                  "id": "lista",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "formula",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de la cinta, encima de los datos",
                  "elegido": null,
                  "en": "Formula Bar",
                  "es": "Barra de fórmulas",
                  "id": "barra-de-formulas",
                  "prefijo": "fx",
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "vista",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "en el centro de la ventana",
                  "elegido": null,
                  "en": "Data View",
                  "es": "Vista de datos",
                  "id": "datos",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": true,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "calculo",
                  "boton": null,
                  "columna": true,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de los datos",
                  "elegido": null,
                  "en": "Calculation Area",
                  "es": "Área de cálculo",
                  "id": "area-de-calculo",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "diagrama",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": true,
                  "donde": "en el centro de la ventana",
                  "elegido": null,
                  "en": "Diagram View",
                  "es": "Vista de diagrama",
                  "id": "diagrama",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": true,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "tablas",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "debajo de los datos",
                  "elegido": null,
                  "en": "Table tabs",
                  "es": "Pestañas de las tablas",
                  "id": "tablas",
                  "prefijo": null,
                  "previa": false,
                  "propio": false,
                  "resaltada": false,
                  "sinTipos": false,
                  "valor": null
                },
                {
                  "activa": null,
                  "area": "estado",
                  "boton": null,
                  "columna": false,
                  "cuadricula": false,
                  "diagrama": false,
                  "donde": "abajo de la ventana",
                  "elegido": null,
                  "en": "Status Bar",
                  "es": "Barra de estado",
                  "id": "estado",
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
                        "value": "Cada caja es una tabla. La figura muestra solo cinco columnas de tSales."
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
                        "value": "La línea es la relación que creaste. Haz clic en ella y Excel señala las dos columnas que une."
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
                        "value": "El 1 está junto a la tabla donde cada código aparece una sola vez. El asterisco (*) está junto a la tabla donde un código puede repetirse."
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
                        "value": "La flecha va de la tabla que da los grupos a la tabla que se suma. En un resumen por países, tCustomers dice qué clientes son de Spain, y en tSales cuentan solo los pedidos de esos clientes."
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
                "value": "En tu pantalla las cajas pueden estar en otro sitio. Se mueven arrastrando su título, y eso no cambia el modelo."
              }
            ],
            "tipo": "texto"
          },
          {
            "datos": [
              {
                "type": "text",
                "value": "Cierra esta ventana con la X de su esquina. El libro sigue abierto. Guárdalo."
              }
            ],
            "tipo": "texto"
          }
        ],
        "titulo": "Abrir el modelo"
      }
    ],
    "ejercicio": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Este es el modelo de una clínica veterinaria:"
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "app": {
            "acento": "#107c41",
            "columnas": "minmax(0, 1fr)",
            "id": "excel-power-pivot",
            "nombre": "Excel · ventana de Power Pivot",
            "plantilla": "\"titulo\" \"cinta\" \"boton\" \"lista\" \"formula\" \"vista\" \"calculo\" \"diagrama\" \"tablas\" \"estado\""
          },
          "descripcion": "La vista de diagrama con tres tablas. tCitas tiene cita, mascota y fecha. tMascotas tiene mascota, nombre y especie. Una línea une las dos columnas mascota, con un asterisco junto a tCitas y un 1 junto a tMascotas. tPrecios, con servicio y precio, no tiene ninguna línea.",
          "hoja": null,
          "modelo": {
            "relaciones": [
              {
                "a": {
                  "columna": "mascota",
                  "tabla": "tMascotas"
                },
                "de": {
                  "columna": "mascota",
                  "tabla": "tCitas"
                }
              }
            ],
            "tablas": [
              {
                "columnas": [
                  "cita",
                  "mascota",
                  "fecha"
                ],
                "nombre": "tCitas"
              },
              {
                "columnas": [
                  "mascota",
                  "nombre",
                  "especie"
                ],
                "nombre": "tMascotas"
              },
              {
                "columnas": [
                  "servicio",
                  "precio"
                ],
                "nombre": "tPrecios"
              }
            ]
          },
          "zonas": [
            {
              "activa": null,
              "area": "titulo",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "arriba de la ventana",
              "elegido": null,
              "en": "Title Bar",
              "es": "Barra de título",
              "id": "barra-de-titulo",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": "Power Pivot para Excel"
            },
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
                "Diseñar",
                "Avanzadas"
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
              "valor": "Vista de diagrama"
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
              "en": "Button list",
              "es": "Lista del botón",
              "id": "lista",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": null
            },
            {
              "activa": null,
              "area": "formula",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo de la cinta, encima de los datos",
              "elegido": null,
              "en": "Formula Bar",
              "es": "Barra de fórmulas",
              "id": "barra-de-formulas",
              "prefijo": "fx",
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": null
            },
            {
              "activa": null,
              "area": "vista",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "en el centro de la ventana",
              "elegido": null,
              "en": "Data View",
              "es": "Vista de datos",
              "id": "datos",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": true,
              "valor": null
            },
            {
              "activa": null,
              "area": "calculo",
              "boton": null,
              "columna": true,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo de los datos",
              "elegido": null,
              "en": "Calculation Area",
              "es": "Área de cálculo",
              "id": "area-de-calculo",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": null
            },
            {
              "activa": null,
              "area": "diagrama",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": true,
              "donde": "en el centro de la ventana",
              "elegido": null,
              "en": "Diagram View",
              "es": "Vista de diagrama",
              "id": "diagrama",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": true,
              "sinTipos": false,
              "valor": null
            },
            {
              "activa": null,
              "area": "tablas",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "debajo de los datos",
              "elegido": null,
              "en": "Table tabs",
              "es": "Pestañas de las tablas",
              "id": "tablas",
              "prefijo": null,
              "previa": false,
              "propio": false,
              "resaltada": false,
              "sinTipos": false,
              "valor": null
            },
            {
              "activa": null,
              "area": "estado",
              "boton": null,
              "columna": false,
              "cuadricula": false,
              "diagrama": false,
              "donde": "abajo de la ventana",
              "elegido": null,
              "en": "Status Bar",
              "es": "Barra de estado",
              "id": "estado",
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
                    "value": "¿Cuántas relaciones hay y qué columnas unen?"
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
                    "value": "¿En qué tabla puede aparecer varias veces la misma mascota? ¿Qué signo lo dice?"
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
                    "value": "¿Qué tabla está suelta? ¿Podrías unirla con tCitas tal como está?"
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
    "ensena": "ventana-de-power-pivot",
    "error": [
      {
        "datos": [
          {
            "type": "text",
            "value": "Querer corregir un dato en esta ventana. Haces clic en el nombre de Ana, escribes y no pasa nada, porque la ventana solo muestra lo que hay en las hojas. El nombre se corrige en la hoja de clientes (Customers), y el modelo lo toma de ahí."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "No escribas ahora el país que le falta a Leo. Las fichas siguientes enseñan qué pasa cuando falta."
          }
        ],
        "tipo": "texto"
      }
    ],
    "id": "analisis-de-datos/excel/modelo-de-datos-y-power-pivot/ventana-de-power-pivot",
    "idea": [
      {
        "datos": [
          {
            "type": "text",
            "value": "En una casa ves las habitaciones, pero no los tubos que van por dentro de las paredes. El plano enseña las dos cosas. Si algo se rompe, lo arreglas en la casa, no en el plano."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": [
          {
            "type": "text",
            "value": "Las hojas son las habitaciones, las relaciones son los tubos y Power Pivot te abre el plano."
          }
        ],
        "tipo": "texto"
      },
      {
        "datos": {
          "descripcion": "El libro modelo.xlsx tiene dos partes. Una son las hojas, lo que ves al abrir el libro. La otra es el modelo, que se ve con Power Pivot. Dentro del modelo están tSales, tCustomers y la relación entre las dos.",
          "pasos": [],
          "raices": [
            {
              "hijos": [
                {
                  "hijos": [],
                  "rotulo": "Las hojas · lo que ves al abrir el libro"
                },
                {
                  "hijos": [
                    {
                      "hijos": [],
                      "rotulo": "tSales"
                    },
                    {
                      "hijos": [],
                      "rotulo": "tCustomers"
                    },
                    {
                      "hijos": [],
                      "rotulo": "la relación entre las dos"
                    }
                  ],
                  "rotulo": "El modelo · se ve con Power Pivot"
                }
              ],
              "rotulo": "modelo.xlsx"
            }
          ],
          "relaciones": [
            "modelo.xlsx contiene Las hojas · lo que ves al abrir el libro",
            "modelo.xlsx contiene El modelo · se ve con Power Pivot",
            "El modelo · se ve con Power Pivot contiene tSales",
            "El modelo · se ve con Power Pivot contiene tCustomers",
            "El modelo · se ve con Power Pivot contiene la relación entre las dos"
          ],
          "tipo": "contenedor"
        },
        "tipo": "diagrama"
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
                    "value": "Si Microsoft Power Pivot for Excel no está en la lista, tu edición de Excel no lo trae. El botón Relaciones de la pestaña Datos funciona igual, y las figuras te enseñan lo que verías aquí."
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
                    "value": "El nombre del complemento cambia un poco con la versión."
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
            "value": "A abrir la ventana de Power Pivot para ver qué tablas tiene un modelo de datos y cómo están unidas."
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
            "value": "Has unido dos tablas, pero en las hojas no se nota nada. Dentro de un mes, quien abra el libro querrá saber qué hay en ese modelo. Con dos tablas aún te acuerdas. Con cinco, ya no."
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
            "value": "Los datos contestan «¿qué hay?». El diagrama contesta «¿qué se une con qué?»."
          }
        ],
        "tipo": "texto"
      }
    ],
    "referencia": "https://support.microsoft.com/es-es/Excel/start-the-power-pivot-add-in-for-excel",
    "requiere": [
      "analisis-de-datos/excel/modelo-de-datos-y-power-pivot/definicion"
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
                    "value": "La vista de diagrama. Si de la caja sale una línea, está unida."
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
                    "value": "La vista de datos, en la pestaña tCustomers. Marta tiene Spain."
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
    "solucion": [
      {
        "datos": {
          "items": [
            [
              {
                "datos": [
                  {
                    "type": "text",
                    "value": "Una. Une la columna mascota de tCitas con la columna mascota de tMascotas."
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
                    "value": "En tCitas, que tiene el asterisco. Una mascota puede ir a la clínica muchas veces."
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
                    "value": "tPrecios. No puedes unirla, porque las dos tablas no comparten ninguna columna. Antes habría que apuntar en cada cita qué servicio se hizo."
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
      "Power Pivot"
    ],
    "titulo": "Ventana de Power Pivot"
  }
};

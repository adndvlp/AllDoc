// Generado desde specs/go.md por scripts/prepare-go-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/go/texto/definicion",
    "remember": "Distingue bytes, puntos de código y caracteres percibidos cuando cuentes texto.",
    "note": "Un string puede contener bytes que no formen UTF-8 válido.",
    "related": [
      "lenguajes/go/tipos/tipos-texto",
      "lenguajes/go/texto/utf8-range"
    ],
    "reference": "https://go.dev/ref/spec#String_types",
    "examples": [
      {
        "id": "go/texto/definicion/mostrar-etiqueta",
        "title": "Leer una etiqueta con acento",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tetiqueta := \"Café\"\n\tfmt.Println(etiqueta, etiqueta[0])\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Muestra el texto y lee su primer byte como un número.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Café 67\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Café 67\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/texto/literales",
    "remember": "Usa un literal raw para conservar las barras invertidas de un texto.",
    "note": "Un literal raw admite saltos de línea y no puede contener su propio delimitador.",
    "reference": "https://go.dev/ref/spec#String_literals",
    "examples": [
      {
        "id": "go/texto/literales/comparar-escapes",
        "title": "Comparar un salto con una barra literal",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tfmt.Printf(\"%q %q\\n\", \"fila\\n2\", `fila\\n2`)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Muestra dos cadenas con formato entrecomillado para distinguir sus bytes.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "\"fila\\n2\" \"fila\\\\n2\"\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "\"fila\\n2\" \"fila\\\\n2\"\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/texto/indices-longitud",
    "remember": "Usa límites en fronteras de UTF-8 si quieres mantener completo un punto de código.",
    "note": "Cortar en medio de una secuencia multibyte puede producir texto UTF-8 inválido.",
    "related": [
      "lenguajes/go/texto/utf8-range"
    ],
    "reference": "https://go.dev/ref/spec#Slice_expressions",
    "examples": [
      {
        "id": "go/texto/indices-longitud/extraer-sufijo",
        "title": "Recortar una etiqueta por bytes",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tetiqueta := \"Café\"\n\tfmt.Println(len(etiqueta), etiqueta[3], etiqueta[:3], etiqueta[3:])\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Extrae las tres letras ASCII y después la letra que ocupa dos bytes.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "5 195 Caf é\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "5 195 Caf é\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/texto/utf8-range",
    "remember": "En `Café`, la `é` empieza en el byte 3 y ocupa dos bytes.",
    "note": "Una codificación inválida en la cadena produce la runa de reemplazo y avanza un byte. Una runa puede ser solo parte de un carácter percibido.",
    "related": [
      "lenguajes/go/texto/indices-longitud",
      "lenguajes/go/texto/unicode"
    ],
    "reference": "https://go.dev/ref/spec#For_range",
    "examples": [
      {
        "id": "go/texto/utf8-range/contar-cafe",
        "title": "Contar bytes y recorrer runas de Café",
        "language": "go",
        "code": "package main\n\nimport (\n\t\"fmt\"\n\t\"strings\"\n\t\"unicode/utf8\"\n)\n\nfunc main() {\n\tetiqueta := \"Café\"\n\tfmt.Printf(\"%d bytes, %d runas\\n\", len(etiqueta), utf8.RuneCountInString(etiqueta))\n\tposiciones := make([]string, 0)\n\tfor indice, runa := range etiqueta {\n\t\tposiciones = append(posiciones, fmt.Sprintf(\"%d:%c\", indice, runa))\n\t}\n\tfmt.Println(strings.Join(posiciones, \" \"))\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Compara la longitud en bytes con el conteo de runas y muestra cada índice.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "5 bytes, 4 runas\n0:C 1:a 2:f 3:é\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "5 bytes, 4 runas\n0:C 1:a 2:f 3:é\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/texto/bytes-runas",
    "remember": "Modificar un elemento del slice deja intacta la cadena original.",
    "note": "Al convertir las runas de vuelta a `string`, Go codifica sus puntos de código en UTF-8.",
    "related": [
      "lenguajes/go/texto/utf8-range"
    ],
    "reference": "https://go.dev/ref/spec#Conversions_to_and_from_a_string_type",
    "examples": [
      {
        "id": "go/texto/bytes-runas/editar-primera-runa",
        "title": "Cambiar una letra en una copia",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tetiqueta := \"Café\"\n\tbytes := []byte(etiqueta)\n\trunas := []rune(etiqueta)\n\trunas[0] = 'c'\n\tfmt.Println(etiqueta, string(runas), len(bytes), len(runas))\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Convierte la etiqueta a bytes y a runas, y reconstruye texto tras editar la primera runa.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Café café 5 4\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Café café 5 4\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/texto/strings",
    "remember": "Recoge el resultado de la transformación para seguir trabajando con él.",
    "note": "`Split` usa el separador exacto. `Fields` separa por secuencias de espacios Unicode.",
    "related": [
      "lenguajes/go/texto/builder"
    ],
    "reference": "https://go.dev/pkg/strings/",
    "examples": [
      {
        "id": "go/texto/strings/limpiar-categorias",
        "title": "Limpiar y unir categorías",
        "language": "go",
        "code": "package main\n\nimport (\n\t\"fmt\"\n\t\"strings\"\n)\n\nfunc main() {\n\tcategorias := strings.Split(\" bebidas , alimentos \", \",\")\n\tfor i, categoria := range categorias {\n\t\tcategorias[i] = strings.TrimSpace(categoria)\n\t}\n\tfmt.Println(strings.Join(categorias, \" | \"))\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Separa una lista por comas y recorta los espacios de cada campo.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "bebidas | alimentos\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "bebidas | alimentos\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/texto/strconv",
    "remember": "Al leer un valor, comprueba el error antes de usar el resultado.",
    "note": "`Atoi` espera un entero decimal representable como `int`.",
    "reference": "https://go.dev/pkg/strconv/",
    "examples": [
      {
        "id": "go/texto/strconv/validar-existencia",
        "title": "Validar un conteo escrito como texto",
        "language": "go",
        "code": "package main\n\nimport (\n\t\"fmt\"\n\t\"strconv\"\n)\n\nfunc main() {\n\tfor _, entrada := range []string{\"12\", \"siete\"} {\n\t\tcantidad, err := strconv.Atoi(entrada)\n\t\tif err != nil {\n\t\t\tfmt.Println(\"Dato inválido:\", entrada)\n\t\t\tcontinue\n\t\t}\n\t\tfmt.Println(strconv.Itoa(cantidad + 5))\n\t}\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Convierte un dato válido, reconvierte el total a texto y verifica un dato inválido.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "17\nDato inválido: siete\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "17\nDato inválido: siete\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/texto/unicode",
    "remember": "Valida UTF-8 antes de tratar bytes externos como texto.",
    "note": "La clasificación de una runa y la validez de una secuencia de bytes son comprobaciones distintas.",
    "related": [
      "lenguajes/go/texto/utf8-range"
    ],
    "reference": "https://go.dev/pkg/unicode/",
    "examples": [
      {
        "id": "go/texto/unicode/validar-etiqueta",
        "title": "Clasificar una letra y validar sus bytes",
        "language": "go",
        "code": "package main\n\nimport (\n\t\"fmt\"\n\t\"unicode\"\n\t\"unicode/utf8\"\n)\n\nfunc main() {\n\tfmt.Printf(\"%t %c %t %t\\n\", unicode.IsLetter('é'), unicode.ToUpper('é'), utf8.ValidString(\"Café\"), utf8.ValidString(\"\\xff\"))\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Prueba una letra con acento y una secuencia que contiene un byte inválido.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "true É true false\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "true É true false\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/texto/builder",
    "remember": "Usa su valor cero directamente y evita copiar un Builder que ya recibió contenido.",
    "related": [
      "lenguajes/go/texto/strings"
    ],
    "reference": "https://go.dev/pkg/strings/#Builder",
    "examples": [
      {
        "id": "go/texto/builder/armar-resumen",
        "title": "Construir una etiqueta de inventario",
        "language": "go",
        "code": "package main\n\nimport (\n\t\"fmt\"\n\t\"strings\"\n)\n\nfunc main() {\n\tvar texto strings.Builder\n\ttexto.WriteString(\"Café\")\n\ttexto.WriteRune(' ')\n\ttexto.WriteRune('·')\n\tfmt.Fprintf(&texto, \" %d unidades\", 4)\n\tfmt.Println(texto.String())\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Combina el nombre, un separador y un valor formateado.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Café · 4 unidades\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "Café · 4 unidades\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];

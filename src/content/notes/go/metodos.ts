// Generado desde specs/go.md por scripts/prepare-go-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/go/metodos/definicion",
    "remember": "Usa el receptor para acceder a los datos del valor al que pertenece la operación.",
    "related": [
      "lenguajes/go/metodos/receptor"
    ],
    "reference": "https://go.dev/ref/spec#Method_declarations",
    "examples": [
      {
        "id": "go/metodos/definicion/comprobar-stock",
        "title": "Consultar disponibilidad desde un método",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\ntype Producto struct {\n\tStock int\n}\n\nfunc (p Producto) Disponible() bool {\n\treturn p.Stock > 0\n}\nfunc main() {\n\tcafe := Producto{Stock: 4}\n\tte := Producto{}\n\tfmt.Println(cafe.Disponible(), te.Disponible())\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Define un método que indica si el producto tiene existencias.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "true false\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "true false\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/metodos/receptor",
    "remember": "Lee el receptor como el valor sobre el que opera el método y los parámetros como los datos que recibe la llamada.",
    "note": "En esta forma básica, el tipo base del receptor se define en el mismo paquete. Un receptor puede ser un valor de ese tipo o un puntero a él.",
    "related": [
      "lenguajes/go/metodos/valor-puntero",
      "lenguajes/go/metodos/valores-expresiones"
    ],
    "reference": "https://go.dev/ref/spec#Method_declarations",
    "examples": [
      {
        "id": "go/metodos/receptor/comparar-pedido",
        "title": "Consultar si el stock alcanza para un pedido",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\ntype Producto struct {\n\tStock int\n}\n\nfunc (p Producto) Suficiente(necesarias int) bool {\n\treturn p.Stock >= necesarias\n}\nfunc main() {\n\tproducto := Producto{Stock: 4}\n\tfmt.Println(producto.Suficiente(3), producto.Suficiente(7))\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Usa el stock del receptor y la cantidad que llega por parámetro.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "true false\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "true false\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/metodos/valor-puntero",
    "remember": "Cuando la variable es direccionable, `producto.Reponer(3)` puede abreviar `(&producto).Reponer(3)`.",
    "note": "Si una estructura contiene datos referenciados, copiar el receptor conserva acceso a esos datos.",
    "related": [
      "lenguajes/go/metodos/method-set",
      "lenguajes/go/funciones/paso-valor"
    ],
    "reference": "https://go.dev/ref/spec#Calls",
    "examples": [
      {
        "id": "go/metodos/valor-puntero/comparar-mutacion",
        "title": "Comparar cambios en una copia y en el producto",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\ntype Producto struct {\n\tStock int\n}\n\nfunc (p Producto) ConIngreso(cantidad int) Producto {\n\tp.Stock += cantidad\n\treturn p\n}\nfunc (p *Producto) Reponer(cantidad int) {\n\tp.Stock += cantidad\n}\nfunc main() {\n\tproducto := Producto{Stock: 4}\n\tcopia := producto.ConIngreso(3)\n\tfmt.Println(copia.Stock, producto.Stock)\n\tproducto.Reponer(3)\n\tfmt.Println(producto.Stock)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Obtén una copia ajustada y luego repón el stock del producto original.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "7 4\n7\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "7 4\n7\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/metodos/method-set",
    "remember": "Si la interfaz exige un método con receptor puntero, asígnale `*T`.",
    "note": "La abreviatura de una llamada sobre una variable direccionable no amplía el conjunto de métodos del tipo de esa variable.",
    "related": [
      "lenguajes/go/metodos/valor-puntero",
      "lenguajes/go/interfaces/satisfaccion"
    ],
    "reference": "https://go.dev/ref/spec#Method_sets",
    "examples": [
      {
        "id": "go/metodos/method-set/rechazar-receptor-valor",
        "title": "Rechazar un valor con un método de puntero",
        "language": "go",
        "code": "package main\n\ntype Producto struct {\n\tStock int\n}\n\nfunc (p *Producto) Reponer(cantidad int) {\n\tp.Stock += cantidad\n}\n\ntype Reponedor interface {\n\tReponer(int)\n}\n\nvar _ Reponedor = Producto{}\n\nfunc main() {}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Intenta satisfacer Reponedor con un Producto cuyo método Reponer tiene receptor puntero.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "diagnostico",
        "expected": {
          "fragment": "method Reponer has pointer receiver",
          "line": 15
        },
        "textOutput": "method Reponer has pointer receiver",
        "resultLabel": "Ver diagnóstico esperado"
      },
      {
        "id": "go/metodos/method-set/satisfacer-con-puntero",
        "title": "Satisfacer la interfaz con un puntero",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\ntype Producto struct {\n\tStock int\n}\n\nfunc (p *Producto) Reponer(cantidad int) {\n\tp.Stock += cantidad\n}\n\ntype Reponedor interface {\n\tReponer(int)\n}\n\nfunc main() {\n\tproducto := Producto{Stock: 4}\n\tvar reponedor Reponedor = &producto\n\treponedor.Reponer(3)\n\tfmt.Println(producto.Stock)\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Usa la dirección del producto y comprueba que el método actualiza su stock.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "7\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "7\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/metodos/promocion",
    "remember": "Usa el nombre del campo embebido para elegir explícitamente un método cuando haya colisión.",
    "note": "La promoción también influye en el conjunto de métodos del tipo exterior. Los campos embebidos de valor y de puntero tienen reglas distintas.",
    "related": [
      "lenguajes/go/estructuras/embedding",
      "lenguajes/go/metodos/method-set"
    ],
    "reference": "https://go.dev/ref/spec#Selectors",
    "examples": [
      {
        "id": "go/metodos/promocion/elegir-origen",
        "title": "Elegir el método de cada campo embebido",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\ntype Almacen struct {\n\tStock int\n}\n\nfunc (a Almacen) Unidades() int { return a.Stock }\nfunc (Almacen) Canal() string   { return \"almacén\" }\n\ntype Tienda struct{}\n\nfunc (Tienda) Canal() string { return \"tienda\" }\n\ntype Inventario struct {\n\tAlmacen\n\tTienda\n}\n\nfunc main() {\n\tinventario := Inventario{Almacen: Almacen{Stock: 4}}\n\tfmt.Println(inventario.Unidades())\n\tfmt.Println(inventario.Almacen.Canal(), inventario.Tienda.Canal())\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Llama a un método promovido y usa rutas explícitas para dos métodos con nombres iguales.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "4\nalmacén tienda\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "4\nalmacén tienda\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/go/metodos/valores-expresiones",
    "remember": "Usa una expresión de método si la misma función se aplicará a varias instancias.",
    "note": "Un valor de método evalúa y guarda su receptor al crearse. Si el receptor es un puntero, el método conserva acceso a la variable señalada.",
    "related": [
      "lenguajes/go/metodos/receptor",
      "lenguajes/go/funciones/funciones-valor"
    ],
    "reference": "https://go.dev/ref/spec#Method_values",
    "examples": [
      {
        "id": "go/metodos/valores-expresiones/comparar-formas",
        "title": "Ligar el receptor o pasarlo en la llamada",
        "language": "go",
        "code": "package main\n\nimport \"fmt\"\n\ntype Producto struct {\n\tStock int\n}\n\nfunc (p Producto) StockPara(ingreso int) int {\n\treturn p.Stock + ingreso\n}\nfunc main() {\n\tproducto := Producto{Stock: 4}\n\tligado := producto.StockPara\n\texplicito := Producto.StockPara\n\tproducto.Stock = 7\n\tfmt.Println(ligado(1), explicito(producto, 1))\n}",
        "filename": "main.go",
        "commands": "go run main.go",
        "instructions": "Guarda un valor de método con receptor por valor, cambia el original y compáralo con una expresión de método.",
        "requirements": "Go 1.27 instalado. Ejemplo verificado con Go 1.27.4 y la biblioteca estándar.",
        "profile": "go-native",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "5 8\n",
          "stderr": "",
          "status": 0
        },
        "textOutput": "5 8\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];

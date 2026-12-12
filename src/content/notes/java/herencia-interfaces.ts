// Generado desde specs/java.md por scripts/prepare-java-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/java/herencia-interfaces/definicion",
    "remember": "Diseña el contrato alrededor de operaciones que todos sus implementadores puedan cumplir.",
    "related": [
      "lenguajes/java/herencia-interfaces/interfaces",
      "lenguajes/java/herencia-interfaces/polimorfismo"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html",
    "examples": [
      {
        "id": "java/herencia-interfaces/definicion/ejemplo",
        "title": "Usa una referencia de interfaz para consultar una capacidad",
        "language": "java",
        "code": "public class Main {\n    interface Medible {\n        int capacidad();\n    }\n\n    static class Bolsa implements Medible {\n        @Override\n        public int capacidad() {\n            return 6;\n        }\n    }\n\n    public static void main(String[] args) {\n        Medible bolsa = new Bolsa();\n        System.out.println(bolsa.capacidad());\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Usa una referencia de interfaz para consultar una capacidad.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "6\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "6\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/herencia-interfaces/extends-super",
    "remember": "En Java 21, escribe super(…) como primera sentencia cuando necesitas pasar argumentos al constructor de la superclase.",
    "related": [
      "lenguajes/java/clases-objetos/constructores",
      "lenguajes/java/herencia-interfaces/override"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html#jls-8.1.4",
    "examples": [
      {
        "id": "java/herencia-interfaces/extends-super/ejemplo",
        "title": "Inicializa la clase base y amplía su descripción",
        "language": "java",
        "code": "public class Main {\n    static class Paquete {\n        final String codigo;\n\n        Paquete(String codigo) {\n            this.codigo = codigo;\n        }\n\n        String descripcion() {\n            return \"paquete \" + codigo;\n        }\n    }\n\n    static class Exprés extends Paquete {\n        Exprés(String codigo) {\n            super(codigo);\n        }\n\n        @Override\n        String descripcion() {\n            return super.descripcion() + \" exprés\";\n        }\n    }\n\n    public static void main(String[] args) {\n        System.out.println(new Exprés(\"N3\").descripcion());\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Inicializa la clase base y amplía su descripción.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "paquete N3 exprés\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "paquete N3 exprés\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/herencia-interfaces/override",
    "remember": "Pon @Override al sobrescribir. La sobrecarga se resuelve con los tipos de compilación antes de decidir qué implementación de instancia se ejecuta.",
    "related": [
      "lenguajes/java/metodos/sobrecarga",
      "lenguajes/java/herencia-interfaces/polimorfismo"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html#jls-8.4.8.1",
    "examples": [
      {
        "id": "java/herencia-interfaces/override/ejemplo",
        "title": "Contrasta una sobrecarga con la sobrescritura de un método de instancia",
        "language": "java",
        "code": "public class Main {\n    static void describir(Entrega entrega) {\n        System.out.println(\"sobrecarga base\");\n    }\n\n    static void describir(Express entrega) {\n        System.out.println(\"sobrecarga express\");\n    }\n\n    static class Entrega {\n        String tipo() {\n            return \"normal\";\n        }\n    }\n\n    static class Express extends Entrega {\n        @Override\n        String tipo() {\n            return \"express\";\n        }\n    }\n\n    public static void main(String[] args) {\n        Entrega entrega = new Express();\n        describir(entrega);\n        System.out.println(entrega.tipo());\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Contrasta una sobrecarga con la sobrescritura de un método de instancia.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "sobrecarga base\nexpress\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "sobrecarga base\nexpress\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/herencia-interfaces/abstract",
    "remember": "Instancia una subclase concreta. Deja en la base la parte del comportamiento que todas las subclases realmente comparten.",
    "related": [
      "lenguajes/java/herencia-interfaces/interfaces",
      "lenguajes/java/herencia-interfaces/override"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html#jls-8.1.1.1",
    "examples": [
      {
        "id": "java/herencia-interfaces/abstract/ejemplo",
        "title": "Combina un método común con un costo implementado por la subclase",
        "language": "java",
        "code": "public class Main {\n    static abstract class Ruta {\n        abstract int envio();\n\n        int total(int importe) {\n            return importe + envio();\n        }\n    }\n\n    static class RutaFija extends Ruta {\n        @Override\n        int envio() {\n            return 7;\n        }\n    }\n\n    public static void main(String[] args) {\n        System.out.println(new RutaFija().total(4));\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Combina un método común con un costo implementado por la subclase.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "11\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "11\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/herencia-interfaces/final",
    "remember": "Usa final si el diseño exige cerrar un tipo o proteger una parte concreta de su comportamiento.",
    "related": [
      "lenguajes/java/tipos-variables/final",
      "lenguajes/java/herencia-interfaces/sealed"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html#jls-8.4.3.3",
    "examples": [
      {
        "id": "java/herencia-interfaces/final/ejemplo",
        "title": "Hereda un método final en una clase que cierra la jerarquía",
        "language": "java",
        "code": "public class Main {\n    static class Tarifa {\n        final String moneda() {\n            return \"MXN\";\n        }\n    }\n\n    static final class TarifaLocal extends Tarifa {}\n\n    public static void main(String[] args) {\n        System.out.println(new TarifaLocal().moneda());\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Hereda un método final en una clase que cierra la jerarquía.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "MXN\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "MXN\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/herencia-interfaces/interfaces",
    "remember": "La implementación de un método público de interfaz también debe ser pública. Usa el tipo de interfaz al recibir un colaborador.",
    "related": [
      "lenguajes/java/herencia-interfaces/metodos-interface",
      "lenguajes/java/herencia-interfaces/abstract"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-9.html",
    "examples": [
      {
        "id": "java/herencia-interfaces/interfaces/ejemplo",
        "title": "Usa dos contratos que implementa un mismo objeto",
        "language": "java",
        "code": "public class Main {\n    interface Identificable {\n        String codigo();\n    }\n\n    interface Pesable {\n        int kilos();\n    }\n\n    static class Paquete implements Identificable, Pesable {\n        public String codigo() {\n            return \"P8\";\n        }\n\n        public int kilos() {\n            return 3;\n        }\n    }\n\n    public static void main(String[] args) {\n        Paquete paquete = new Paquete();\n        Identificable identificado = paquete;\n        Pesable pesado = paquete;\n        System.out.println(identificado.codigo() + \" \" + pesado.kilos());\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Usa dos contratos que implementa un mismo objeto.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "P8 3\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "P8 3\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/herencia-interfaces/metodos-interface",
    "remember": "Invoca los estáticos con el nombre de la interfaz. Si dos defaults heredados entran en conflicto, la clase concreta debe resolverlo.",
    "related": [
      "lenguajes/java/herencia-interfaces/interfaces",
      "lenguajes/java/herencia-interfaces/override"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-9.html#jls-9.4",
    "examples": [
      {
        "id": "java/herencia-interfaces/metodos-interface/ejemplo",
        "title": "Construye una etiqueta con métodos default, estático y privado",
        "language": "java",
        "code": "public class Main {\n    interface Etiqueta {\n        String codigo();\n\n        default String texto() {\n            return corchetes(codigo());\n        }\n\n        static String separador() {\n            return \"-\";\n        }\n\n        private String corchetes(String valor) {\n            return \"[\" + valor + \"]\";\n        }\n    }\n\n    static class Lote implements Etiqueta {\n        @Override\n        public String codigo() {\n            return \"A7\";\n        }\n    }\n\n    public static void main(String[] args) {\n        Etiqueta etiqueta = new Lote();\n        System.out.println(etiqueta.texto());\n        System.out.println(Etiqueta.separador());\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Construye una etiqueta con métodos default, estático y privado.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 9.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "[A7]\n-\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 9,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "[A7]\n-\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/herencia-interfaces/polimorfismo",
    "remember": "Mantén las mismas promesas para los implementadores que sustituirás entre sí. El consumidor trabaja con el contrato común.",
    "related": [
      "lenguajes/java/herencia-interfaces/override",
      "lenguajes/java/clases-objetos/composicion"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.12.4.4",
    "examples": [
      {
        "id": "java/herencia-interfaces/polimorfismo/ejemplo",
        "title": "Calcula el costo de entregas con dos políticas",
        "language": "java",
        "code": "public class Main {\n    interface Tarifa {\n        int total(int cajas);\n    }\n\n    static class Recogida implements Tarifa {\n        public int total(int cajas) {\n            return 0;\n        }\n    }\n\n    static class Domicilio implements Tarifa {\n        public int total(int cajas) {\n            return cajas * 3;\n        }\n    }\n\n    public static void main(String[] args) {\n        Tarifa[] planes = {new Recogida(), new Domicilio()};\n        for (Tarifa plan : planes) {\n            System.out.println(plan.total(3));\n        }\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Calcula el costo de entregas con dos políticas.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "0\n9\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "0\n9\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/herencia-interfaces/cast-instanceof",
    "remember": "Usa instanceof antes de acceder a un subtipo. Un patrón de tipo combina la comprobación con la declaración de una variable.",
    "related": [
      "lenguajes/java/herencia-interfaces/record-patterns",
      "lenguajes/java/tipos-variables/conversiones"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.20.2",
    "examples": [
      {
        "id": "java/herencia-interfaces/cast-instanceof/ejemplo",
        "title": "Comprueba cuáles objetos pueden tratarse como cadenas",
        "language": "java",
        "code": "public class Main {\n    public static void main(String[] args) {\n        Object[] datos = {\"cajas\", 3, null};\n        for (Object dato : datos) {\n            if (dato instanceof String texto) {\n                System.out.println(texto.length());\n            } else {\n                System.out.println(\"otro\");\n            }\n        }\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Comprueba cuáles objetos pueden tratarse como cadenas.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 16.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "5\notro\notro\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 16,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "5\notro\notro\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/herencia-interfaces/sealed",
    "remember": "Usa sealed cuando el conjunto de implementaciones directas forme parte del diseño. Los records son finales y pueden implementar una interfaz sellada.",
    "related": [
      "lenguajes/java/herencia-interfaces/final",
      "lenguajes/java/herencia-interfaces/switch-patterns"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-9.html#jls-9.1.4",
    "examples": [
      {
        "id": "java/herencia-interfaces/sealed/ejemplo",
        "title": "Declara una interfaz sellada y crea sus dos variantes",
        "language": "java",
        "code": "public class Main {\n    sealed interface Estado permits Disponible, Agotado {}\n\n    record Disponible(int cantidad) implements Estado {}\n\n    record Agotado() implements Estado {}\n\n    public static void main(String[] args) {\n        Estado[] estados = {new Disponible(3), new Agotado()};\n        for (Estado estado : estados) {\n            System.out.println(estado.getClass().getSimpleName());\n        }\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Declara una interfaz sellada y crea sus dos variantes.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 17.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Disponible\nAgotado\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 17,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "Disponible\nAgotado\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/herencia-interfaces/record-patterns",
    "remember": "Cada variable del patrón queda disponible dentro de la rama donde coincidió el patrón.",
    "related": [
      "lenguajes/java/clases-objetos/record",
      "lenguajes/java/herencia-interfaces/cast-instanceof"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html#jls-14.30.1.2",
    "examples": [
      {
        "id": "java/herencia-interfaces/record-patterns/ejemplo",
        "title": "Extrae los componentes de dos records anidados",
        "language": "java",
        "code": "public class Main {\n    record Destino(String zona) {}\n\n    record Envio(Destino destino, int cajas) {}\n\n    public static void main(String[] args) {\n        Object valor = new Envio(new Destino(\"N\"), 4);\n        if (valor instanceof Envio(Destino(String zona), int cajas)) {\n            System.out.println(zona + \" \" + cajas);\n        }\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Extrae los componentes de dos records anidados.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 21.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "N 4\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 21,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "N 4\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/herencia-interfaces/switch-patterns",
    "remember": "Escribe los casos específicos antes de otros que los abarquen. Maneja null con case null cuando forme parte del contrato.",
    "related": [
      "lenguajes/java/herencia-interfaces/sealed",
      "lenguajes/java/herencia-interfaces/record-patterns"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html#jls-14.11.1.1",
    "examples": [
      {
        "id": "java/herencia-interfaces/switch-patterns/ejemplo",
        "title": "Clasifica todas las alternativas de un tipo sellado",
        "language": "java",
        "code": "public class Main {\n    sealed interface Estado permits Abierto, Cerrado {}\n\n    record Abierto(int unidades) implements Estado {}\n\n    record Cerrado() implements Estado {}\n\n    static String texto(Estado estado) {\n        return switch (estado) {\n            case null -> \"sin estado\";\n            case Abierto(int unidades) when unidades > 0 -> \"abierto \" + unidades;\n            case Abierto(int unidades) -> \"abierto vacío\";\n            case Cerrado cerrado -> \"cerrado\";\n        };\n    }\n\n    public static void main(String[] args) {\n        System.out.println(texto(new Abierto(4)));\n        System.out.println(texto(new Abierto(0)));\n        System.out.println(texto(new Cerrado()));\n        System.out.println(texto(null));\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Clasifica todas las alternativas de un tipo sellado.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 21.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "abierto 4\nabierto vacío\ncerrado\nsin estado\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 21,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "abierto 4\nabierto vacío\ncerrado\nsin estado\n",
        "resultLabel": "Ver salida esperada"
      },
      {
        "id": "java/herencia-interfaces/switch-patterns/variante-ausente",
        "title": "Obtén el diagnóstico al omitir una alternativa del tipo sellado",
        "language": "java",
        "code": "public class ErrorExhaustividad {\n    sealed interface Estado permits Abierto, Cerrado {}\n    record Abierto() implements Estado {}\n    record Cerrado() implements Estado {}\n\n    public static void main(String[] args) {\n        Estado estado = new Abierto();\n        int valor = switch (estado) {\n            case Abierto abierto -> 1;\n        };\n        System.out.println(valor);\n    }\n}",
        "filename": "ErrorExhaustividad.java",
        "commands": "javac --release 21 -encoding UTF-8 -XDrawDiagnostics ErrorExhaustividad.java",
        "instructions": "Obtén el diagnóstico al omitir una alternativa del tipo sellado.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 21.",
        "profile": "java-local",
        "external": true,
        "resultKind": "diagnostico",
        "expected": {
          "line": 8,
          "fragment": "compiler.err.not.exhaustive"
        },
        "mainClass": "ErrorExhaustividad",
        "minJava": 21,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "compiler.err.not.exhaustive",
        "resultLabel": "Ver diagnóstico esperado"
      }
    ]
  }
];

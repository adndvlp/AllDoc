// Generado desde specs/java.md por scripts/prepare-java-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/java/clases-objetos/definicion",
    "remember": "Identifica qué estado pertenece a cada objeto y qué operación lo modifica.",
    "related": [
      "lenguajes/java/clases-objetos/class-new",
      "lenguajes/java/clases-objetos/miembros-instancia"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html",
    "examples": [
      {
        "id": "java/clases-objetos/definicion/ejemplo",
        "title": "Crea dos contadores y actualiza uno",
        "language": "java",
        "code": "public class Main {\n    static class Contador {\n        int total;\n\n        void registrar() {\n            total++;\n        }\n    }\n\n    public static void main(String[] args) {\n        Contador norte = new Contador();\n        Contador sur = new Contador();\n        norte.registrar();\n        System.out.println(norte.total + \" \" + sur.total);\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Crea dos contadores y actualiza uno.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "1 0\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "1 0\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/clases-objetos/class-new",
    "remember": "Cada new crea un objeto distinto. Puedes guardar la referencia para invocar sus métodos o acceder a sus campos permitidos.",
    "related": [
      "lenguajes/java/clases-objetos/constructores",
      "lenguajes/java/igualdad-orden/identidad"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.9",
    "examples": [
      {
        "id": "java/clases-objetos/class-new/ejemplo",
        "title": "Crea dos objetos de la misma clase y compara sus referencias",
        "language": "java",
        "code": "public class Main {\n    static class Caja {}\n\n    public static void main(String[] args) {\n        Caja primera = new Caja();\n        Caja segunda = new Caja();\n        System.out.println(primera.getClass().getSimpleName());\n        System.out.println(primera == segunda);\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Crea dos objetos de la misma clase y compara sus referencias.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "Caja\nfalse\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "Caja\nfalse\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/clases-objetos/miembros-instancia",
    "remember": "Accede al estado mediante métodos que expresen la operación que quieres realizar.",
    "related": [
      "lenguajes/java/clases-objetos/this",
      "lenguajes/java/clases-objetos/encapsulacion"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html",
    "examples": [
      {
        "id": "java/clases-objetos/miembros-instancia/ejemplo",
        "title": "Cambia el estado de una caja mediante un método",
        "language": "java",
        "code": "public class Main {\n    static class Caja {\n        private int unidades;\n\n        void agregar(int cantidad) {\n            unidades += cantidad;\n        }\n\n        int unidades() {\n            return unidades;\n        }\n    }\n\n    public static void main(String[] args) {\n        Caja caja = new Caja();\n        caja.agregar(4);\n        caja.agregar(2);\n        System.out.println(caja.unidades());\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Cambia el estado de una caja mediante un método.",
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
    "id": "lenguajes/java/clases-objetos/constructores",
    "remember": "El compilador aporta un constructor por defecto si la clase no declara ninguno. Declara explícitamente el constructor sin argumentos si también ofreces otros.",
    "related": [
      "lenguajes/java/clases-objetos/this",
      "lenguajes/java/metodos/sobrecarga"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html#jls-8.8",
    "examples": [
      {
        "id": "java/clases-objetos/constructores/ejemplo",
        "title": "Crea un lote vacío y otro con un saldo inicial",
        "language": "java",
        "code": "public class Main {\n    static class Lote {\n        final int stock;\n\n        Lote() {\n            this(0);\n        }\n\n        Lote(int stock) {\n            this.stock = stock;\n        }\n    }\n\n    public static void main(String[] args) {\n        System.out.println(new Lote().stock);\n        System.out.println(new Lote(12).stock);\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Crea un lote vacío y otro con un saldo inicial.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "0\n12\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "0\n12\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/clases-objetos/this",
    "remember": "En Java 21, coloca this(…) como primera sentencia del constructor. Usa this.campo para distinguir un campo de un parámetro con el mismo nombre.",
    "related": [
      "lenguajes/java/clases-objetos/constructores",
      "lenguajes/java/herencia-interfaces/extends-super"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html#jls-8.8.7.1",
    "examples": [
      {
        "id": "java/clases-objetos/this/ejemplo",
        "title": "Reutiliza el constructor que recibe dos argumentos",
        "language": "java",
        "code": "public class Main {\n    static class Etiqueta {\n        final String codigo;\n        final boolean activa;\n\n        Etiqueta(String codigo) {\n            this(codigo, true);\n        }\n\n        Etiqueta(String codigo, boolean activa) {\n            this.codigo = codigo;\n            this.activa = activa;\n        }\n    }\n\n    public static void main(String[] args) {\n        Etiqueta etiqueta = new Etiqueta(\"A17\");\n        System.out.println(etiqueta.codigo + \" \" + etiqueta.activa);\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Reutiliza el constructor que recibe dos argumentos.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "A17 true\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "A17 true\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/clases-objetos/encapsulacion",
    "remember": "Valida antes de cambiar el estado. Un intento rechazado debe dejar el objeto en un estado válido.",
    "related": [
      "lenguajes/java/clases-objetos/acceso",
      "lenguajes/java/excepciones/validacion"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html",
    "examples": [
      {
        "id": "java/clases-objetos/encapsulacion/ejemplo",
        "title": "Rechaza una reserva excesiva y conserva el inventario",
        "language": "java",
        "code": "public class Main {\n    static class Inventario {\n        private int stock = 5;\n\n        void reservar(int cantidad) {\n            if (cantidad <= 0 || cantidad > stock) {\n                throw new IllegalArgumentException(\"cantidad inválida\");\n            }\n            stock -= cantidad;\n        }\n\n        int disponibles() {\n            return stock;\n        }\n    }\n\n    public static void main(String[] args) {\n        Inventario inventario = new Inventario();\n        inventario.reservar(2);\n        try {\n            inventario.reservar(8);\n        } catch (IllegalArgumentException error) {\n            System.out.println(error.getMessage());\n        }\n        System.out.println(inventario.disponibles());\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Rechaza una reserva excesiva y conserva el inventario.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "cantidad inválida\n3\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "cantidad inválida\n3\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/clases-objetos/acceso",
    "remember": "Elige el menor acceso necesario. En otro paquete, un miembro protected de instancia tiene restricciones sobre el código de subclase que lo usa y el tipo de su receptor.",
    "note": "Las clases del ejemplo comparten el paquete sin nombre. Envio accede al campo protected heredado. Main usa la operación pública para leer el campo privado.",
    "related": [
      "lenguajes/java/clases-objetos/encapsulacion",
      "lenguajes/java/herencia-interfaces/extends-super"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-6.html#jls-6.6",
    "examples": [
      {
        "id": "java/clases-objetos/acceso/ejemplo",
        "title": "Lee una etiqueta mediante su API y accede a miembros del mismo paquete",
        "language": "java",
        "code": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(new Paquete().etiqueta());\n        System.out.println(new Paquete().prefijo);\n        System.out.println(new Envio().codigo());\n    }\n}\n\nclass Paquete {\n    private final String etiqueta = \"L-4\";\n    final String prefijo = \"L\";\n    protected final int numero = 4;\n\n    public String etiqueta() {\n        return etiqueta;\n    }\n}\n\nclass Envio extends Paquete {\n    int codigo() {\n        return numero;\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Lee una etiqueta mediante su API y accede a miembros del mismo paquete.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "L-4\nL\n4\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "L-4\nL\n4\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/clases-objetos/miembros-static-final",
    "remember": "Accede a los miembros estáticos con el nombre de la clase. Una referencia static final puede señalar un objeto mutable.",
    "related": [
      "lenguajes/java/tipos-variables/final",
      "lenguajes/java/clases-objetos/inicializacion"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html#jls-8.3.1",
    "examples": [
      {
        "id": "java/clases-objetos/miembros-static-final/ejemplo",
        "title": "Consulta el límite de la clase y un contador compartido",
        "language": "java",
        "code": "public class Main {\n    static class Paquete {\n        static final int LIMITE = 8;\n        static int creados;\n\n        Paquete() {\n            creados++;\n        }\n    }\n\n    public static void main(String[] args) {\n        new Paquete();\n        new Paquete();\n        System.out.println(Paquete.LIMITE);\n        System.out.println(Paquete.creados);\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Consulta el límite de la clase y un contador compartido.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "8\n2\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "8\n2\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/clases-objetos/inicializacion",
    "remember": "Evita efectos laterales difíciles de seguir en inicializadores. En una construcción habitual, la superclase se inicializa antes de los campos de instancia de la subclase.",
    "related": [
      "lenguajes/java/clases-objetos/constructores",
      "lenguajes/java/clases-objetos/miembros-static-final"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-12.html",
    "examples": [
      {
        "id": "java/clases-objetos/inicializacion/ejemplo",
        "title": "Observa la inicialización de clase y de dos instancias",
        "language": "java",
        "code": "public class Main {\n    static class Pedido {\n        static {\n            System.out.println(\"clase\");\n        }\n\n        {\n            System.out.println(\"instancia\");\n        }\n\n        Pedido() {\n            System.out.println(\"constructor\");\n        }\n    }\n\n    public static void main(String[] args) {\n        new Pedido();\n        new Pedido();\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Observa la inicialización de clase y de dos instancias.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "clase\ninstancia\nconstructor\ninstancia\nconstructor\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "clase\ninstancia\nconstructor\ninstancia\nconstructor\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/clases-objetos/composicion",
    "remember": "Usa composición si tu clase usa una capacidad de otro objeto. Haz explícito el colaborador que necesita.",
    "related": [
      "lenguajes/java/herencia-interfaces/polimorfismo",
      "lenguajes/java/clases-objetos/encapsulacion"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html",
    "examples": [
      {
        "id": "java/clases-objetos/composicion/ejemplo",
        "title": "Delega el cálculo del envío a un objeto de tarifa",
        "language": "java",
        "code": "public class Main {\n    static class Tarifa {\n        final int porCaja;\n\n        Tarifa(int porCaja) {\n            this.porCaja = porCaja;\n        }\n\n        int envio(int cajas) {\n            return porCaja * cajas;\n        }\n    }\n\n    static class Pedido {\n        private final Tarifa tarifa;\n\n        Pedido(Tarifa tarifa) {\n            this.tarifa = tarifa;\n        }\n\n        int total(int mercancia, int cajas) {\n            return mercancia + tarifa.envio(cajas);\n        }\n    }\n\n    public static void main(String[] args) {\n        Pedido pedido = new Pedido(new Tarifa(3));\n        System.out.println(pedido.total(20, 4));\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Delega el cálculo del envío a un objeto de tarifa.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "32\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "32\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/clases-objetos/clases-anidadas",
    "remember": "Declara static si el tipo no necesita el receptor exterior. Usa una clase local dentro de un bloque y una clase anónima para una implementación sin nombre.",
    "related": [
      "lenguajes/java/clases-objetos/miembros-instancia",
      "lenguajes/java/herencia-interfaces/interfaces"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html#jls-8.1.3",
    "examples": [
      {
        "id": "java/clases-objetos/clases-anidadas/ejemplo",
        "title": "Crea una instancia anidada, una interna, una local y una anónima",
        "language": "java",
        "code": "public class Main {\n    static class Pedido {\n        private final int numero = 7;\n\n        static class Codigo {\n            String prefijo() {\n                return \"P\";\n            }\n        }\n\n        class Recibo {\n            String folio() {\n                return new Codigo().prefijo() + \"-\" + numero;\n            }\n        }\n    }\n\n    public static void main(String[] args) {\n        Pedido pedido = new Pedido();\n        System.out.println(new Pedido.Codigo().prefijo());\n        System.out.println(pedido.new Recibo().folio());\n        class Etiqueta {\n            String texto() {\n                return \"paquetería\";\n            }\n        }\n        System.out.println(new Etiqueta().texto());\n        Runnable tarea = new Runnable() {\n            @Override\n            public void run() {\n                System.out.println(\"enviar\");\n            }\n        };\n        tarea.run();\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Crea una instancia anidada, una interna, una local y una anónima.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "P\nP-7\npaquetería\nenviar\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "P\nP-7\npaquetería\nenviar\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/clases-objetos/enum",
    "remember": "Usa el nombre o un código explícito para persistir una constante. ordinal cambia al reordenar las declaraciones.",
    "related": [
      "lenguajes/java/condicionales/switch",
      "lenguajes/java/clases-objetos/constructores"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html#jls-8.9",
    "examples": [
      {
        "id": "java/clases-objetos/enum/ejemplo",
        "title": "Consulta el código de cada estado del pedido",
        "language": "java",
        "code": "public class Main {\n    enum Estado {\n        PENDIENTE(\"P\"), ENVIADO(\"E\");\n\n        final String codigo;\n\n        Estado(String codigo) {\n            this.codigo = codigo;\n        }\n    }\n\n    public static void main(String[] args) {\n        for (Estado estado : Estado.values()) {\n            System.out.println(estado.name() + \" \" + estado.codigo);\n        }\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Consulta el código de cada estado del pedido.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "PENDIENTE P\nENVIADO E\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "PENDIENTE P\nENVIADO E\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/clases-objetos/record",
    "remember": "Los campos de un record son finales. Haz una copia defensiva cuando un componente sea mutable.",
    "related": [
      "lenguajes/java/clases-objetos/inmutabilidad",
      "lenguajes/java/igualdad-orden/equals-hashcode"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html#jls-8.10",
    "examples": [
      {
        "id": "java/clases-objetos/record/ejemplo",
        "title": "Normaliza un código en el constructor compacto y compara dos valores",
        "language": "java",
        "code": "public class Main {\n    record Codigo(String valor) {\n        Codigo {\n            valor = valor.strip();\n            if (valor.isEmpty()) {\n                throw new IllegalArgumentException(\"falta el código\");\n            }\n        }\n    }\n\n    public static void main(String[] args) {\n        Codigo primero = new Codigo(\" L7 \");\n        Codigo segundo = new Codigo(\"L7\");\n        System.out.println(primero.valor());\n        System.out.println(primero.equals(segundo));\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Normaliza un código en el constructor compacto y compara dos valores.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 16.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "L7\ntrue\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 16,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "L7\ntrue\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  },
  {
    "id": "lenguajes/java/clases-objetos/inmutabilidad",
    "remember": "Copia al recibir y al devolver datos mutables. Si los elementos también pueden cambiar, evalúa si necesitas copiarlos.",
    "related": [
      "lenguajes/java/arrays/copia",
      "lenguajes/java/clases-objetos/record"
    ],
    "reference": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html",
    "examples": [
      {
        "id": "java/clases-objetos/inmutabilidad/ejemplo",
        "title": "Aísla un inventario de cambios en los arrays de entrada y salida",
        "language": "java",
        "code": "import java.util.Arrays;\n\npublic class Main {\n    static final class Inventario {\n        private final int[] datos;\n\n        Inventario(int[] cantidades) {\n            datos = cantidades.clone();\n        }\n\n        int[] cantidades() {\n            return datos.clone();\n        }\n    }\n\n    public static void main(String[] args) {\n        int[] origen = {3, 5};\n        Inventario inventario = new Inventario(origen);\n        origen[0] = 99;\n        int[] consulta = inventario.cantidades();\n        consulta[1] = 88;\n        System.out.println(Arrays.toString(inventario.cantidades()));\n    }\n}",
        "filename": "Main.java",
        "commands": "javac --release 21 -encoding UTF-8 Main.java\njava Main",
        "instructions": "Aísla un inventario de cambios en los arrays de entrada y salida.",
        "requirements": "JDK 21 de referencia. Versión mínima de este código: Java 8.",
        "profile": "java-local",
        "external": true,
        "resultKind": "salida",
        "expected": {
          "stdout": "[3, 5]\n",
          "stderr": "",
          "status": 0
        },
        "mainClass": "Main",
        "minJava": 8,
        "referenceJava": 21,
        "dependencies": [],
        "textOutput": "[3, 5]\n",
        "resultLabel": "Ver salida esperada"
      }
    ]
  }
];

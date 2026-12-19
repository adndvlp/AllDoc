---
monta: base/archivo
orden: 5
---

## Ejemplo [1] · Separar la parte elegida y la extensión

```datos
tablas:
  - nombre: archivos
    columnas: [nombre completo]
    filas: [[Main.java], [Main.class], [notas.txt]]
  - nombre: partes
    columnas: [parte elegida, extensión, anuncia]
    filas:
      - [Main, java, programa]
      - [Main, class, traducción]
      - [notas, txt, solo texto]
    resaltar: {columnas: [extensión]}
operacion: cortar por el último punto
descripcion: Tres nombres de archivo. Al cortarlos por el último punto queda la parte elegida y, resaltada, la extensión. java anuncia un programa, class su traducción y txt solo texto.
```

### Resultado

Main.class guarda la traducción del programa de Main.java. Lo verás en la ficha siguiente.

La extensión se suele escribir con su punto delante: .java, .class.

## Error frecuente

Creer que un archivo termina en .java porque así se ve. Algunas aplicaciones añaden .txt al guardar, y la computadora puede ocultar la extensión:

```datos
tablas:
  - nombre: lo que ves
    columnas: [nombre completo]
    filas: [[Main.java]]
  - nombre: el nombre real
    columnas: [nombre completo, extensión]
    filas: [[Main.java.txt, txt]]
    resaltar: {columnas: [extensión]}
operacion: mostrar las extensiones
descripcion: Se ve Main.java, pero el nombre real es Main.java.txt. Tras el último punto, la extensión es txt.
```

Fíjate en el nombre real. Cuando guardes tu primer programa verás cómo mostrar las extensiones.

## Para recordar

Guardar con nombre permite reabrir el trabajo.

La extensión va tras el último punto y anuncia el contenido.

La extensión real puede estar oculta.

## Ejercicio

¿Cuántos de estos archivos tienen la extensión java: Main.java, Saludo.java, notas.txt y Datos.class? ¿Cuál es la parte elegida de cada uno?

### Solución

Dos: Main.java y Saludo.java. Las partes elegidas son Main, Saludo, notas y Datos. Datos.class no cuenta: su extensión es class.

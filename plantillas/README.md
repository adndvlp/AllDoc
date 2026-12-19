# Añadir contenido a AllDoc

Para una ficha nueva necesitas un solo Markdown. La consulta siguiente muestra la carpeta, un orden libre y si admite «Probar». Cambia `pandas/importar-datos` por el tema que buscas.

```sh
npm run content:list -- pandas/importar-datos
```

Para encontrar el grupo usa `npm run content:list -- pandas`. Para añadir una tecnología consulta su área con `npm run content:list -- ia`. Sin argumentos, `npm run content:list` enumera las áreas y sus tecnologías. Cada consulta sugiere un `orden` libre para el nivel que vas a crear.

| Quiero crear… | Copio… |
| --- | --- |
| Una ficha | [ficha.md](ficha.md) en un grupo bajo `content/`. Cambio su nombre, el título y el orden. |
| Una ficha con hoja de cálculo y gráfica | [ficha-visual.md](ficha-visual.md) en cualquier grupo. Escribo los datos en la propia ficha. |
| Un grupo | [dobles/](contenido/matematicas/aritmetica/dobles) con `_group.md` y `definicion.md`. Uso el mismo título en ambos. |
| Una tecnología | [aritmetica/](contenido/matematicas/aritmetica) en una carpeta de área. Edito `_technology.md` y el primer grupo. |
| Un área | [matematicas/](contenido/matematicas) dentro de `content/`. El árbol de cuatro archivos ya funciona. |

Usa nombres como `primeros-pasos`, sin espacios ni acentos. Los títulos visibles sí llevan acentos. Cada ruta identifica la ficha, sus enlaces y sus favoritos. Para corregir el título conserva el nombre del archivo.

Elige un número `orden` libre entre hermanos. Usa 15 para insertar entre 10 y 20. En un área histórica ya existen posiciones múltiplos de diez. Para crear una tecnología en esa área, por ejemplo `content/ia/redes/`, comienza por `_technology.md`. El área ya está definida.

### Dos ejemplos

- Para practicar la lectura de CSV en pandas copia [ficha.md](ficha.md) como `content/analisis-de-datos/pandas/importar-datos/primer-csv.md`. El código `python probar` hereda los datos del curso.
- Para ampliar SELECT copia la plantilla como `content/analisis-de-datos/sql/select/precios.md`. Si falta la carpeta créala. SQL ya tiene tecnología, grupo y definición. Con `sql probar` puedes usar SQLite. La nueva ficha aparecerá también en Lenguajes.

En los cursos con [fichas especializadas](../specs/contenido/formato-v1.md#ampliar-un-curso-con-fichas-especializadas), las ampliaciones aparecen al final del grupo. Puedes añadir un grupo nuevo copiando `_group.md` y `definicion.md`.

## Prueba local

Desde la raíz y con las dependencias instaladas, ejecuta lo siguiente.

```sh
npm run content:validate
npm run content:generate
npm run content:check
```

Para leer el resultado sin preparar motores, usa `npm run content:preview -- --solo-lectura` y abre http://127.0.0.1:3000. Verás las fichas, hojas y gráficas sin controles de práctica. La vista de lectura solo inicia el sitio en el puerto 3000.

Para probar el editor prepara [los recursos de práctica](../README.md#ejecutar) y usa `npm run content:preview`. Esta vista inicia el sitio y el servidor de recursos en el puerto 3001. Cierra la vista con Ctrl+C. Tras editar otro Markdown repite `npm run content:generate`. Guarda en Git tanto los Markdown como las salidas del generador. Ninguno de estos comandos publica el sitio.

## Qué puede ver el lector

- Cada ficha enseña un solo concepto a quien nunca ha usado la herramienta. Sigue el orden de [ficha.md](ficha.md): qué aprenderás, para qué sirve, idea intuitiva, definición precisa, ejemplo con resultado, comprueba, error frecuente, para recordar y ejercicio. La cabecera indica el concepto (`ensena`), cómo aparece en el texto (`terminos`) y la documentación oficial (`referencia`).
- Copia una [hoja, gráfica o sección de código](../specs/contenido/formato-v1.md#partes-opcionales-que-puedes-copiar-dentro-de-un-ejemplo) cuando ayude a entender el ejemplo.
- Para ofrecer Python agrega `practica: python-basico` en la cabecera de `_technology.md`. Usa una cerca `python probar` en el ejemplo. «Probar» prepara el código. «Ejecutar» lo ejecuta. La práctica es opcional.
- Para ofrecer SQL con datos de ejemplo, elige `practica: sqlite-negocio` en `_technology.md` y usa `sql probar` en la ficha. Solo se puede elegir una configuración por tecnología.
- En los [cursos convertidos](../content/analisis-de-datos) una ficha nueva hereda el laboratorio o la descarga. Usa [ficha.md](ficha.md) directamente. La marca `plantilla: curso` conserva los ejemplos anteriores. Consulta el [contrato v1](../specs/contenido/formato-v1.md#cursos-convertidos) si los editas.

## Auditar las fichas

Usa `npm run content:audit` para contar, por tecnología, las fichas que cumplen el contrato desde cero y las pendientes. Acota la búsqueda con `npm run content:audit -- excel` y luego con `npm run content:audit -- excel/libro-hojas-y-celdas`. Cada error indica el archivo, la línea y la regla de la [auditoría](../specs/contenido/07-didactica.md#7-auditoría-automática), por ejemplo una idea intuitiva sin maqueta (A2). Ni el código ni las tablas Markdown cuentan como maqueta. La consulta solo lee las fichas. Las tres fichas de esta carpeta pasan la auditoría sin errores ni avisos.

Para mejorar una ficha existente, conserva el nombre y los identificadores de los ejemplos. Si tiene `plantilla: curso`, puedes añadir una hoja o gráfica al final del ejemplo, justo antes de `### Resultado`. Para cambiar a la plantilla completa sigue [las reglas de los cursos convertidos](../specs/contenido/formato-v1.md#cursos-convertidos).

## Instrucción breve para un modelo

> Usa `npm run content:list -- <tecnologia>/<grupo>` y lee `plantillas/ficha.md` y `specs/contenido/07-didactica.md`. Crea un único Markdown con un nombre libre. Enseña un solo concepto desde cero con todas las secciones de la plantilla, explica cada término que uses y muestra el resultado de cada ejemplo. Si necesitas un apoyo visual, consulta solo ese bloque del contrato v1. Ejecuta `npm run content:validate`, `npm run content:generate` y `npm run content:check`. Corrige los errores en el Markdown. Conserva las rutas existentes.

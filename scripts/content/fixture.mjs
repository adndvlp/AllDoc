// Monta únicamente el catálogo de prueba en una copia desechable del proyecto.
import {cp,readFile,writeFile,mkdir} from 'node:fs/promises';
import {join,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';

const root = fileURLToPath(new URL('../..',import.meta.url));
const dir = resolve(process.argv[2] ?? '');
if (dir === resolve(root) || !process.argv[2]) throw Error('Indica la carpeta de una copia de ensayo.');
const target = join(dir,'content','matematicas');
await mkdir(join(dir,'content'),{recursive:true});
await mkdir(target);
await cp(join(root,'tests/fixtures/content/v1/matematicas'),target,{recursive:true});
const file = path=>join(target,path);
const arithmetic='aritmetica/dobles/';
await writeFile(file(arithmetic+'precios.md'),`---
titulo: El doble de un precio
orden: 20
requiere: [matematicas/aritmetica/dobles/definicion]
practica: false
---

## Qué aprenderás
Calcula el precio de dos cajas.

## Explicación
Suma dos veces el precio de una caja.

## Ejemplo
Si cada caja cuesta tres pesos, ¿cuánto cuestan dos?

\`\`\`html
<output>3 + 3</output>
\`\`\`

### Resultado
Seis pesos.

## Para recordar
Dos veces el mismo precio.
`);
if (process.argv.includes('--practice')) {
  const config = file('aritmetica/_technology.md');
  const note = file(arithmetic+'definicion.md');
  const code = '```python probar\nprint(3 + 3)\n```\n\n';
  await writeFile(config,(await readFile(config,'utf8')).replace('orden: 10','orden: 10\npractica: python-basico'));
  await writeFile(note,(await readFile(note,'utf8')).replace('### Resultado',code+'### Resultado'));
  await mkdir(file('algebra/suma'),{recursive:true});
  await writeFile(file('algebra/_technology.md'),'---\ntitulo: Álgebra\norden: 20\npractica: python-basico\n---\n');
  await writeFile(file('algebra/suma/_group.md'),'---\ntitulo: Sumar incógnitas\norden: 10\n---\n');
  const sum = `---
titulo: Sumar incógnitas
orden: 10
---

## Qué aprenderás
Suma dos cantidades.

## Explicación
Si x vale tres, calcula x + x.

## Ejemplo
¿Cuánto vale la suma?

\`\`\`python probar
x = 3
print(x + x)
\`\`\`

### Resultado
Seis.

## Para recordar
Sustituye cada letra por su valor.
`;
  await writeFile(file('algebra/suma/definicion.md'),sum);
  await writeFile(file(arithmetic+'suma.md'),sum.replace('Sumar incógnitas','Otra suma').replace('orden: 10','orden: 30'));
}

if (process.argv.includes('--practice')) {
  // Mismo segmento de grupo en dos tecnologías y un motor diferente.
  const group='consultas/dobles/';
  await mkdir(file(group),{recursive:true});
  await writeFile(file('consultas/_technology.md'),'---\ntitulo: Consultas\norden: 30\npractica: sqlite-negocio\n---\n');
  await writeFile(file(group+'_group.md'),'---\ntitulo: El doble con SQL\norden: 10\n---\n');
  await writeFile(file(group+'definicion.md'),`---
titulo: El doble con SQL
orden: 10
---

## Qué aprenderás
Suma dos números con una consulta.

## Explicación
SELECT escribe el resultado en una tabla.

## Ejemplo [suma] · Sumar dos veces
¿Qué valor recibe la columna total?

\`\`\`sql probar
SELECT 3 + 3 AS total;
\`\`\`

### Resultado
La columna total contiene 6.

## Para recordar
La palabra AS da nombre a la columna.
`);
}

if (process.argv.includes('--courses')) {
  const sample=await readFile(join(root,'plantillas/ficha.md'),'utf8');
  const courses=[
    ['excel','libro-hojas-y-celdas','```excel probar\n=15+15\n```'],
    ['google-sheets','celdas-y-rangos','```hoja\ndatos: google-ventas@1\npestana: Ventas\nmostrar: E1:F3\nseleccionar: E2:F2\ndescripcion: Dos unidades de 100.\n```\n\n```excel probar\n=15+15\n```'],
    ['powerbi','visuales-basicos',''],
    ['tableau','graficos-basicos',''],
    ['pandas','series-y-dataframe','```python probar\nprint(15 + 15)\n```'],
    ['r','entorno-y-paquetes','```r probar\nprint(15 + 15)\n```'],
    ['mysql-connector-python','instalacion-y-db-api','```python\nprint(15 + 15)\n```'],
  ];
  for (const [tool,group,insert] of courses) {
    const destination=join(dir,'content','analisis-de-datos',tool,group,'dos-precios.md');
    await writeFile(destination,sample.replace('orden: 20','orden: 15').replace('### Resultado',insert+'\n\n### Resultado'),{flag:'wx'});
  }
}

if (process.argv.includes('--extensions')) {
  const {extendSample}=await import('../../tests/fixtures/content/extend.mjs');
  await extendSample(join(dir,'content'));
}

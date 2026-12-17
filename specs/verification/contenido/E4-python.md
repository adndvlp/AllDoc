# E4 · Python y sus datos

[Proveedores](E4.md) · Motor `pyodide` · Node 26.13.1 · Base `327e95d`

El primer registro genérico fallaba al pedir el ejemplo de inicio y los datos vacíos. `python.ts` separa los datos vacíos de `python-basico` y las semillas de los cursos. `data-start.ts` prepara los conjuntos existentes. Los dos perfiles de pandas distinguen el ejercicio independiente y el curso.

Los identificadores de perfil comprobados son `python-pandas`, `python-pandas-comercio`, `python-json`, `python-requests`, `python-httpx`, `python-numpy`, `python-sqlite3`, `python-openpyxl`, `python-scipy`, `python-sqlalchemy`, `python-matplotlib`, `python-seaborn`.

## Pruebas

Ejecución de los cursos, tablas, figuras y las dos identidades de pandas. La muestra usa el motor real con dos borradores independientes y recupera los cambios al recargar.

```sh
node --experimental-strip-types --test tests/practice-python.test.ts tests/practice-python-initialization.test.ts tests/practice-data.test.ts
npx playwright test tests/ui/python.spec.ts tests/ui/pandas.spec.ts tests/ui/json.spec.ts tests/ui/requests.spec.ts tests/ui/httpx.spec.ts tests/ui/numpy.spec.ts tests/ui/sqlite3-python.spec.ts tests/ui/openpyxl.spec.ts tests/ui/scipy.spec.ts tests/ui/sqlalchemy.spec.ts tests/ui/matplotlib.spec.ts tests/ui/seaborn.spec.ts --project=celular --project=laptop
```

Se comprobó el alta de dos tecnologías con datos vacíos y claves diferentes. Al convertir JSON y HTTPX a la plantilla común se mantuvieron los programas iniciales y las variantes para el editor asíncrono.

Los requisitos y los resultados por entorno están en el [registro de verificación](README.md).

## Reversión

Restaurar las fábricas de datos y de arranque juntas. Si hay tecnologías con el preset nuevo mantenerlo registrado hasta que dejen de usarlo.

> Las fichas se editan en [content/analisis-de-datos/dbt](../content/analisis-de-datos/dbt). Este archivo conserva los datos y las fuentes de la versión 1.

# dbt

**Clave** `dbt`

**Área** Análisis de datos / Ingeniería de analítica (ubicación propuesta en AllDoc).

**Resumen** Transforma datos dentro de una plataforma SQL mediante modelos versionados, dependencias, pruebas y documentación.

**Alcance** Fundamentos, instalación, proyectos, modelos, configuración, fuentes, seeds, Jinja, macros, pruebas, incrementales, snapshots, selección, documentación, paquetes, Semantic Layer, despliegue, estado, rendimiento, gobernanza e integraciones; incluye los 18 bloques acordados reorganizados por dependencia.

**Entorno** Ejemplos locales: dbt Core 1.10.x (>=1.10.6), adaptador dbt-postgres 1.10.x y PostgreSQL 15 o superior, Python 3.11. Las fichas de Semantic Layer distinguen la especificación clásica de la nueva (Core 1.12+/Fusion, según disponibilidad). Las funciones de plataforma requieren acceso y plan compatibles; no son reproducibles en el editor SQLite de AllDoc. Los ejemplos son editoriales, no se han ejecutado en un warehouse. Los resultados indicados son esperados. Cada fragmento YAML se añade o combina con el archivo existente, sin duplicar claves; las alternativas de configuración se prueban por separado.

## Datos compartidos

### Preparación del proyecto

Instalar en un entorno virtual y crear una base PostgreSQL `analytics_lab` con un usuario de laboratorio que pueda crear esquemas y relaciones. Ejecutar en una terminal:

```bash
python -m venv .venv
source .venv/bin/activate  # Windows PowerShell: .venv\Scripts\Activate.ps1
python -m pip install 'dbt-core>=1.10.6,<1.11' 'dbt-postgres>=1.10,<1.11'
mkdir tienda_dbt
cd tienda_dbt
mkdir -p models/staging models/intermediate models/marts seeds tests macros snapshots analyses
```

Crear `dbt_project.yml`:

```yaml
name: tienda_dbt
version: '1.0.0'
config-version: 2
profile: tienda_dbt
model-paths: [models]
seed-paths: [seeds]
macro-paths: [macros]
test-paths: [tests]
snapshot-paths: [snapshots]
analysis-paths: [analyses]
models:
  tienda_dbt:
    +materialized: view
    marts:
      +materialized: table
```

Crear `~/.dbt/profiles.yml` (fuera del repositorio). Establecer `DBT_ENV_SECRET_PASSWORD` en la terminal; adaptar usuario, host y base a la instancia local. Crear primero la base con un administrador si no existe.

```yaml
tienda_dbt:
  target: dev
  outputs:
    dev:
      type: postgres
      host: localhost
      port: 5432
      user: analyst
      password: "{{ env_var('DBT_ENV_SECRET_PASSWORD') }}"
      dbname: analytics_lab
      schema: dbt_dev
      threads: 4
```

### Tablas de entrada

Ejecutar en PostgreSQL, dentro de `analytics_lab`, como usuario de laboratorio. Se usa un esquema `raw` que representa datos ya cargados por un proceso externo. No volver a ejecutar los INSERT sin limpiar las tablas de laboratorio.

```sql
create schema if not exists raw;
create table raw.customers (
  customer_id integer primary key,
  name text not null,
  country text,
  updated_at timestamp not null
);
create table raw.orders (
  order_id integer primary key,
  customer_id integer not null references raw.customers(customer_id),
  order_date date not null,
  amount numeric(12,2) not null,
  status text not null,
  updated_at timestamp not null
);
insert into raw.customers values
(1,'Ana','MX','2026-01-01 08:00'),
(2,'Luis','MX','2026-01-01 09:00'),
(3,'Marta','ES','2026-01-02 08:00'),
(4,'Diego',null,'2026-01-02 09:00');
insert into raw.orders values
(101,1,'2026-01-03',100,'completed','2026-01-03 10:00'),
(102,1,'2026-01-05',50,'completed','2026-01-05 10:00'),
(103,2,'2026-01-05',200,'completed','2026-01-05 11:00'),
(104,2,'2026-01-07',80,'cancelled','2026-01-07 10:00'),
(105,3,'2026-02-01',150,'completed','2026-02-01 10:00');
```

### Recursos de referencia

Las fichas usan los siguientes archivos base. Se pueden copiar antes de probar las fichas, o crearlos al estudiar cada grupo. Los modelos adicionales de una ficha son independientes salvo indicación expresa. Para probar variantes de un modelo base, reemplaza temporalmente su contenido y restáuralo después. Los fragmentos Jinja/SQL sin ruta se pueden introducir como modelo temporal `models/lab_example.sql`, salvo macros, tests y archivos de configuración indicados explícitamente. No conservar ejemplos que deliberadamente fallan en el proyecto al ejecutar otros.

`models/staging/sources.yml`:

```yaml
version: 2
sources:
  - name: shop
    schema: raw
    tables:
      - name: customers
      - name: orders
```

`models/staging/stg_customers.sql`:

```sql
select customer_id, name, country, updated_at
from {{ source('shop', 'customers') }}
```

`models/staging/stg_orders.sql`:

```sql
select order_id, customer_id, order_date, amount, status, updated_at
from {{ source('shop', 'orders') }}
```

`models/intermediate/int_completed_orders.sql`:

```sql
select * from {{ ref('stg_orders') }}
where status = 'completed'
```

`models/marts/fct_orders.sql`:

```sql
select * from {{ ref('int_completed_orders') }}
```

`models/marts/dim_customers.sql`:

```sql
select customer_id, name, coalesce(country, 'Unknown') as country
from {{ ref('stg_customers') }}
```

`models/marts/customer_revenue.sql`:

```sql
select c.customer_id, c.name, c.country,
       coalesce(sum(o.amount),0) as revenue,
       count(o.order_id) as order_count
from {{ ref('dim_customers') }} c
left join {{ ref('fct_orders') }} o on c.customer_id = o.customer_id
group by c.customer_id, c.name, c.country
```

`seeds/country_names.csv`:

```csv
country,country_name
MX,Mexico
ES,Spain
```

Ejecutar `dbt debug` y `dbt build`. Consultar con `dbt show --select customer_revenue` o en PostgreSQL. Resultados base (ordenar explícitamente por `customer_id` si interesa el orden):

| customer_id | name | country | revenue | order_count |
|---:|---|---|---:|---:|
| 1 | Ana | MX | 150 | 2 |
| 2 | Luis | MX | 200 | 1 |
| 3 | Marta | ES | 150 | 1 |
| 4 | Diego | Unknown | 0 | 0 |

`fct_orders` tiene cuatro pedidos (101, 102, 103, 105), ingresos 500, enero 350 y febrero 150. `stg_orders` conserva los cinco pedidos, incluyendo 104 cancelado. Las fechas son fijas para verificar los cálculos; la frescura se evalúa frente al reloj real. Los cambios de estado de incremental/snapshot se hacen en laboratorio y se revierten al terminar.


## Fuentes

Referencias oficiales para verificar sintaxis, variantes por motor y versiones. Consultar el selector de versión de la documentación para Core 1.10 cuando se pruebe el laboratorio; las páginas de v1.12/v2 describen capacidades posteriores. Los fragmentos son adaptaciones editoriales sobre datos ficticios propios.

- [Instalación manual](https://docs.getdbt.com/guides/manual-install) y [PostgreSQL](https://docs.getdbt.com/docs/local/connect-data-platform/postgres-setup): instalación, perfil y conexiones.
- [Proyectos](https://docs.getdbt.com/docs/build/projects) y [referencia de configuraciones](https://docs.getdbt.com/reference/references-overview): archivos, recursos, precedencia y compatibilidad.
- [Sources](https://docs.getdbt.com/docs/build/sources), [seeds](https://docs.getdbt.com/docs/build/seeds) y [ref](https://docs.getdbt.com/reference/dbt-jinja-functions/ref): entradas y dependencias.
- [Materializaciones](https://docs.getdbt.com/docs/build/materializations), [modelos Python](https://docs.getdbt.com/docs/build/python-models), [buenas prácticas](https://docs.getdbt.com/best-practices): representación física y capas.
- [Comandos de dbt](https://docs.getdbt.com/reference/dbt-commands), [run](https://docs.getdbt.com/reference/commands/run), [build](https://docs.getdbt.com/reference/commands/build), [test](https://docs.getdbt.com/reference/commands/test): ejecución y efectos.
- [Jinja y contexto](https://docs.getdbt.com/reference/dbt-jinja-functions-context-variables), [execute](https://docs.getdbt.com/reference/dbt-jinja-functions/execute), [Jinja por archivo](https://docs.getdbt.com/reference/jinja-file-support): macros, compilación, contexto y adaptadores.
- [Data tests](https://docs.getdbt.com/docs/build/data-tests), [unit tests](https://docs.getdbt.com/docs/build/unit-tests), [contratos](https://docs.getdbt.com/docs/mesh/govern/model-contracts): pruebas y estructura.
- [Freshness](https://docs.getdbt.com/reference/resource-configs/freshness) y [source freshness](https://docs.getdbt.com/reference/commands/source): umbrales y resultados.
- [Selección de nodos](https://docs.getdbt.com/reference/node-selection/syntax), [métodos](https://docs.getdbt.com/reference/node-selection/methods), [defer](https://docs.getdbt.com/reference/node-selection/defer), [estado](https://docs.getdbt.com/reference/node-selection/state-selection): selectores y CI.
- [Incrementales](https://docs.getdbt.com/docs/build/incremental-models), [estrategias por adaptador](https://docs.getdbt.com/docs/build/incremental-strategy), [snapshots](https://docs.getdbt.com/docs/build/snapshots), [hard_deletes](https://docs.getdbt.com/reference/resource-configs/hard-deletes): procesamiento, actualizaciones e historial.
- [Documentación](https://docs.getdbt.com/docs/collaborate/documentation), [exposures](https://docs.getdbt.com/docs/build/exposures), [artefactos](https://docs.getdbt.com/reference/artifacts/dbt-artifacts): linaje y metadatos.
- [Paquetes](https://docs.getdbt.com/docs/build/packages), [dbt Hub](https://hub.getdbt.com/), [dbt-utils](https://github.com/dbt-labs/dbt-utils), [hooks](https://docs.getdbt.com/reference/resource-configs/pre-hook-post-hook): reutilización y extensiones.
- [MetricFlow](https://docs.getdbt.com/docs/build/about-metricflow), [referencia semántica](https://docs.getdbt.com/reference/semantic-layer-reference), [migración YAML](https://docs.getdbt.com/docs/build/latest-metrics-spec), [quickstart](https://docs.getdbt.com/guides/sl-qs): entidades, métricas, time spine y consumo; revisar versión clásica/nueva.
- [dbt State](https://docs.getdbt.com/docs/deploy/dbt-state-about), [orquestación basada en estado](https://docs.getdbt.com/docs/deploy/state-aware-setup), [despliegue](https://docs.getdbt.com/docs/deploy/deployments): plataforma, jobs y optimización.
- [Access](https://docs.getdbt.com/reference/resource-configs/access), [grants](https://docs.getdbt.com/reference/resource-configs/grants), [versiones de modelos](https://docs.getdbt.com/docs/mesh/govern/model-versions), [Mesh](https://docs.getdbt.com/docs/mesh/about-mesh): interfaces y gobernanza.
- [Invocaciones programáticas](https://docs.getdbt.com/reference/programmatic-invocations), [APIs de dbt](https://docs.getdbt.com/docs/dbt-cloud-apis/overview), [SQLFluff](https://docs.sqlfluff.com/): integraciones y ejecución programática.

---
titulo: Snowsight dashboards y Streamlit
orden: 40
busqueda:
  - Snowsight dashboards y Streamlit
  - mostrar ventas en streamlit in snowflake
plantilla: curso
---

## Explicación

Snowsight ofrece visualizaciones de consultas según interfaz; Streamlit in Snowflake permite construir aplicaciones Python interactivas dentro de la plataforma.

## Ejemplo [1] · Mostrar ventas en Streamlit in Snowflake

```python
import streamlit as st
from snowflake.snowpark.context import get_active_session
session = get_active_session()
df = session.sql("SELECT M, SALES FROM ALLDOC_LAB.PRACTICE.DEMO_MONTHLY ORDER BY M").to_pandas()
st.bar_chart(df.set_index("M"))
```

### Resultado

Gráfico con 600 y 700 en los dos meses.

## Para recordar

Los permisos y el runtime de la app condicionan la visibilidad y ejecución.

## Nota

Requiere DEMO_MONTHLY y un runtime Streamlit con get_active_session disponible; en otros runtimes usa la conexión recomendada por Snowflake.

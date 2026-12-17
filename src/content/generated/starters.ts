// Generado por npm run content:generate. Edita las fuentes Markdown.
export const starters: Readonly<Record<string, {id:string; code:string}>> = {
  "python-httpx": {
    "code": "with demo() as c:\n    r = c.get(\"/pedidos/1\")\n    print(r.status_code, r.json()[\"importe\"])",
    "id": "httpx/fundamentos-http/definicion/1"
  },
  "python-json": {
    "code": "datos = json.loads(texto)\nprint(len(datos), datos[0][\"id\"])",
    "id": "json/deserializacion/definicion/1"
  },
  "python-matplotlib": {
    "code": "plt.plot(meses, ventas)\nplt.show()",
    "id": "matplotlib/fundamentos/definicion/1"
  },
  "python-numpy": {
    "code": "print(ventas.shape, ventas.ndim, ventas.size)",
    "id": "numpy/ndarray-y-fundamentos/shape-ndim-y-size/1"
  },
  "python-openpyxl": {
    "code": "libro = load_workbook('ventas_base.xlsx')\nprint(libro['Ventas']['B2'].value)",
    "id": "openpyxl/workbook/load-workbook/1"
  },
  "python-pandas-comercio": {
    "code": "pedidos.head(2)",
    "id": "pandas/inspeccion/head-y-tail/1"
  },
  "python-requests": {
    "code": "r = requests.get(BASE + \"/orders/101\", timeout=5)\nprint(r.status_code, r.json()[\"amount\"])",
    "id": "requests/http-y-apis/definicion/1"
  },
  "python-scipy": {
    "code": "from scipy import stats\nprint(round(stats.describe(ventas).mean, 2))",
    "id": "scipy/entorno/definicion/1"
  },
  "python-seaborn": {
    "code": "sns.scatterplot(data=ventas, x=\"inversion\", y=\"ingresos\")",
    "id": "seaborn/introduccion/definicion/1"
  },
  "python-sqlalchemy": {
    "code": "valor(text(\"SELECT COUNT(*) FROM pedidos\"))",
    "id": "sqlalchemy/sqlalchemy-arquitectura/definicion/1"
  },
  "python-sqlite3": {
    "code": "cur = con.cursor()\ncur.execute(\"SELECT nombre FROM clientes WHERE id = 1\")\nprint(cur.fetchone())\ncur.close()",
    "id": "sqlite3/conexion-a-sqlite/connection-y-cursor/1"
  },
  "r-webr": {
    "code": "print(100 + 20)",
    "id": "r/entorno-y-paquetes/definicion/1"
  }
};

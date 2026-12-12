// Generado desde specs/csharp.md por scripts/prepare-csharp-notes.mjs.
export const notes = [
  {
    "id": "lenguajes/csharp/windows-forms/definicion",
    "remember": "El ejercicio usa una ventana de escritorio y actualiza su estado al recibir un clic.",
    "related": [
      "lenguajes/csharp/windows-forms/proyecto"
    ],
    "reference": "https://learn.microsoft.com/en-us/dotnet/desktop/winforms/overview/",
    "examples": [
      {
        "filename": "WinForms/Program.cs",
        "language": "csharp",
        "code": "namespace Todo.Desktop;\n\ninternal static class Program\n{\n    [STAThread]\n    private static void Main()\n    {\n        ApplicationConfiguration.Initialize();\n        Application.Run(new MainForm());\n    }\n}",
        "id": "csharp/windows-forms/definicion/definicion-proyecto",
        "title": "Abrir el formulario de tareas",
        "instructions": "Ejecuta el proyecto del ZIP y abre la ventana Tarea de práctica.",
        "requirements": "Windows con el runtime de escritorio .NET 10 y el SDK indicado en `global.json`.",
        "commands": "dotnet run --project WinForms/WinForms.csproj",
        "profile": "csharp",
        "external": true,
        "projectArchive": "proyectos/windows-forms.zip",
        "resultKind": "proyecto",
        "expected": {
          "description": "La ventana muestra un campo de título, categoría, prioridad, estado y el botón Mostrar tarea."
        },
        "textOutput": "La ventana muestra un campo de título, categoría, prioridad, estado y el botón Mostrar tarea.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/windows-forms/proyecto",
    "remember": "`TargetFramework` elige Windows, `UseWindowsForms` agrega el soporte de escritorio y `WinExe` genera la aplicación de ventana.",
    "related": [
      "lenguajes/csharp/proyectos-y-paquetes/csproj",
      "lenguajes/csharp/windows-forms/definicion"
    ],
    "reference": "https://learn.microsoft.com/en-us/dotnet/core/project-sdk/msbuild-props-desktop",
    "examples": [
      {
        "filename": "Directory.Build.props",
        "language": "xml",
        "code": "<Project>\n  <PropertyGroup>\n    <TargetFramework>net10.0-windows</TargetFramework>\n    <UseWindowsForms>true</UseWindowsForms>\n    <EnableWindowsTargeting>true</EnableWindowsTargeting>\n    <LangVersion>14.0</LangVersion>\n    <Nullable>enable</Nullable>\n    <ImplicitUsings>enable</ImplicitUsings>\n  </PropertyGroup>\n</Project>",
        "id": "csharp/windows-forms/proyecto/proyecto-proyecto",
        "title": "Compilar el proyecto de escritorio",
        "instructions": "Revisa `Directory.Build.props` y compila el proyecto. Cambia temporalmente solo `UseWindowsForms` a `false` para observar dónde se pierden las referencias a los controles.",
        "requirements": "Windows con el runtime de escritorio .NET 10 y el SDK indicado en `global.json`.",
        "commands": "dotnet build WinForms/WinForms.csproj",
        "profile": "csharp",
        "external": true,
        "projectArchive": "proyectos/windows-forms.zip",
        "resultKind": "proyecto",
        "expected": {
          "description": "La configuración original compila para `net10.0-windows` y produce `WinForms.dll`."
        },
        "textOutput": "La configuración original compila para `net10.0-windows` y produce `WinForms.dll`.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/windows-forms/form-eventos",
    "remember": "`Application.Run` mantiene el bucle de mensajes. El método del evento lee el estado actual de la ventana.",
    "related": [
      "lenguajes/csharp/delegados-y-eventos/event",
      "lenguajes/csharp/windows-forms/label-button"
    ],
    "reference": "https://learn.microsoft.com/en-us/dotnet/desktop/winforms/overview/",
    "examples": [
      {
        "filename": "WinForms/MainForm.cs",
        "language": "csharp",
        "code": "namespace Todo.Desktop;\n\npublic partial class MainForm : Form\n{\n    public MainForm() => InitializeComponent();\n\n    private void ShowTask(object? sender, EventArgs e)\n    {\n        string taskTitle = title.Text.Trim();\n        if (taskTitle.Length == 0)\n        {\n            summary.Text = \"Escribe un título.\";\n            title.Focus();\n            return;\n        }\n\n        string priority = urgent.Checked ? \"Urgente\" : \"Normal\";\n        string state = done.Checked ? \"Completada\" : \"Pendiente\";\n        summary.Text = $\"Tarea: {taskTitle} · {category.SelectedItem} · {priority} · {state}\";\n    }\n}",
        "id": "csharp/windows-forms/form-eventos/form-eventos-proyecto",
        "title": "Seguir el evento Click",
        "instructions": "Busca la suscripción a `show.Click` en el archivo del diseñador. Ejecuta la comprobación y sigue la llamada a `ShowTask`.",
        "requirements": "Windows con el runtime de escritorio .NET 10 y el SDK indicado en `global.json`.",
        "commands": "dotnet run --project WinForms.Checks/WinForms.Checks.csproj",
        "profile": "csharp",
        "external": true,
        "projectArchive": "proyectos/windows-forms.zip",
        "resultKind": "proyecto",
        "expected": {
          "description": "El controlador responde a cada clic con la validación o con un resumen actualizado."
        },
        "textOutput": "El controlador responde a cada clic con la validación o con un resumen actualizado.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/windows-forms/label-button",
    "remember": "Asigna `Label.Text` al resolver el clic. `AcceptButton` vincula Enter con la acción principal del formulario.",
    "related": [
      "lenguajes/csharp/windows-forms/form-eventos",
      "lenguajes/csharp/windows-forms/textbox"
    ],
    "reference": "https://learn.microsoft.com/en-us/dotnet/api/system.windows.forms.button.performclick?view=windowsdesktop-10.0",
    "examples": [
      {
        "filename": "WinForms/MainForm.cs",
        "language": "csharp",
        "code": "namespace Todo.Desktop;\n\npublic partial class MainForm : Form\n{\n    public MainForm() => InitializeComponent();\n\n    private void ShowTask(object? sender, EventArgs e)\n    {\n        string taskTitle = title.Text.Trim();\n        if (taskTitle.Length == 0)\n        {\n            summary.Text = \"Escribe un título.\";\n            title.Focus();\n            return;\n        }\n\n        string priority = urgent.Checked ? \"Urgente\" : \"Normal\";\n        string state = done.Checked ? \"Completada\" : \"Pendiente\";\n        summary.Text = $\"Tarea: {taskTitle} · {category.SelectedItem} · {priority} · {state}\";\n    }\n}",
        "id": "csharp/windows-forms/label-button/label-button-proyecto",
        "title": "Actualizar la etiqueta desde un botón",
        "instructions": "Escribe Revisar, selecciona Personal y Urgente, marca Completada y pulsa Mostrar tarea. La comprobación automatizada activa el clic real con `PerformClick`.",
        "requirements": "Windows con el runtime de escritorio .NET 10 y el SDK indicado en `global.json`.",
        "commands": "dotnet run --project WinForms.Checks/WinForms.Checks.csproj",
        "profile": "csharp",
        "external": true,
        "projectArchive": "proyectos/windows-forms.zip",
        "resultKind": "proyecto",
        "expected": {
          "description": "Aparece `Tarea: Revisar · Personal · Urgente · Completada`."
        },
        "textOutput": "Aparece `Tarea: Revisar · Personal · Urgente · Completada`.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/windows-forms/textbox",
    "remember": "Aplica la validación en el controlador. En el ejercicio se recortan espacios y se devuelve el foco al campo vacío.",
    "related": [
      "lenguajes/csharp/cadenas/trim",
      "lenguajes/csharp/windows-forms/label-button"
    ],
    "reference": "https://learn.microsoft.com/en-us/dotnet/desktop/winforms/controls/overview",
    "examples": [
      {
        "filename": "WinForms/MainForm.cs",
        "language": "csharp",
        "code": "namespace Todo.Desktop;\n\npublic partial class MainForm : Form\n{\n    public MainForm() => InitializeComponent();\n\n    private void ShowTask(object? sender, EventArgs e)\n    {\n        string taskTitle = title.Text.Trim();\n        if (taskTitle.Length == 0)\n        {\n            summary.Text = \"Escribe un título.\";\n            title.Focus();\n            return;\n        }\n\n        string priority = urgent.Checked ? \"Urgente\" : \"Normal\";\n        string state = done.Checked ? \"Completada\" : \"Pendiente\";\n        summary.Text = $\"Tarea: {taskTitle} · {category.SelectedItem} · {priority} · {state}\";\n    }\n}",
        "id": "csharp/windows-forms/textbox/textbox-proyecto",
        "title": "Validar el título",
        "instructions": "Deja el título vacío o escribe solo espacios y pulsa Mostrar tarea. Luego prueba con espacios alrededor de Revisar.",
        "requirements": "Windows con el runtime de escritorio .NET 10 y el SDK indicado en `global.json`.",
        "commands": "dotnet run --project WinForms.Checks/WinForms.Checks.csproj",
        "profile": "csharp",
        "external": true,
        "projectArchive": "proyectos/windows-forms.zip",
        "resultKind": "proyecto",
        "expected": {
          "description": "La primera acción muestra `Escribe un título.` y la segunda muestra el título `Revisar` en la etiqueta."
        },
        "textOutput": "La primera acción muestra `Escribe un título.` y la segunda muestra el título `Revisar` en la etiqueta.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/windows-forms/checkbox-radio",
    "remember": "Agrupa los radios de prioridad en el mismo contenedor. El estado Completada sigue siendo una elección independiente.",
    "related": [
      "lenguajes/csharp/windows-forms/label-button"
    ],
    "reference": "https://learn.microsoft.com/en-us/dotnet/desktop/winforms/controls/overview",
    "examples": [
      {
        "filename": "WinForms/MainForm.Designer.cs",
        "language": "csharp",
        "code": "namespace Todo.Desktop;\n\npartial class MainForm\n{\n    private TableLayoutPanel layout = null!;\n    private Label titleLabel = null!;\n    private Label categoryLabel = null!;\n    private FlowLayoutPanel priority = null!;\n    private RadioButton normal = null!;\n    private Button show = null!;\n    private TextBox title = null!;\n    private ComboBox category = null!;\n    private RadioButton urgent = null!;\n    private CheckBox done = null!;\n    private Label summary = null!;\n\n    private void InitializeComponent()\n    {\n        layout = new TableLayoutPanel();\n        titleLabel = new Label();\n        categoryLabel = new Label();\n        priority = new FlowLayoutPanel();\n        normal = new RadioButton();\n        show = new Button();\n        title = new TextBox();\n        category = new ComboBox();\n        urgent = new RadioButton();\n        done = new CheckBox();\n        summary = new Label();\n\n        SuspendLayout();\n        layout.SuspendLayout();\n        priority.SuspendLayout();\n\n        titleLabel.AutoSize = true;\n        titleLabel.TabIndex = 0;\n        titleLabel.Text = \"&Título\";\n\n        title.AccessibleName = \"Título\";\n        title.Dock = DockStyle.Top;\n        title.MaxLength = 120;\n        title.Name = \"title\";\n        title.TabIndex = 1;\n\n        categoryLabel.AutoSize = true;\n        categoryLabel.TabIndex = 2;\n        categoryLabel.Text = \"&Categoría\";\n\n        category.AccessibleName = \"Categoría\";\n        category.Dock = DockStyle.Top;\n        category.DropDownStyle = ComboBoxStyle.DropDownList;\n        category.Items.AddRange(new object[] { \"Trabajo\", \"Personal\" });\n        category.Name = \"category\";\n        category.SelectedIndex = 0;\n        category.TabIndex = 3;\n\n        normal.AutoSize = true;\n        normal.Checked = true;\n        normal.Name = \"normal\";\n        normal.TabIndex = 0;\n        normal.Text = \"&Normal\";\n\n        urgent.AutoSize = true;\n        urgent.Name = \"urgent\";\n        urgent.TabIndex = 1;\n        urgent.Text = \"&Urgente\";\n\n        priority.AccessibleName = \"Prioridad\";\n        priority.AutoSize = true;\n        priority.Dock = DockStyle.Top;\n        priority.TabIndex = 4;\n        priority.Controls.AddRange(new Control[] { normal, urgent });\n\n        done.AutoSize = true;\n        done.Name = \"done\";\n        done.TabIndex = 5;\n        done.Text = \"Com&pletada\";\n\n        show.AutoSize = true;\n        show.Name = \"show\";\n        show.TabIndex = 6;\n        show.Text = \"&Mostrar tarea\";\n        show.Click += ShowTask;\n\n        summary.AutoSize = true;\n        summary.Dock = DockStyle.Top;\n        summary.Name = \"summary\";\n        summary.TabIndex = 7;\n        summary.Text = \"Sin tarea seleccionada.\";\n\n        layout.AutoScroll = true;\n        layout.ColumnCount = 1;\n        layout.ColumnStyles.Add(new ColumnStyle(SizeType.Percent, 100F));\n        layout.Dock = DockStyle.Fill;\n        layout.Padding = new Padding(12);\n        layout.RowCount = 9;\n        layout.RowStyles.Add(new RowStyle(SizeType.AutoSize));\n        layout.RowStyles.Add(new RowStyle(SizeType.AutoSize));\n        layout.RowStyles.Add(new RowStyle(SizeType.AutoSize));\n        layout.RowStyles.Add(new RowStyle(SizeType.AutoSize));\n        layout.RowStyles.Add(new RowStyle(SizeType.AutoSize));\n        layout.RowStyles.Add(new RowStyle(SizeType.AutoSize));\n        layout.RowStyles.Add(new RowStyle(SizeType.AutoSize));\n        layout.RowStyles.Add(new RowStyle(SizeType.AutoSize));\n        layout.RowStyles.Add(new RowStyle(SizeType.Percent, 100F));\n        layout.Controls.Add(titleLabel, 0, 0);\n        layout.Controls.Add(title, 0, 1);\n        layout.Controls.Add(categoryLabel, 0, 2);\n        layout.Controls.Add(category, 0, 3);\n        layout.Controls.Add(priority, 0, 4);\n        layout.Controls.Add(done, 0, 5);\n        layout.Controls.Add(show, 0, 6);\n        layout.Controls.Add(summary, 0, 7);\n\n        AcceptButton = show;\n        AutoScaleDimensions = new SizeF(7F, 15F);\n        AutoScaleMode = AutoScaleMode.Font;\n        ClientSize = new Size(460, 275);\n        Controls.Add(layout);\n        StartPosition = FormStartPosition.CenterScreen;\n        Text = \"Tarea de práctica\";\n        priority.ResumeLayout(false);\n        priority.PerformLayout();\n        layout.ResumeLayout(false);\n        layout.PerformLayout();\n        ResumeLayout(false);\n    }\n}",
        "id": "csharp/windows-forms/checkbox-radio/checkbox-radio-proyecto",
        "title": "Elegir prioridad y estado",
        "instructions": "Marca Urgente, elige Normal y vuelve a marcar Urgente. Activa Completada y comprueba que la prioridad conserva su valor.",
        "requirements": "Windows con el runtime de escritorio .NET 10 y el SDK indicado en `global.json`.",
        "commands": "dotnet run --project WinForms.Checks/WinForms.Checks.csproj",
        "profile": "csharp",
        "external": true,
        "projectArchive": "proyectos/windows-forms.zip",
        "resultKind": "proyecto",
        "expected": {
          "description": "Solo queda un radio de prioridad marcado. La verificación ejercita también el estado Pendiente."
        },
        "textOutput": "Solo queda un radio de prioridad marcado. La verificación ejercita también el estado Pendiente.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/windows-forms/combobox",
    "remember": "Usa `DropDownList` para escoger entre Trabajo y Personal. `SelectedIndex` define el valor inicial.",
    "related": [
      "lenguajes/csharp/windows-forms/checkbox-radio"
    ],
    "reference": "https://learn.microsoft.com/en-us/dotnet/desktop/winforms/controls/overview",
    "examples": [
      {
        "filename": "WinForms/MainForm.Designer.cs",
        "language": "csharp",
        "code": "namespace Todo.Desktop;\n\npartial class MainForm\n{\n    private TableLayoutPanel layout = null!;\n    private Label titleLabel = null!;\n    private Label categoryLabel = null!;\n    private FlowLayoutPanel priority = null!;\n    private RadioButton normal = null!;\n    private Button show = null!;\n    private TextBox title = null!;\n    private ComboBox category = null!;\n    private RadioButton urgent = null!;\n    private CheckBox done = null!;\n    private Label summary = null!;\n\n    private void InitializeComponent()\n    {\n        layout = new TableLayoutPanel();\n        titleLabel = new Label();\n        categoryLabel = new Label();\n        priority = new FlowLayoutPanel();\n        normal = new RadioButton();\n        show = new Button();\n        title = new TextBox();\n        category = new ComboBox();\n        urgent = new RadioButton();\n        done = new CheckBox();\n        summary = new Label();\n\n        SuspendLayout();\n        layout.SuspendLayout();\n        priority.SuspendLayout();\n\n        titleLabel.AutoSize = true;\n        titleLabel.TabIndex = 0;\n        titleLabel.Text = \"&Título\";\n\n        title.AccessibleName = \"Título\";\n        title.Dock = DockStyle.Top;\n        title.MaxLength = 120;\n        title.Name = \"title\";\n        title.TabIndex = 1;\n\n        categoryLabel.AutoSize = true;\n        categoryLabel.TabIndex = 2;\n        categoryLabel.Text = \"&Categoría\";\n\n        category.AccessibleName = \"Categoría\";\n        category.Dock = DockStyle.Top;\n        category.DropDownStyle = ComboBoxStyle.DropDownList;\n        category.Items.AddRange(new object[] { \"Trabajo\", \"Personal\" });\n        category.Name = \"category\";\n        category.SelectedIndex = 0;\n        category.TabIndex = 3;\n\n        normal.AutoSize = true;\n        normal.Checked = true;\n        normal.Name = \"normal\";\n        normal.TabIndex = 0;\n        normal.Text = \"&Normal\";\n\n        urgent.AutoSize = true;\n        urgent.Name = \"urgent\";\n        urgent.TabIndex = 1;\n        urgent.Text = \"&Urgente\";\n\n        priority.AccessibleName = \"Prioridad\";\n        priority.AutoSize = true;\n        priority.Dock = DockStyle.Top;\n        priority.TabIndex = 4;\n        priority.Controls.AddRange(new Control[] { normal, urgent });\n\n        done.AutoSize = true;\n        done.Name = \"done\";\n        done.TabIndex = 5;\n        done.Text = \"Com&pletada\";\n\n        show.AutoSize = true;\n        show.Name = \"show\";\n        show.TabIndex = 6;\n        show.Text = \"&Mostrar tarea\";\n        show.Click += ShowTask;\n\n        summary.AutoSize = true;\n        summary.Dock = DockStyle.Top;\n        summary.Name = \"summary\";\n        summary.TabIndex = 7;\n        summary.Text = \"Sin tarea seleccionada.\";\n\n        layout.AutoScroll = true;\n        layout.ColumnCount = 1;\n        layout.ColumnStyles.Add(new ColumnStyle(SizeType.Percent, 100F));\n        layout.Dock = DockStyle.Fill;\n        layout.Padding = new Padding(12);\n        layout.RowCount = 9;\n        layout.RowStyles.Add(new RowStyle(SizeType.AutoSize));\n        layout.RowStyles.Add(new RowStyle(SizeType.AutoSize));\n        layout.RowStyles.Add(new RowStyle(SizeType.AutoSize));\n        layout.RowStyles.Add(new RowStyle(SizeType.AutoSize));\n        layout.RowStyles.Add(new RowStyle(SizeType.AutoSize));\n        layout.RowStyles.Add(new RowStyle(SizeType.AutoSize));\n        layout.RowStyles.Add(new RowStyle(SizeType.AutoSize));\n        layout.RowStyles.Add(new RowStyle(SizeType.AutoSize));\n        layout.RowStyles.Add(new RowStyle(SizeType.Percent, 100F));\n        layout.Controls.Add(titleLabel, 0, 0);\n        layout.Controls.Add(title, 0, 1);\n        layout.Controls.Add(categoryLabel, 0, 2);\n        layout.Controls.Add(category, 0, 3);\n        layout.Controls.Add(priority, 0, 4);\n        layout.Controls.Add(done, 0, 5);\n        layout.Controls.Add(show, 0, 6);\n        layout.Controls.Add(summary, 0, 7);\n\n        AcceptButton = show;\n        AutoScaleDimensions = new SizeF(7F, 15F);\n        AutoScaleMode = AutoScaleMode.Font;\n        ClientSize = new Size(460, 275);\n        Controls.Add(layout);\n        StartPosition = FormStartPosition.CenterScreen;\n        Text = \"Tarea de práctica\";\n        priority.ResumeLayout(false);\n        priority.PerformLayout();\n        layout.ResumeLayout(false);\n        layout.PerformLayout();\n        ResumeLayout(false);\n    }\n}",
        "id": "csharp/windows-forms/combobox/combobox-proyecto",
        "title": "Cambiar la categoría de la tarea",
        "instructions": "Selecciona Personal y pulsa Mostrar tarea. Luego elige Trabajo y repite la operación con el mismo título.",
        "requirements": "Windows con el runtime de escritorio .NET 10 y el SDK indicado en `global.json`.",
        "commands": "dotnet run --project WinForms.Checks/WinForms.Checks.csproj",
        "profile": "csharp",
        "external": true,
        "projectArchive": "proyectos/windows-forms.zip",
        "resultKind": "proyecto",
        "expected": {
          "description": "El resumen usa la categoría seleccionada en cada clic."
        },
        "textOutput": "El resumen usa la categoría seleccionada en cada clic.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  },
  {
    "id": "lenguajes/csharp/windows-forms/disenador",
    "remember": "Configura aspecto, nombres y orden de teclado en el diseñador. Mantén la validación y las acciones en `MainForm.cs`.",
    "related": [
      "lenguajes/csharp/clases-y-objetos/partial",
      "lenguajes/csharp/windows-forms/form-eventos"
    ],
    "reference": "https://learn.microsoft.com/en-us/dotnet/desktop/winforms/overview/",
    "examples": [
      {
        "filename": "Terminal",
        "language": "bash",
        "code": "dotnet run --project WinForms/WinForms.csproj",
        "id": "csharp/windows-forms/disenador/disenador-proyecto",
        "title": "Abrir la vista Diseño en Visual Studio",
        "instructions": "Abre WinForms.csproj en Visual Studio y elige Ver diseñador en MainForm.cs. Revisa el TabIndex de los campos y vuelve a ejecutar el ejercicio.",
        "requirements": "Windows con el runtime de escritorio .NET 10 y el SDK indicado en `global.json`.",
        "commands": "dotnet run --project WinForms/WinForms.csproj",
        "profile": "csharp",
        "external": true,
        "projectArchive": "proyectos/windows-forms.zip",
        "resultKind": "proyecto",
        "expected": {
          "description": "Tab recorre título, categoría, prioridad, estado y botón en el orden de la ventana."
        },
        "textOutput": "Tab recorre título, categoría, prioridad, estado y botón en el orden de la ventana.",
        "resultLabel": "Ver resultado esperado"
      }
    ]
  }
];

namespace Todo.Desktop;

partial class MainForm
{
    private TableLayoutPanel layout = null!;
    private Label titleLabel = null!;
    private Label categoryLabel = null!;
    private FlowLayoutPanel priority = null!;
    private RadioButton normal = null!;
    private Button show = null!;
    private TextBox title = null!;
    private ComboBox category = null!;
    private RadioButton urgent = null!;
    private CheckBox done = null!;
    private Label summary = null!;

    private void InitializeComponent()
    {
        layout = new TableLayoutPanel();
        titleLabel = new Label();
        categoryLabel = new Label();
        priority = new FlowLayoutPanel();
        normal = new RadioButton();
        show = new Button();
        title = new TextBox();
        category = new ComboBox();
        urgent = new RadioButton();
        done = new CheckBox();
        summary = new Label();

        SuspendLayout();
        layout.SuspendLayout();
        priority.SuspendLayout();

        titleLabel.AutoSize = true;
        titleLabel.TabIndex = 0;
        titleLabel.Text = "&Título";

        title.AccessibleName = "Título";
        title.Dock = DockStyle.Top;
        title.MaxLength = 120;
        title.Name = "title";
        title.TabIndex = 1;

        categoryLabel.AutoSize = true;
        categoryLabel.TabIndex = 2;
        categoryLabel.Text = "&Categoría";

        category.AccessibleName = "Categoría";
        category.Dock = DockStyle.Top;
        category.DropDownStyle = ComboBoxStyle.DropDownList;
        category.Items.AddRange(new object[] { "Trabajo", "Personal" });
        category.Name = "category";
        category.SelectedIndex = 0;
        category.TabIndex = 3;

        normal.AutoSize = true;
        normal.Checked = true;
        normal.Name = "normal";
        normal.TabIndex = 0;
        normal.Text = "&Normal";

        urgent.AutoSize = true;
        urgent.Name = "urgent";
        urgent.TabIndex = 1;
        urgent.Text = "&Urgente";

        priority.AccessibleName = "Prioridad";
        priority.AutoSize = true;
        priority.Dock = DockStyle.Top;
        priority.TabIndex = 4;
        priority.Controls.AddRange(new Control[] { normal, urgent });

        done.AutoSize = true;
        done.Name = "done";
        done.TabIndex = 5;
        done.Text = "Com&pletada";

        show.AutoSize = true;
        show.Name = "show";
        show.TabIndex = 6;
        show.Text = "&Mostrar tarea";
        show.Click += ShowTask;

        summary.AutoSize = true;
        summary.Dock = DockStyle.Top;
        summary.Name = "summary";
        summary.TabIndex = 7;
        summary.Text = "Sin tarea seleccionada.";

        layout.AutoScroll = true;
        layout.ColumnCount = 1;
        layout.ColumnStyles.Add(new ColumnStyle(SizeType.Percent, 100F));
        layout.Dock = DockStyle.Fill;
        layout.Padding = new Padding(12);
        layout.RowCount = 9;
        layout.RowStyles.Add(new RowStyle(SizeType.AutoSize));
        layout.RowStyles.Add(new RowStyle(SizeType.AutoSize));
        layout.RowStyles.Add(new RowStyle(SizeType.AutoSize));
        layout.RowStyles.Add(new RowStyle(SizeType.AutoSize));
        layout.RowStyles.Add(new RowStyle(SizeType.AutoSize));
        layout.RowStyles.Add(new RowStyle(SizeType.AutoSize));
        layout.RowStyles.Add(new RowStyle(SizeType.AutoSize));
        layout.RowStyles.Add(new RowStyle(SizeType.AutoSize));
        layout.RowStyles.Add(new RowStyle(SizeType.Percent, 100F));
        layout.Controls.Add(titleLabel, 0, 0);
        layout.Controls.Add(title, 0, 1);
        layout.Controls.Add(categoryLabel, 0, 2);
        layout.Controls.Add(category, 0, 3);
        layout.Controls.Add(priority, 0, 4);
        layout.Controls.Add(done, 0, 5);
        layout.Controls.Add(show, 0, 6);
        layout.Controls.Add(summary, 0, 7);

        AcceptButton = show;
        AutoScaleDimensions = new SizeF(7F, 15F);
        AutoScaleMode = AutoScaleMode.Font;
        ClientSize = new Size(460, 275);
        Controls.Add(layout);
        StartPosition = FormStartPosition.CenterScreen;
        Text = "Tarea de práctica";
        priority.ResumeLayout(false);
        priority.PerformLayout();
        layout.ResumeLayout(false);
        layout.PerformLayout();
        ResumeLayout(false);
    }
}

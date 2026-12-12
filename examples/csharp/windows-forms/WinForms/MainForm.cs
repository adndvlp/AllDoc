namespace Todo.Desktop;

public partial class MainForm : Form
{
    public MainForm() => InitializeComponent();

    private void ShowTask(object? sender, EventArgs e)
    {
        string taskTitle = title.Text.Trim();
        if (taskTitle.Length == 0)
        {
            summary.Text = "Escribe un título.";
            title.Focus();
            return;
        }

        string priority = urgent.Checked ? "Urgente" : "Normal";
        string state = done.Checked ? "Completada" : "Pendiente";
        summary.Text = $"Tarea: {taskTitle} · {category.SelectedItem} · {priority} · {state}";
    }
}

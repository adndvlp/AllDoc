using Todo.Desktop;

namespace Todo.Desktop.Checks;

internal static class Program
{
    [STAThread]
    private static int Main()
    {
        Application.EnableVisualStyles();
        using var form = new MainForm();
        Exception? failure = null;

        form.Shown += (_, _) => form.BeginInvoke((Action)(() =>
        {
            try
            {
                AssertForm(form);
            }
            catch (Exception error)
            {
                failure = error;
            }
            finally
            {
                form.Close();
            }
        }));
        Application.Run(form);

        if (failure is null)
        {
            Console.WriteLine("Windows Forms: el botón valida y actualiza la etiqueta.");
            return 0;
        }
        Console.Error.WriteLine(failure);
        return 1;
    }

    private static void AssertForm(MainForm form)
    {
        var title = Get<TextBox>(form, "title");
        var category = Get<ComboBox>(form, "category");
        var normal = Get<RadioButton>(form, "normal");
        var urgent = Get<RadioButton>(form, "urgent");
        var done = Get<CheckBox>(form, "done");
        var show = Get<Button>(form, "show");
        var summary = Get<Label>(form, "summary");

        Expect(form.AcceptButton == show, "El botón debe ser la acción de Enter.");
        Expect(category.DropDownStyle == ComboBoxStyle.DropDownList, "La categoría debe limitarse a las opciones.");
        title.Text = "  ";
        show.PerformClick();
        Expect(summary.Text == "Escribe un título.", "El clic con un título vacío debe mostrar el error.");

        title.Text = "  Revisar  ";
        category.SelectedItem = "Personal";
        urgent.Checked = true;
        done.Checked = true;
        Expect(!normal.Checked && urgent.Checked && done.Checked, "La prioridad es exclusiva y el estado es independiente.");
        show.PerformClick();
        Expect(summary.Text == "Tarea: Revisar · Personal · Urgente · Completada",
            $"El clic debe actualizar la etiqueta. Resultado: {summary.Text}");

        normal.Checked = true;
        category.SelectedItem = "Trabajo";
        done.Checked = false;
        show.PerformClick();
        Expect(summary.Text == "Tarea: Revisar · Trabajo · Normal · Pendiente",
            $"El clic debe leer las opciones actuales. Resultado: {summary.Text}");
    }

    private static T Get<T>(Control parent, string name) where T : Control =>
        (T)parent.Controls.Find(name, searchAllChildren: true).Single();

    private static void Expect(bool condition, string message)
    {
        if (!condition) throw new InvalidOperationException(message);
    }
}

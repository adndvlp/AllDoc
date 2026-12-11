using System.Globalization;
using Todo.Core;

if (args is ["--configuracion"])
{
#if DEBUG
    Console.WriteLine("Debug");
#else
    Console.WriteLine("Release");
#endif
    return 0;
}

IEnumerable<User> users = SeedData.Users;
if (args.Length > 0)
{
    if (args.Length != 1 || !int.TryParse(args[0], NumberStyles.None, CultureInfo.InvariantCulture, out int ownerId)
        || SeedData.Users.SingleOrDefault(user => user.Id == ownerId) is not { } owner)
    {
        Console.Error.WriteLine("Indica un usuario de la semilla: 1, 2 o 3.");
        return 2;
    }
    users = [owner];
}

using var cancellation = new CancellationTokenSource();
Console.CancelKeyPress += CancelReport;
try
{
    ITodoService service = SeedData.Create();
    var reports = users.Select(user => (User: user, Report: service.GetPendingReport(user.Id, cancellation.Token))).ToArray();
    TaskItem[] pending = reports.SelectMany(entry => entry.Report.Items).OrderBy(item => item.Id).ToArray();
    var dueOrder = pending.OrderBy(item => item.DueAt is null).ThenBy(item => item.DueAt).ThenBy(item => item.Id);

    cancellation.Token.ThrowIfCancellationRequested();
    Console.WriteLine($"Pendientes: {Ids(pending)}");
    foreach (var (user, report) in reports)
        Console.WriteLine($"{user.Name}: {report.Items.Count} pendientes");
    Console.WriteLine($"Vencidas: {reports.Sum(entry => entry.Report.OverdueCount)}");
    Console.WriteLine("Horas pendientes: " + pending.Sum(item => item.EstimatedHours).ToString("0.0", CultureInfo.InvariantCulture));
    Console.WriteLine($"Prioridad High: {pending.Count(item => item.Priority == Priority.High)}");
    Console.WriteLine($"Por vencimiento: {Ids(dueOrder)}");
    return 0;
}
catch (OperationCanceledException error) when (error.CancellationToken == cancellation.Token)
{
    Console.Error.WriteLine("Informe cancelado.");
    return 130;
}
finally
{
    Console.CancelKeyPress -= CancelReport;
}

static string Ids(IEnumerable<TaskItem> items) => string.Join(",", items.Select(item => item.Id));

void CancelReport(object? sender, ConsoleCancelEventArgs eventArgs)
{
    eventArgs.Cancel = true;
    cancellation.Cancel();
}

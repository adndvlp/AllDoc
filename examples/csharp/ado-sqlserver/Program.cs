using System.Data;
using Microsoft.Data.SqlClient;

const string setting = "ALLDOC_TODO_SQLSERVER_CONNECTION_STRING";
string? connectionString = Environment.GetEnvironmentVariable(setting);
if (string.IsNullOrWhiteSpace(connectionString))
{
    Console.Error.WriteLine($"Configura {setting} con una base de SQL Server de práctica.");
    return 2;
}

var settings = new SqlConnectionStringBuilder(connectionString);
if (settings.InitialCatalog.ToLowerInvariant() is "" or "master" or "msdb" or "model" or "tempdb")
{
    Console.Error.WriteLine("Indica una base de práctica en el parámetro Database.");
    return 2;
}

using var timeout = new CancellationTokenSource(TimeSpan.FromSeconds(30));
CancellationToken token = timeout.Token;
await using var connection = new SqlConnection(settings.ConnectionString);
await connection.OpenAsync(token);
await PrepareAsync(connection, token);
Console.WriteLine("Conexión: SQL Server");

const int owner = 1;
const string title = "Preparar reunión de O'Brien";
var tasks = new TodoCommands(connection);
var initial = await tasks.ListAsync(owner, token);
Console.WriteLine("Ana: " + string.Join(",", initial.Select(task => task.Id)));

await using (var transaction = (SqlTransaction)await connection.BeginTransactionAsync(token))
{
    var commands = new TodoCommands(connection, transaction);
    int id = await commands.CreateAsync(owner, title, token);
    var added = await commands.FindAsync(owner, id, token);
    Require(added is { IsDone: false } && added.Title == title, "El alta debe conservar el título.");
    Require(await commands.FindAsync(2, id, token) is null, "El filtro debe limitar el listado al propietario.");
    Console.WriteLine($"Título guardado: {added!.Title}");
    Require(await commands.CompleteAsync(owner, id, token), "Se esperaba actualizar una fila.");
    Require(await commands.FindAsync(owner, id, token) is { IsDone: true }, "La lectura debe reflejar el cambio.");
    Console.WriteLine("Actualización: completada");
    Require(await commands.DeleteAsync(owner, id, token), "Se esperaba borrar la fila creada.");
    await transaction.CommitAsync(token);
    Require(await tasks.FindAsync(owner, id, token) is null, "El borrado debe persistir después del commit.");
    Console.WriteLine("Eliminación: confirmada");
}

int temporaryId;
await using (var transaction = (SqlTransaction)await connection.BeginTransactionAsync(token))
{
    var commands = new TodoCommands(connection, transaction);
    temporaryId = await commands.CreateAsync(owner, "Tarea temporal", token);
    Require(await commands.FindAsync(owner, temporaryId, token) is not null, "La transacción debe ver su alta.");
    Console.WriteLine($"Tareas dentro de la transacción: {(await commands.ListAsync(owner, token)).Count}");
    await transaction.RollbackAsync(token);
}
var final = await tasks.ListAsync(owner, token);
Require(await tasks.FindAsync(owner, temporaryId, token) is null && initial.SequenceEqual(final),
    "El rollback debe conservar el listado inicial.");
Console.WriteLine($"Tareas después de revertir: {final.Count}");
return 0;

static async Task PrepareAsync(SqlConnection connection, CancellationToken token)
{
    await using var transaction = (SqlTransaction)await connection.BeginTransactionAsync(IsolationLevel.Serializable, token);
    foreach (var name in new[] { "schema.sql", "seed.sql" })
    {
        string sql = await File.ReadAllTextAsync(Path.Combine(AppContext.BaseDirectory, name), token);
        using var command = new SqlCommand(sql, connection, transaction);
        await command.ExecuteNonQueryAsync(token);
    }
    await transaction.CommitAsync(token);
}

static void Require(bool condition, string message)
{
    if (!condition) throw new InvalidOperationException(message);
}

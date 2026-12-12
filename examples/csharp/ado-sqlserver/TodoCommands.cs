using System.Data;
using Microsoft.Data.SqlClient;

internal sealed record TaskRow(int Id, string Title, bool IsDone);

internal sealed class TodoCommands(SqlConnection connection, SqlTransaction? transaction = null)
{
    public async Task<IReadOnlyList<TaskRow>> ListAsync(int ownerId, CancellationToken token)
    {
        using var command = ForOwner("""
            SELECT Id, Title, IsDone FROM dbo.AllDocTodoItems
            WHERE UserId = @ownerId ORDER BY Id;
            """, ownerId);
        await using var reader = await command.ExecuteReaderAsync(token);
        List<TaskRow> tasks = [];
        while (await reader.ReadAsync(token)) tasks.Add(Read(reader));
        return tasks;
    }

    public async Task<TaskRow?> FindAsync(int ownerId, int id, CancellationToken token)
    {
        using var command = ById("""
            SELECT Id, Title, IsDone FROM dbo.AllDocTodoItems
            WHERE UserId = @ownerId AND Id = @id;
            """, ownerId, id);
        await using var reader = await command.ExecuteReaderAsync(token);
        return await reader.ReadAsync(token) ? Read(reader) : null;
    }

    public async Task<int> CreateAsync(int ownerId, string title, CancellationToken token)
    {
        using var command = ForOwner("""
            INSERT dbo.AllDocTodoItems (UserId, Title, IsDone)
            OUTPUT INSERTED.Id
            VALUES (@ownerId, @title, 0);
            """, ownerId);
        command.Parameters.Add("@title", SqlDbType.NVarChar, 120).Value = title;
        return (int)(await command.ExecuteScalarAsync(token)
            ?? throw new InvalidOperationException("El alta debe devolver el ID generado."));
    }

    public async Task<bool> CompleteAsync(int ownerId, int id, CancellationToken token)
    {
        using var command = ById("""
            UPDATE dbo.AllDocTodoItems SET IsDone = 1
            WHERE UserId = @ownerId AND Id = @id;
            """, ownerId, id);
        return await command.ExecuteNonQueryAsync(token) == 1;
    }

    public async Task<bool> DeleteAsync(int ownerId, int id, CancellationToken token)
    {
        using var command = ById("""
            DELETE FROM dbo.AllDocTodoItems
            WHERE UserId = @ownerId AND Id = @id;
            """, ownerId, id);
        return await command.ExecuteNonQueryAsync(token) == 1;
    }

    private SqlCommand ForOwner(string sql, int ownerId)
    {
        var command = new SqlCommand(sql, connection, transaction);
        command.Parameters.Add("@ownerId", SqlDbType.Int).Value = ownerId;
        return command;
    }

    private SqlCommand ById(string sql, int ownerId, int id)
    {
        var command = ForOwner(sql, ownerId);
        command.Parameters.Add("@id", SqlDbType.Int).Value = id;
        return command;
    }

    private static TaskRow Read(SqlDataReader reader) => new(reader.GetInt32(0), reader.GetString(1), reader.GetBoolean(2));
}

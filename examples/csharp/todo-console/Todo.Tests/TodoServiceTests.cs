using Todo.Core;
using Todo.Core.Models;
using Todo.Core.Services;
using Xunit;

namespace Todo.Tests;

public sealed class TodoServiceTests
{
    [Fact]
    public void ListsOnlyTheOwnersTasksInIdOrder()
    {
        var service = SeedData.Create();

        Assert.Equal(new[] { 1, 2, 3 }, service.List(1).Select(item => item.Id));
        Assert.Equal(new[] { 4, 5, 6 }, service.List(2).Select(item => item.Id));
        Assert.Empty(service.List(3));
        Assert.Empty(service.List(99));
        Assert.Null(service.Find(1, 6));
        Assert.Null(service.Find(1, 99));
        Assert.Equal("Leer", service.Find(1, 1)?.Title);
    }

    [Fact]
    public void ReportsPendingTasksAtAKnownTime()
    {
        var service = SeedData.Create();

        var ana = service.GetPendingReport(1);
        var luis = service.GetPendingReport(2);

        Assert.Equal(new[] { 1, 3 }, ana.Items.Select(item => item.Id));
        Assert.Equal(new[] { 4, 6 }, luis.Items.Select(item => item.Id));
        Assert.Equal(1, ana.OverdueCount);
        Assert.Equal(0, luis.OverdueCount);
        var pending = ana.Items.Concat(luis.Items).ToArray();
        Assert.Equal(9.5m, pending.Sum(item => item.EstimatedHours));
        Assert.Equal(3, pending.Count(item => item.Priority == Priority.High));
        Assert.Empty(service.GetPendingReport(3).Items);
    }

    [Theory]
    [InlineData("")]
    [InlineData(" \t")]
    public void RejectsBlankTitlesWithoutChangingTasks(string title)
    {
        var service = SeedData.Create();
        var candidate = SeedData.Tasks[0] with { Id = 7, Title = title };

        Assert.False(service.Register(1, candidate));
        Assert.Equal(3, service.List(1).Count);
        Assert.Null(service.Find(1, 7));
    }

    [Fact]
    public void RejectsAnUnknownOwnerCrossOwnerCreationAndDuplicateIds()
    {
        var service = SeedData.Create();
        var candidate = SeedData.Tasks[0] with { Id = 7 };

        Assert.False(service.Register(99, candidate with { UserId = 99 }));
        Assert.False(service.Register(2, candidate));
        Assert.False(service.Register(2, candidate with { Id = 1, UserId = 2 }));
        Assert.Equal(6, SeedData.Users.Sum(user => service.List(user.Id).Count));
        Assert.Null(service.Find(2, 1));
        Assert.True(service.Register(1, candidate));
        Assert.Equal(candidate, service.Find(1, 7));
    }

    [Fact]
    public void OnlyTheOwnerCanCompleteATaskAndSnapshotsStayIndependent()
    {
        var service = SeedData.Create();
        var previous = service.List(1);

        Assert.False(service.Complete(2, 1));
        Assert.False(service.Complete(1, 99));
        Assert.Equal(false, service.Find(1, 1)?.IsDone);
        Assert.True(service.Complete(1, 1));
        Assert.True(service.Complete(1, 1));
        Assert.Equal(true, service.Find(1, 1)?.IsDone);
        Assert.False(previous[0].IsDone);
        Assert.Equal(new[] { 3 }, service.GetPendingReport(1).Items.Select(item => item.Id));
    }

    [Fact]
    public void AnEmptyBoardHasNoPendingTasks()
    {
        var service = new InMemoryTodoService(SeedData.Users, [], new FixedClock(SeedData.ReferenceTime));

        var report = service.GetPendingReport(1);

        Assert.Empty(service.List(1));
        Assert.Empty(report.Items);
        Assert.Equal(0, report.OverdueCount);
    }

    [Fact]
    public void DueAtTheReferenceTimeDoesNotCountAsOverdue()
    {
        var dueNow = SeedData.Tasks[0] with { DueAt = SeedData.ReferenceTime };
        var service = new InMemoryTodoService(SeedData.Users, [dueNow], new FixedClock(SeedData.ReferenceTime));

        Assert.Equal(0, service.GetPendingReport(1).OverdueCount);
    }

    [Fact]
    public void ACancelledReportExitsBeforeReadingTheClock()
    {
        using var cancellation = new CancellationTokenSource();
        cancellation.Cancel();
        var clock = new FixedClock(SeedData.ReferenceTime, () => throw new InvalidOperationException("Se leyó el reloj"));
        var service = new InMemoryTodoService(SeedData.Users, SeedData.Tasks, clock);

        var error = Assert.Throws<OperationCanceledException>(() => service.GetPendingReport(1, cancellation.Token));

        Assert.Equal(cancellation.Token, error.CancellationToken);
    }

    [Fact]
    public void CancellationDuringAReportLeavesTasksUnchangedAndAllowsRetry()
    {
        using var cancellation = new CancellationTokenSource();
        var clock = new FixedClock(SeedData.ReferenceTime, cancellation.Cancel);
        var service = new InMemoryTodoService(SeedData.Users, SeedData.Tasks, clock);

        var error = Assert.Throws<OperationCanceledException>(() => service.GetPendingReport(1, cancellation.Token));

        Assert.Equal(cancellation.Token, error.CancellationToken);
        Assert.Equal(new[] { 1, 2, 3 }, service.List(1).Select(item => item.Id));
        Assert.Equal(2, service.GetPendingReport(1).Items.Count);
    }

    private sealed class FixedClock(DateTimeOffset now, Action? onRead = null) : TimeProvider
    {
        public override DateTimeOffset GetUtcNow()
        {
            onRead?.Invoke();
            return now;
        }
    }
}

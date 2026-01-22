using System.Collections.Concurrent;
using Privflow.Api.Models;

namespace Privflow.Api.Repositories;

/// <summary>
/// In-memory implementation of encrypted item storage.
/// This is a temporary solution to avoid locking into a specific database technology.
/// Thread-safe using ConcurrentDictionary.
/// </summary>
public class InMemoryEncryptedItemRepository : IEncryptedItemRepository
{
    private readonly ConcurrentDictionary<string, EncryptedItemDto> _items = new();

    public Task<EncryptedItemDto> AddAsync(CreateEncryptedItemRequest request)
    {
        var now = DateTime.UtcNow;
        var item = new EncryptedItemDto(
            Id: Guid.NewGuid().ToString(),
            UserId: request.UserId,
            Ciphertext: request.Ciphertext,
            Type: request.Type,
            CreatedAt: now,
            UpdatedAt: now
        );

        _items.TryAdd(item.Id, item);
        return Task.FromResult(item);
    }

    public Task<IEnumerable<EncryptedItemDto>> GetByUserIdAsync(string userId, string? type = null)
    {
        var query = _items.Values.Where(item => item.UserId == userId);

        if (!string.IsNullOrEmpty(type))
        {
            query = query.Where(item => item.Type.Equals(type, StringComparison.OrdinalIgnoreCase));
        }

        return Task.FromResult(query.AsEnumerable());
    }
}

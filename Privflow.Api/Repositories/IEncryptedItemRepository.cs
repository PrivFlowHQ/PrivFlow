using Privflow.Api.Models;

namespace Privflow.Api.Repositories;

/// <summary>
/// Repository for managing encrypted items with zero-knowledge persistence.
/// </summary>
public interface IEncryptedItemRepository
{
    /// <summary>
    /// Adds a new encrypted item to storage.
    /// </summary>
    Task<EncryptedItemDto> AddAsync(CreateEncryptedItemRequest request);

    /// <summary>
    /// Retrieves encrypted items filtered by userId and optionally by type.
    /// </summary>
    Task<IEnumerable<EncryptedItemDto>> GetByUserIdAsync(string userId, string? type = null);
}

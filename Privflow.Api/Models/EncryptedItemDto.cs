namespace Privflow.Api.Models;

/// <summary>
/// Represents an encrypted data item stored in zero-knowledge fashion.
/// The server treats ciphertext as an opaque blob and never decrypts it.
/// </summary>
public record EncryptedItemDto(
    string Id,
    string UserId,
    string Ciphertext,
    string Type,
    DateTime CreatedAt,
    DateTime UpdatedAt
);

/// <summary>
/// Request payload for creating a new encrypted item.
/// </summary>
public record CreateEncryptedItemRequest(
    string UserId,
    string Ciphertext,
    string Type
);

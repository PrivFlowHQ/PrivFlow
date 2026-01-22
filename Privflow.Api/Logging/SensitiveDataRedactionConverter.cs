using System.Text.Json;
using System.Text.Json.Serialization;

namespace Privflow.Api.Logging;

/// <summary>
/// Custom JSON converter that redacts sensitive fields to prevent accidental logging of plaintext data.
/// </summary>
public class SensitiveDataRedactionConverter : JsonConverter<object>
{
    private static readonly HashSet<string> SensitiveFieldNames = new(StringComparer.OrdinalIgnoreCase)
    {
        "ciphertext",
        "userId",
        "deviceId",
        "password",
        "token",
        "secret",
        "key"
    };

    public override bool CanConvert(Type typeToConvert)
    {
        return true;
    }

    public override object? Read(ref Utf8JsonReader reader, Type typeToConvert, JsonSerializerOptions options)
    {
        throw new NotImplementedException("Deserialization is not supported by this converter");
    }

    public override void Write(Utf8JsonWriter writer, object value, JsonSerializerOptions options)
    {
        if (value is null)
        {
            writer.WriteNullValue();
            return;
        }

        var type = value.GetType();
        
        // For simple types, write directly
        if (type.IsPrimitive || type == typeof(string) || type == typeof(DateTime) || type == typeof(DateTimeOffset))
        {
            JsonSerializer.Serialize(writer, value, value.GetType(), options);
            return;
        }

        writer.WriteStartObject();

        foreach (var property in type.GetProperties())
        {
            var propertyValue = property.GetValue(value);
            writer.WritePropertyName(options.PropertyNamingPolicy?.ConvertName(property.Name) ?? property.Name);

            if (SensitiveFieldNames.Contains(property.Name))
            {
                writer.WriteStringValue("[REDACTED]");
            }
            else if (propertyValue is null)
            {
                writer.WriteNullValue();
            }
            else
            {
                JsonSerializer.Serialize(writer, propertyValue, propertyValue.GetType(), options);
            }
        }

        writer.WriteEndObject();
    }
}

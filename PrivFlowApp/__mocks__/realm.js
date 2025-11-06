/**
 * Mock for Realm database in Jest tests
 * This provides a simplified in-memory implementation for testing
 */

class MockRealm {
  constructor(config) {
    this.config = config;
    this.data = {};

    // Initialize data stores for each schema
    if (config.schema) {
      config.schema.forEach(schema => {
        const schemaName = typeof schema === 'string' ? schema : schema.name;
        this.data[schemaName] = [];
      });
    }
  }

  objects(schemaName) {
    if (!this.data[schemaName]) {
      this.data[schemaName] = [];
    }

    const items = this.data[schemaName];

    // Create a chainable query result object
    const createQueryResult = data => {
      const result = {
        get length() {
          return data.length;
        },
        filtered: (query, ...args) => {
          // Helper to parse value from placeholder or literal
          const parseValue = valueStr => {
            if (valueStr.startsWith('$')) {
              const argIndex = parseInt(valueStr.replace('$', ''), 10);
              return args[argIndex];
            }
            // Parse literal value
            if (valueStr === 'true') return true;
            if (valueStr === 'false') return false;
            if (valueStr === 'null') return null;
            if (!isNaN(valueStr)) return Number(valueStr);
            return valueStr.replace(/['"]/g, ''); // Remove quotes
          };

          // Helper to evaluate a single condition
          const evaluateCondition = (condition, item) => {
            // Handle != nil check
            if (condition.includes('!= nil')) {
              const field = condition.split('!=')[0].trim();
              return item[field] != null && item[field] !== undefined;
            }

            // Handle comparison operators (order matters: >= before >, <= before <)
            const operators = [
              { symbol: '==', compare: (a, b) => a === b },
              { symbol: '>=', compare: (a, b) => a >= b },
              { symbol: '<=', compare: (a, b) => a <= b },
              { symbol: '>', compare: (a, b) => a > b },
              { symbol: '<', compare: (a, b) => a < b },
            ];

            for (const { symbol, compare } of operators) {
              if (condition.includes(symbol)) {
                const [field, valueStr] = condition
                  .split(symbol)
                  .map(s => s.trim());
                const value = parseValue(valueStr);
                return compare(item[field], value);
              }
            }

            return true; // Unknown condition, pass through
          };

          let filtered = data;

          // Handle AND conditions
          if (query.includes(' AND ')) {
            const conditions = query.split(' AND ');
            filtered = filtered.filter(item =>
              conditions.every(condition => evaluateCondition(condition, item)),
            );
          }
          // Handle single condition
          else {
            filtered = filtered.filter(item => evaluateCondition(query, item));
          }

          // Handle CONTAINS for strings/arrays
          if (query.includes('CONTAINS')) {
            const [field] = query.split('CONTAINS').map(s => s.trim());
            const searchValue = args[0];
            filtered = filtered.filter(item => {
              const fieldValue = item[field];
              if (Array.isArray(fieldValue)) {
                return fieldValue.some(v =>
                  typeof v === 'string' && typeof searchValue === 'string'
                    ? v.toLowerCase().includes(searchValue.toLowerCase())
                    : v === searchValue,
                );
              }
              if (
                typeof fieldValue === 'string' &&
                typeof searchValue === 'string'
              ) {
                return fieldValue
                  .toLowerCase()
                  .includes(searchValue.toLowerCase());
              }
              return false;
            });
          }

          return createQueryResult(filtered);
        },
        sorted: (property, reverse) => {
          // Sort returns a new sorted array but items are still references
          const sorted = data.slice().sort((a, b) => {
            const aVal = a[property];
            const bVal = b[property];

            if (aVal < bVal) return reverse ? 1 : -1;
            if (aVal > bVal) return reverse ? -1 : 1;
            return 0;
          });
          return createQueryResult(sorted);
        },
        map: fn => data.map(fn),
        [Symbol.iterator]: function* () {
          yield* data;
        },
      };

      // Use Proxy to support array-like indexing (result[0], result[1], etc.)
      return new Proxy(result, {
        get(target, prop) {
          // Skip symbols and non-numeric properties
          if (typeof prop === 'symbol' || isNaN(Number(prop))) {
            return target[prop];
          }

          // If accessing by numeric index, return the item from data
          const index = Number(prop);
          if (index >= 0 && index < data.length) {
            return data[index];
          }

          // Otherwise return the property from the result object
          return target[prop];
        },
      });
    };

    return createQueryResult(items);
  }

  objectForPrimaryKey(schemaName, primaryKey) {
    if (!this.data[schemaName]) {
      return null;
    }
    return (
      this.data[schemaName].find(
        item => item._id?.toString() === primaryKey?.toString(),
      ) || null
    );
  }

  write(callback) {
    // Add tiny delay to ensure timestamps differ
    const start = Date.now();
    while (Date.now() - start < 2) {} // 2ms delay
    callback();
  }

  create(schemaName, data) {
    if (!this.data[schemaName]) {
      this.data[schemaName] = [];
    }
    this.data[schemaName].push(data);
    return data;
  }

  delete(item) {
    // Handle query results or arrays
    if (typeof item[Symbol.iterator] === 'function') {
      // Collect items to delete first (to avoid modifying while iterating)
      const itemsToDelete = [];
      for (const single of item) {
        itemsToDelete.push(single);
      }
      // Now delete each one
      for (const single of itemsToDelete) {
        this.delete(single);
      }
      return;
    }

    // Delete single item
    for (const schemaName in this.data) {
      const index = this.data[schemaName].indexOf(item);
      if (index > -1) {
        this.data[schemaName].splice(index, 1);
        break;
      }
    }
  }

  deleteAll() {
    for (const schemaName in this.data) {
      this.data[schemaName] = [];
    }
  }

  close() {
    // No-op for mock
  }

  deleteModel(schemaName) {
    if (this.data[schemaName]) {
      this.data[schemaName] = [];
    }
  }
}

class MockObjectId {
  constructor() {
    this.id = Math.random().toString(36).substr(2, 9);
  }

  toString() {
    return this.id;
  }

  toHexString() {
    return this.id;
  }
}

const Realm = {
  open: jest.fn(config => new MockRealm(config)),
  BSON: {
    ObjectId: MockObjectId,
  },
  Object: class {},
  UpdateMode: {
    Modified: 'modified',
    All: 'all',
  },
};

module.exports = Realm;
module.exports.default = Realm;

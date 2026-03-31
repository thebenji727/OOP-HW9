// ════════════════════════════════════════════
// EXERCISE 4 — Set Operations 
// ════════════════════════════════════════════
const setA = new Set([1, 2, 3, 4]);
const setB = new Set([3, 4, 5, 6]);

// TODO 4a: Return a new Set containing the union of a and b.
function union(a, b) {
  return new Set([...a, ...b]);
}

// TODO 4b: Return a new Set containing the intersection of a and b.
function intersection(a, b) {
  const result = new Set();

  for (const value of a) {
    if (b.has(value)) {
      result.add(value);
    }
  }

  return result;
}

// TODO 4c: Return a new Set containing values in a but not in b.
function difference(a, b) {
  const result = new Set();

  for (const value of a) {
    if (!b.has(value)) {
      result.add(value);
    }
  }

  return result;
}

// TODO 4d: Return true if every value in subset exists in superset.
function isSubset(subset, superset) {
  for (const value of subset) {
    if (!superset.has(value)) {
      return false;
    }
  }

  return true;
}

// ════════════════════════════════════════════
// EXERCISE 5 — Dictionary / Map Practice 
// ════════════════════════════════════════════
const inventory = new Map([
  ["apples", 10],
  ["bananas", 5],
  ["oranges", 8]
]);

// TODO 5a: addOrUpdateItem(map, item, qty)
// If item exists, increase its quantity by qty.
// If item does not exist, add it with qty.
function addOrUpdateItem(map, item, qty) {
  if (map.has(item)) {
    map.set(item, map.get(item) + qty);
  } else {
    map.set(item, qty);
  }
}

// TODO 5b: totalQuantity(map)
// Return the sum of all quantities stored in the map.
function totalQuantity(map) {
  let total = 0;

  for (const qty of map.values()) {
    total += qty;
  }

  return total;
}

// TODO 5c: itemsBelowThreshold(map, threshold)
// Return an array of item names whose quantity is < threshold.
function itemsBelowThreshold(map, threshold) {
  const result = [];

  for (const [item, qty] of map) {
    if (qty < threshold) {
      result.push(item);
    }
  }

  return result;
}

// ════════════════════════════════════════════
// EXERCISE 6 — BONUS: Simple Hash Function 
// ════════════════════════════════════════════
// Write a hash function that sums character codes and
// compresses into the table size using modulo.
// Example: hash("cat", 10) → some integer from 0 to 9
function simpleHash(key, tableSize) {
  let total = 0;

  for (let i = 0; i < key.length; i++) {
    total += key.charCodeAt(i);
  }

  return total % tableSize;
}

// BONUS 6b: groupByFirstLetter(words)
// Return an object where each key is a first letter and
// each value is an array of words that begin with that letter.
function groupByFirstLetter(words) {
  const grouped = {};

  for (const word of words) {
    const firstLetter = word[0];

    if (!grouped[firstLetter]) {
      grouped[firstLetter] = [];
    }

    grouped[firstLetter].push(word);
  }

  return grouped;
}

module.exports = {
  union,
  intersection,
  difference,
  isSubset,
  addOrUpdateItem,
  totalQuantity,
  itemsBelowThreshold,
  simpleHash,
  groupByFirstLetter
};
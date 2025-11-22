// test-strategy.ts
import assert from 'node:assert';
import { getFillStrategy } from './lib/nec-strategy';

console.log('=== NEC Rule Engine Test ===\n');

// TEST 1: NEC 2020 (Standard)
// 2 Wires should be 31%
const strategy2020 = getFillStrategy('2020');
const fill2020 = strategy2020.getMaxFillPercentage(2);
console.log(`NEC 2020 (2 Wires): Allowed ${fill2020}%`);
assert.strictEqual(fill2020, 31);

// TEST 2: NEC 2026 (Future)
// 2 Wires should be 35%
const strategy2026 = getFillStrategy('2026');
const fill2026 = strategy2026.getMaxFillPercentage(2);
console.log(`NEC 2026 (2 Wires): Allowed ${fill2026}%`);
assert.strictEqual(fill2026, 35);

// TEST 3: 3+ Wires (Should be same for both)
const fillMany = strategy2020.getMaxFillPercentage(5);
console.log(`NEC 2020 (5 Wires): Allowed ${fillMany}%`);
assert.strictEqual(fillMany, 40);

console.log('\n✓ Strategy Pattern: PASSED');
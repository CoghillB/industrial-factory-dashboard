// test-compliance.ts
import { checkConduitCompliance } from './lib/compliance';

console.log('=== FINAL INTEGRATION TEST: The Jam Ratio ===\n');

// SCENARIO: 2 Wires inside a 1-inch conduit
// Wire Size: 11.5mm (~0.45 inches)
// Let's find a size that triggers the 31% vs 35% difference.
// If Conduit ID = 1.0 inch (Area = 0.7854 sq in)
// We want 33% fill. 0.7854 * 0.33 = 0.259 sq in total wire area.
// Single wire area = 0.129 sq in.
// Radius = sqrt(0.129 / pi) = 0.202 in.
// Diameter = 0.404 in = ~10.26 mm.

const CONDUIT_ID = 1.0;   // 1 inch
const WIRE_OD_MM = 10.3;  // ~0.405 inches
const WIRE_COUNT = 2;

console.log(`Configuration:
 - Conduit ID: ${CONDUIT_ID}"
 - Wire OD: ${WIRE_OD_MM}mm
 - Count: ${WIRE_COUNT}
`);

// TEST 1: Run against NEC 2020 Rules
console.log('--- Testing NEC 2020 Standard ---');
const result2020 = checkConduitCompliance(CONDUIT_ID, WIRE_OD_MM, WIRE_COUNT, '2020');

console.log(`Actual Fill: ${result2020.actualFillPercentage}%`);
console.log(`Allowed Max: ${result2020.maxAllowedPercentage}%`);
console.log(`Verdict: ${result2020.isCompliant ? '✅ PASS' : '❌ FAIL'}`);


// TEST 2: Run against NEC 2026 Rules
console.log('\n--- Testing NEC 2026 Experimental ---');
const result2026 = checkConduitCompliance(CONDUIT_ID, WIRE_OD_MM, WIRE_COUNT, '2026');

console.log(`Actual Fill: ${result2026.actualFillPercentage}%`);
console.log(`Allowed Max: ${result2026.maxAllowedPercentage}%`);
console.log(`Verdict: ${result2026.isCompliant ? '✅ PASS' : '❌ FAIL'}`);

// Final Check
if (!result2020.isCompliant && result2026.isCompliant) {
    console.log('\nSUCCESS: System correctly identifies the regulatory shift!');
} else {
    console.log('\nWARNING: Check your math constants.');
}
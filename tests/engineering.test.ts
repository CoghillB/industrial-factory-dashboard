// tests/engineering.test.ts
import assert from "assert";
import { calculateVoltageDrop } from "@/lib/physics";
import { asFeet, asAmps, asOhms, formatVolts } from "@/lib/types";

console.log("Running engineering tests...");

// TEST 1: The "Golden Master" (Unit Test)
// Scenario: 500ft of cable, 400 Amps, 0.029 Ohms/kft
// Hand Calculation: (2 * 500 * 0.029 * 400) / 1000 = 11.6 Volts
try {
    const result = calculateVoltageDrop(
        asFeet(500),
        asAmps(400),
        asOhms(0.029)
    );

    const output = formatVolts(result);
    assert.strictEqual(output, '11.60');
    console.log("TEST 1 PASSED: Voltage drop calculation is correct.")
} catch (e) {
    console.error("TEST 1 FAILED:", e);
    process.exit(1);

}

// TEST 2: The "Invariant" Check (Property-Based Test)
// Rule: Increasing length MUST always increase voltage drop
try {
    const shortRun = calculateVoltageDrop(asFeet(100), asAmps(100), asOhms(0.1));
    const longRun = calculateVoltageDrop(asFeet(200), asAmps(100), asOhms(0.1));

    // Convert back to numbers for comparison
    const shortVal = Number(shortRun.toFixed(4));
    const longVal = Number(longRun.toFixed(4));

    assert.ok(longVal > shortVal, 'Longer run did not produce higher voltage drop');
    console.log('✅ PASS: Invariant Check (Physics logic holds).');
} catch (e) {
    console.error('❌ FAIL: Physics Invariant violated.', e);
    process.exit(1);
}

// TEST 3: The "Zero State" Edge Case
// Rule: If current is 0, Voltage Drop MUST be 0.
try {
    const result = calculateVoltageDrop(asFeet(9999), asAmps(0), asOhms(0.5));
    assert.strictEqual(formatVolts(result), '0.00');
    console.log('✅ PASS: Zero Current results in Zero Drop.');
} catch (e) {
    console.error('❌ FAIL: Edge case failure.', e);
    process.exit(1);
}

console.log('\nAll Systems Green. Engineering Logic Verified.');